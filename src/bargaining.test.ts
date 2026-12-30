import { describe, expect, it, vi } from "vitest";
import type { Api2StoreQuote, JsonValue, ModApi2 } from "@rpgm-tools/neo-angband-mod-sdk";
import { FEAT, startGame } from "@rpgm-tools/neo-angband-core";
import { BARGAINING_FLAG, canAcceptPrice, considerOffer, createBargaining, priceKey, rememberedOffer } from "./bargaining.js";
import { gamePack } from "../test/game.js";
// @ts-expect-error The test imports the handwritten source module.
import plugin from "../plugin.ts";

const purchase = { direction: "buy" as const, price: 100, basePrice: 100, maxPrice: Number.MAX_SAFE_INTEGER, gold: 100 };
const sale = { direction: "sell" as const, price: 100, basePrice: 100, maxPrice: 107, gold: 20 };

const interactive: Api2StoreQuote = {
  ...purchase, interactive: true, transactionId: 1, key: "transaction", round: 0, quantity: 1, maxQuantity: 2,
  store: { feat: 8, name: "General Store" }, owner: { index: 0, name: "Shopkeeper", purse: 100 },
  itemKey: "food--ration-of-food", itemName: "Ration of Food",
};

function character(initial: JsonValue = null) {
  let saved = initial;
  const get = vi.fn(async () => ({ ok: true, value: saved }));
  const set = vi.fn(async (value: JsonValue) => { saved = value; return { ok: true, value: null }; });
  return { mod: { store: { character: { get, set } } } as unknown as ModApi2, get, set };
}

describe("store bargaining", () => {
  it("moves a purchase ask towards the buyer without crossing its floor or the offer", () => {
    expect(considerOffer(purchase, 80)).toEqual({ kind: "counter", price: 95 });
    expect(considerOffer(purchase, 98)).toEqual({ kind: "counter", price: 98 });
    expect(considerOffer({ ...purchase, price: 91 }, 80)).toEqual({ kind: "counter", price: 90 });
    expect(considerOffer({ ...purchase, price: 90 }, 89)).toEqual({ kind: "firm" });
  });

  it("stops sale increases at the owner's purse", () => {
    expect(considerOffer(sale, 106)).toEqual({ kind: "counter", price: 104 });
    expect(considerOffer({ ...sale, price: 106 }, 107)).toEqual({ kind: "counter", price: 107 });
    expect(considerOffer(sale, 108)).toEqual({ kind: "invalid" });
  });

  it("requires sufficient gold and an integral offer", () => {
    expect(canAcceptPrice({ ...purchase, gold: 99 })).toBe(false);
    expect(considerOffer(purchase, 100)).toEqual({ kind: "accept" });
    expect(considerOffer(purchase, 92.5)).toEqual({ kind: "invalid" });
    expect(considerOffer(purchase, 101)).toEqual({ kind: "invalid" });
    expect(considerOffer({ ...sale, basePrice: 0, price: 0, maxPrice: 0 }, 0)).toEqual({ kind: "accept" });
  });

  it("rescales a remembered offer and checks current terms", () => {
    const saved = { total: 62, quantity: 2 };
    expect(rememberedOffer({ ...purchase, quantity: 3 }, saved)).toBe(93);
    expect(rememberedOffer({ ...purchase, quantity: 3, gold: 92 }, saved)).toBeNull();
    expect(rememberedOffer({ ...purchase, quantity: 3, price: 92 }, saved)).toBeNull();
    expect(rememberedOffer({ ...sale, quantity: 4 }, saved)).toBeNull();
  });

  it("keys prices by known kind, shop, and direction", () => {
    const quote = { store: { feat: 8, name: "General Store" }, direction: "buy" as const, itemKey: "food--ration-of-food" };
    expect(priceKey(quote)).toBe('[8,"buy","food--ration-of-food"]');
    expect(priceKey({ ...quote, direction: "sell" })).not.toBe(priceKey(quote));
    expect(priceKey({ ...quote, itemKey: null })).toBeNull();
  });

  it("uses offers only for interactive shoppers and leaves controller trades alone", async () => {
    const { mod, get, set } = character();
    const policy = createBargaining();
    const { interactive: _interactive, ...automatic } = interactive;
    expect(await policy.quote(mod, automatic)).toEqual({ kind: "accept" });
    await policy.settled?.(mod, { kind: "committed", quote: automatic });
    expect(get).not.toHaveBeenCalled();
    expect(set).not.toHaveBeenCalled();
    expect(await policy.quote(mod, interactive)).toEqual({ kind: "prompt" });
    expect(await policy.quote(mod, { ...interactive, playerOffer: 85 })).toEqual({ kind: "counter", price: 95 });
  });

  it("remembers only successful, identified trades for the current character", async () => {
    const { mod, set } = character({ existing: true });
    const other = character();
    const policy = createBargaining();
    await policy.settled?.(mod, { kind: "cancelled", transactionId: 1 });
    await policy.settled?.(mod, { kind: "committed", quote: { ...interactive, itemKey: null } });
    expect(set).not.toHaveBeenCalled();
    await policy.settled?.(mod, { kind: "committed", quote: { ...interactive, price: 95 } });
    expect(set).toHaveBeenCalledWith({ existing: true, bargaining: { '[8,"buy","food--ration-of-food"]': { quantity: 1, total: 95 } } });
    expect(await policy.quote(mod, interactive)).toEqual({ kind: "prompt", rememberedOffer: 95 });
    expect(await policy.quote(other.mod, interactive)).toEqual({ kind: "prompt" });
  });

  it("settles a purchase through Core's real transaction after an offer and a counter", async () => {
    const game = startGame(gamePack([]).pack, { seed: 4300, depth: 0 });
    const { state } = game;
    const store = state.stores!.find(({ feat }) => feat === FEAT.STORE_GENERAL)!;
    state.chunk.setFeat(state.actor.grid, store.feat);
    state.actor.player.au = 5000;
    const item = store.stock.find((obj) => game.price(store, obj, false, 1) >= 10)!;
    expect(item).toBeDefined();
    const startingPrice = game.price(store, item, false, 1);
    const context = { id: "feature-restoration", settings: {}, flags: {} };
    expect(plugin.storeNegotiation(context)).toBeUndefined();
    const policy = plugin.storeNegotiation({ ...context, flags: { [BARGAINING_FLAG]: true } })!;
    const { mod, set } = character();
    const negotiation = {
      quote: (quote: Api2StoreQuote) => policy.quote(mod, quote),
      settled: (result: Parameters<NonNullable<typeof policy.settled>>[1]) => policy.settled?.(mod, result),
    };
    state.storeBehaviour!.registerNegotiation(() => negotiation);
    const ask = vi.fn(async (quote: Api2StoreQuote) => quote.round === 0
      ? startingPrice - Math.floor(startingPrice / 10)
      : "accept" as const);

    const result = await game.negotiateBuy(store, item, 1, ask);
    expect(result?.ok).toBe(true);
    if (!result?.ok) throw new Error("Expected the offer to settle");
    expect(result.price).toBeLessThan(startingPrice);
    expect(result.price).toBeGreaterThanOrEqual(startingPrice - Math.floor(startingPrice / 10));
    expect(state.actor.player.au).toBe(5000 - result.price);
    expect(ask).toHaveBeenCalledTimes(2);
    await vi.waitFor(() => expect(set).toHaveBeenCalledOnce());
  });
});
