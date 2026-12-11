import { Image } from "expo-image";
import { X } from "lucide-react-native";
import { Modal, Pressable, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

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
      {/* Tapping anywhere closes, like most photo viewers. */}
      <Pressable
        style={styles.backdrop}
        onPress={onClose}
        accessibilityLabel="Close image"
      >
        <Image
          source={uri}
          contentFit="contain"
          style={styles.image}
          accessibilityLabel={label}
        />
      </Pressable>
      <Pressable
        onPress={onClose}
        accessibilityRole="button"
        accessibilityLabel="Close image"
        hitSlop={12}
        style={[styles.close, { top: insets.top + 12 }]}
      >
        <X size={24} color="#fff" />
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: "#000" },
  image: { flex: 1 },
  close: {
    position: "absolute",
    right: 16,
    padding: 8,
    borderRadius: 999,
    backgroundColor: "rgba(255,255,255,0.15)",
  },
});
