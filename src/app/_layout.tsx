import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { persistor, store } from "@/store";
import { palettes, useScheme } from "@/theme";

const queryClient = new QueryClient();

// Headers and screen backgrounds use the same palette as the screens.
const navThemes = {
  light: { base: DefaultTheme, c: palettes.light },
  dark: { base: DarkTheme, c: palettes.dark },
};
const toNavTheme = ({ base, c }: (typeof navThemes)["light"]) => ({
  ...base,
  colors: {
    ...base.colors,
    primary: c.text,
    background: c.background,
    card: c.card,
    text: c.text,
    border: c.border,
  },
});
const lightNav = toNavTheme(navThemes.light);
const darkNav = toNavTheme(navThemes.dark);

export default function RootLayout() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <ThemedStack />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

// Inside the store Provider, so it can read the saved theme choice.
function ThemedStack() {
  const scheme = useScheme();
  return (
    <ThemeProvider value={scheme === "dark" ? darkNav : lightNav}>
      <StatusBar style={scheme === "dark" ? "light" : "dark"} />
      <Stack />
    </ThemeProvider>
  );
}
