import { router } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { Pressable } from "react-native";

import { useTheme } from "@/theme";

// Always visible, even when the screen was opened directly (deep link, web reload)
// and there is no history: then it goes to Home instead.
export function BackButton() {
  const c = useTheme();
  return (
    <Pressable
      onPress={() => (router.canGoBack() ? router.back() : router.replace("/"))}
      accessibilityRole="button"
      accessibilityLabel="Go back"
      hitSlop={12}
      style={({ pressed }) => ({ marginLeft: 16, opacity: pressed ? 0.5 : 1 })}
    >
      <ArrowLeft size={24} color={c.text} />
    </Pressable>
  );
}
