import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { RootState } from "./index";

export type ThemePref = "system" | "light" | "dark";

const settings = createSlice({
  name: "settings",
  initialState: { theme: "system" as ThemePref },
  reducers: {
    setTheme(state, action: PayloadAction<ThemePref>) {
      state.theme = action.payload;
    },
  },
});

export const { setTheme } = settings.actions;
export const selectThemePref = (s: RootState) => s.settings.theme;
export default settings.reducer;
