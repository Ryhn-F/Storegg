import { useColorScheme } from "react-native";

import { useAppSelector } from "@/store/hooks";
import { selectThemePref } from "@/store/settings-slice";

const light = {
  background: "#f3f4f6",
  card: "#ffffff",
  subtle: "#f3f4f6",
  border: "#e5e7eb",
  skeleton: "#e5e7eb",
  text: "#111827",
  textSecondary: "#374151",
  muted: "#6b7280",
  placeholder: "#9ca3af",
  primary: "#1f2937",
  onPrimary: "#ffffff",
  secondary: "#4b5563",
  disabled: "#9ca3af",
  highlight: "#fef9c3",
};

export type Palette = typeof light;

const dark: Palette = {
  background: "#030712",
  card: "#111827",
  subtle: "#1f2937",
  border: "#1f2937",
  skeleton: "#374151",
  text: "#f9fafb",
  textSecondary: "#d1d5db",
  muted: "#9ca3af",
  placeholder: "#6b7280",
  primary: "#f3f4f6",
  onPrimary: "#111827",
  secondary: "#9ca3af",
  disabled: "#6b7280",
  highlight: "#422006",
};

export const palettes = { light, dark };

export function useScheme(): "light" | "dark" {
  const pref = useAppSelector(selectThemePref);
  const system = useColorScheme() === "dark" ? "dark" : "light";
  return pref === "system" ? system : pref;
}

export function useTheme(): Palette {
  return useScheme() === "dark" ? dark : light;
}

export function makeStyles<T>(factory: (c: Palette) => T) {
  const sheets = { light: factory(light), dark: factory(dark) };
  return function useStyles(): T {
    return sheets[useScheme()];
  };
}
