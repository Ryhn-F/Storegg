import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  BackHandler,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { makeStyles } from "@/theme";

// Android back on Home would close the app; ask first. iOS has no back-to-exit,
// and web's BackHandler is a no-op, so this only ever shows on Android.
export function ExitConfirm() {
  const styles = useStyles();
  const [visible, setVisible] = useState(false);

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener("hardwareBackPress", () => {
        setVisible(true);
        return true; // handled: don't exit yet
      });
      return () => sub.remove();
    }, []),
  );

  const close = () => setVisible(false);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={close} // back again while open = cancel
    >
      <View style={styles.backdrop}>
        <View style={styles.card} accessibilityRole="alert">
          <Text style={styles.title}>Exit Storegg?</Text>
          <Text style={styles.message}>
            Are you sure you want to close Storegg?
          </Text>
          <View style={styles.actions}>
            <Pressable
              onPress={close}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.cancel,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
            <Pressable
              onPress={() => BackHandler.exitApp()}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.button,
                styles.exit,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.exitText}>Exit</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    backdrop: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      padding: 32,
    },
    card: { backgroundColor: c.card, borderRadius: 16, padding: 24, gap: 8 },
    title: { fontSize: 18, fontWeight: "700", color: c.text },
    message: { fontSize: 15, color: c.textSecondary },
    actions: { flexDirection: "row", gap: 12, marginTop: 16 },
    button: {
      flex: 1,
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: "center",
    },
    cancel: { backgroundColor: c.subtle },
    exit: { backgroundColor: c.primary },
    pressed: { opacity: 0.7 },
    cancelText: { fontSize: 15, fontWeight: "600", color: c.text },
    exitText: { fontSize: 15, fontWeight: "600", color: c.onPrimary },
  }),
);
