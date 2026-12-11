import {
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { Product } from "@/api/products";
import { INITIAL_COINS } from "@/constants";

type WalletState = {
  coins: number;
  /** Snapshot of each bought product, keyed by id, so My Products works without the API. */
  owned: Record<number, Product>;
};

const initialState: WalletState = { coins: INITIAL_COINS, owned: {} };

const walletSlice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    buy(state, { payload: product }: PayloadAction<Product>) {
      if (state.owned[product.id] || state.coins < product.price) return;
      state.coins -= product.price;
      state.owned[product.id] = product;
    },
    sell(state, { payload: id }: PayloadAction<number>) {
      const product = state.owned[id];
      if (!product) return;
      state.coins += product.price;
      delete state.owned[id];
    },
    addCoins(state, { payload: amount }: PayloadAction<number>) {
      state.coins += amount;
    },
  },
});

export const { buy, sell, addCoins } = walletSlice.actions;
export default walletSlice.reducer;

type WithWallet = { wallet: WalletState };
export const selectCoins = (s: WithWallet) => s.wallet.coins;
export const selectIsOwned = (id: number) => (s: WithWallet) =>
  id in s.wallet.owned;
// Memoized: Object.values makes a new array each call, which would re-render on every store change.
export const selectOwnedProducts = createSelector(
  [(s: WithWallet) => s.wallet.owned],
  (owned) => Object.values(owned),
);
