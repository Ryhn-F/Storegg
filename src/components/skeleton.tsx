import { useEffect } from "react";
import type { StyleProp, ViewStyle } from "react-native";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

import { useTheme } from "@/theme";

/** Gray placeholder box that pulses while content loads. Size it with `style`. */
export function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const c = useTheme();
  const reduceMotion = useReducedMotion();
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (reduceMotion) return;
    opacity.value = withRepeat(withTiming(0.5, { duration: 800 }), -1, true);
    return () => cancelAnimation(opacity);
  }, [reduceMotion, opacity]);

  const pulse = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      // Color goes after `style` so reused layout styles (e.g. a white image box) still render gray.
      style={[
        { borderRadius: 6 },
        style,
        { backgroundColor: c.skeleton },
        pulse,
      ]}
    />
  );
}
