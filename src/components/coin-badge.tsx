import { Coins } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

import { useAppSelector } from "@/store/hooks";
import { selectCoins } from "@/store/wallet-slice";

export function CoinBadge() {
  const coins = useAppSelector(selectCoins);
  return (
    <View style={styles.badge}>
      <Coins size={14} color="#fff" />
      <Text style={styles.text}>{coins}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1f2937",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  text: { color: "#fff", fontWeight: "600", fontVariant: ["tabular-nums"] },
});
