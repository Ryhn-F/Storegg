import { Coins } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";

import { useAppSelector } from "@/store/hooks";
import { selectCoins } from "@/store/wallet-slice";

export function CoinBadge() {
  const styles = useStyles();
  const c = useTheme();
  const coins = useAppSelector(selectCoins);
  return (
    <View style={styles.badge}>
      <Coins size={14} color={c.onPrimary} />
      <Text style={styles.text}>{coins}</Text>
    </View>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    badge: {
      flexDirection: "row",
      alignItems: "center",
      gap: 6,
      backgroundColor: c.primary,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 999,
    },
    text: {
      color: c.onPrimary,
      fontWeight: "600",
      fontVariant: ["tabular-nums"],
    },
  }),
);
