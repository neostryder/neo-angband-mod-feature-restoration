import type { Api2StoreDecision, Api2StoreNegotiation, Api2StoreQuote, JsonValue } from "@rpgm-tools/neo-angband-mod-sdk";

export const BARGAINING_FLAG = "feature-restoration.bargaining";

type PriceQuote = Pick<Api2StoreQuote, "direction" | "price" | "basePrice" | "maxPrice" | "gold">;

export interface RememberedPrice {
  readonly total: number;
  readonly quantity: number;
}

export type BargainingOffer =
  | { readonly kind: "accept" }
  | { readonly kind: "counter"; readonly price: number }
  | { readonly kind: "invalid" }
  | { readonly kind: "firm" };

function validAmount(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 0;
}

function limitFor(quote: PriceQuote): number {
  const concession = Math.floor(quote.basePrice / 10);
  return quote.direction === "buy"
    ? Math.max(1, quote.basePrice - concession)
    : quote.basePrice + Math.min(concession, quote.maxPrice - quote.basePrice);
}

export function canAcceptPrice(quote: PriceQuote): boolean {
  if (!validAmount(quote.price)) return false;
  return quote.direction === "buy"
    ? quote.price > 0 && quote.price <= quote.gold
    : quote.price <= quote.maxPrice;
}

export function considerOffer(quote: PriceQuote, offered: number): BargainingOffer {
  if (!validAmount(offered)) return { kind: "invalid" };
  if (offered === quote.price) return canAcceptPrice(quote) ? { kind: "accept" } : { kind: "invalid" };

  const buying = quote.direction === "buy";
  const withinQuote = buying
    ? offered > 0 && offered < quote.price && offered <= quote.gold
    : offered > quote.price && offered <= quote.maxPrice;
  if (!withinQuote) return { kind: "invalid" };
  if (quote.basePrice === 0) return { kind: "firm" };

  const boundary = limitFor(quote);
  if (buying ? quote.price <= boundary : quote.price >= boundary) return { kind: "firm" };
  const step = Math.ceil(Math.abs(quote.price - boundary) / 2);
  const concession = buying ? quote.price - step : quote.price + step;
  const price = buying ? Math.max(offered, concession) : Math.min(offered, concession);
  return { kind: "counter", price };
}

export function rememberedOffer(quote: PriceQuote & Pick<Api2StoreQuote, "quantity">, saved: RememberedPrice): number | null {
  if (!validAmount(saved.total) || !validAmount(saved.quantity) || saved.quantity === 0) return null;
  const offer = Math.round((saved.total / saved.quantity) * quote.quantity);
  const result = considerOffer(quote, offer);
  return result.kind === "accept" || result.kind === "counter" ? offer : null;
}

export function priceKey(quote: Pick<Api2StoreQuote, "store" | "direction" | "itemKey">): string | null {
  return quote.itemKey === null ? null : JSON.stringify([quote.store.feat, quote.direction, quote.itemKey]);
}

function storedRecord(value: JsonValue | undefined): Record<string, JsonValue> {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value : {};
}

function readPrice(value: JsonValue | undefined): RememberedPrice | null {
  const record = storedRecord(value);
  const total = record["total"];
  const quantity = record["quantity"];
  return typeof total === "number" && typeof quantity === "number" ? { total, quantity } : null;
}

export function createBargaining(): Api2StoreNegotiation {
  let writing = Promise.resolve();
  return {
    async quote(mod, quote): Promise<Api2StoreDecision> {
      if (!quote.interactive || quote.basePrice === 0) return { kind: "accept" };
      if (quote.playerOffer !== undefined) {
        const result = considerOffer(quote, quote.playerOffer);
        if (result.kind === "accept" || result.kind === "counter") return result;
      }

      const key = priceKey(quote);
      if (key !== null) {
        await writing;
        const stored = await mod.store.character.get().catch(() => null);
        const prices = stored?.ok ? storedRecord(storedRecord(stored.value)["bargaining"]) : {};
        const saved = readPrice(prices[key]);
        const reuse = saved && rememberedOffer(quote, saved);
        if (reuse !== null) return { kind: "prompt", rememberedOffer: reuse };
      }
      return { kind: "prompt" };
    },
    settled(mod, outcome) {
      if (outcome.kind !== "committed" || !outcome.quote.interactive) return;
      const { quote } = outcome;
      const key = priceKey(quote);
      if (key === null || quote.basePrice === 0) return;
      writing = writing.then(async () => {
        const stored = await mod.store.character.get();
        if (!stored.ok) return;
        const prior = storedRecord(stored.value);
        const prices = Object.entries(storedRecord(prior["bargaining"])).filter(([entry]) => entry !== key);
        const newest = prices.slice(-95);
        newest.push([key, { total: quote.price, quantity: quote.quantity }]);
        await mod.store.character.set({ ...prior, bargaining: Object.fromEntries(newest) });
      }).catch(() => undefined);
      return writing;
    },
  };
}
