import { Check, Moon, Sun, SunMoon } from "lucide-react-native";
import { useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectThemePref,
  setTheme,
  type ThemePref,
} from "@/store/settings-slice";
import { makeStyles, useTheme } from "@/theme";

const OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: SunMoon },
] as const satisfies readonly {
  value: ThemePref;
  label: string;
  Icon: unknown;
}[];

/** Header button that opens a small Light / Dark / System menu. */
export function ThemeSwitcher() {
  const styles = useStyles();
  const c = useTheme();
  const dispatch = useAppDispatch();
  const pref = useAppSelector(selectThemePref);
  const insets = useSafeAreaInsets();
  const [open, setOpen] = useState(false);
  const current = OPTIONS.find((o) => o.value === pref) ?? OPTIONS[2];

  return (
    <>
      <Pressable
        onPress={() => setOpen(true)}
        accessibilityRole="button"
        accessibilityLabel={`Theme: ${current.label}. Change theme`}
        hitSlop={8}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <current.Icon size={18} color={c.text} />
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        {/* Tap outside the menu to close it. */}
        <Pressable
          style={styles.backdrop}
          onPress={() => setOpen(false)}
          accessibilityLabel="Close theme menu"
        >
          <View
            style={[styles.menu, { top: insets.top + 56 }]}
            accessibilityRole="menu"
          >
            {OPTIONS.map(({ value, label, Icon }) => {
              const selected = value === pref;
              return (
                <Pressable
                  key={value}
                  onPress={() => {
                    dispatch(setTheme(value));
                    setOpen(false);
                  }}
                  accessibilityRole="menuitem"
                  accessibilityState={{ selected }}
                  style={({ pressed }) => [
                    styles.item,
                    pressed && { backgroundColor: c.subtle },
                  ]}
                >
                  <Icon size={18} color={c.text} />
                  <Text style={styles.label}>{label}</Text>
                  {selected && <Check size={16} color={c.text} />}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    button: {
      padding: 6,
      borderRadius: 999,
      backgroundColor: c.subtle,
    },
    pressed: { opacity: 0.6 },
    backdrop: { flex: 1 },
    menu: {
      position: "absolute",
      right: 16,
      minWidth: 160,
      paddingVertical: 4,
      borderRadius: 12,
      backgroundColor: c.card,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      boxShadow: "0 8px 24px rgba(0, 0, 0, 0.18)",
    },
    item: {
      flexDirection: "row",
      alignItems: "center",
      gap: 10,
      paddingHorizontal: 14,
      paddingVertical: 10,
    },
    label: { flex: 1, fontSize: 15, color: c.text },
  }),
);
