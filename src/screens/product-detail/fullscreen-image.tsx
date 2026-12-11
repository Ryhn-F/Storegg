import { Image } from "expo-image";
import { X } from "lucide-react-native";
import {
  Modal,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import {
  GestureDetector,
  GestureHandlerRootView,
  useExclusiveGestures,
  usePanGesture,
  usePinchGesture,
  useSimultaneousGestures,
  useTapGesture,
} from "react-native-gesture-handler";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const MAX_SCALE = 4;
const DOUBLE_TAP_SCALE = 2.5;

type Props = {
  uri: string;
  label: string;
  visible: boolean;
  onClose: () => void;
};

export function FullscreenImage({ uri, label, visible, onClose }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      onRequestClose={onClose} // Android back button
      animationType="fade"
      statusBarTranslucent
    >
      {/* Modals render outside the app's root view, so gestures need their own root here. */}
      <GestureHandlerRootView style={styles.backdrop}>
        {/* Mounted only while open, so zoom resets every time. */}
        {visible && <ZoomableImage uri={uri} label={label} onTap={onClose} />}
        <Pressable
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Close image"
          hitSlop={12}
          style={[styles.close, { top: insets.top + 12 }]}
        >
          <X size={24} color="#fff" />
        </Pressable>
      </GestureHandlerRootView>
    </Modal>
  );
}

function ZoomableImage({
  uri,
  label,
  onTap,
}: {
  uri: string;
  label: string;
  onTap: () => void;
}) {
  const { width, height } = useWindowDimensions();
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const savedX = useSharedValue(0);
  const savedY = useSharedValue(0);

  // Keep the zoomed image covering the screen instead of panning into empty space.
  const clampOffset = (value: number, size: number, s: number) => {
    "worklet";
    const max = ((s - 1) * size) / 2;
    return Math.min(max, Math.max(-max, value));
  };

  const reset = () => {
    "worklet";
    scale.value = withTiming(1);
    savedScale.value = 1;
    x.value = withTiming(0);
    y.value = withTiming(0);
    savedX.value = 0;
    savedY.value = 0;
  };

  const pinch = usePinchGesture({
    onUpdate: (e) => {
      "worklet";
      scale.value = Math.min(
        MAX_SCALE,
        Math.max(1, savedScale.value * e.scale),
      );
      x.value = clampOffset(x.value, width, scale.value);
      y.value = clampOffset(y.value, height, scale.value);
    },
    onDeactivate: () => {
      "worklet";
      savedScale.value = scale.value;
      savedX.value = x.value;
      savedY.value = y.value;
      if (scale.value <= 1) reset();
    },
  });

  const pan = usePanGesture({
    onUpdate: (e) => {
      "worklet";
      if (scale.value <= 1) return; // nothing to pan around when not zoomed
      x.value = clampOffset(savedX.value + e.translationX, width, scale.value);
      y.value = clampOffset(savedY.value + e.translationY, height, scale.value);
    },
    onDeactivate: () => {
      "worklet";
      savedX.value = x.value;
      savedY.value = y.value;
    },
  });

  const doubleTap = useTapGesture({
    numberOfTaps: 2,
    onActivate: () => {
      "worklet";
      if (savedScale.value > 1) return reset();
      scale.value = withTiming(DOUBLE_TAP_SCALE);
      savedScale.value = DOUBLE_TAP_SCALE;
    },
  });

  const singleTap = useTapGesture({ runOnJS: true, onActivate: onTap });

  const gesture = useSimultaneousGestures(
    pinch,
    pan,
    // Double tap wins; a single tap only closes once a second tap is ruled out.
    useExclusiveGestures(doubleTap, singleTap),
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.value },
      { translateY: y.value },
      { scale: scale.value },
    ],
  }));

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View
        style={[styles.fill, animatedStyle]}
        accessible
        accessibilityLabel={`${label}. Pinch or double tap to zoom, tap to close.`}
      >
        <Image source={uri} contentFit="contain" style={styles.fill} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "#000" },
  fill: { flex: 1 },
  close: {
    position: "absolute",
    right: 16,
    padding: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
});
