import { Image } from "expo-image";
import { Stack } from "expo-router";
import { Coins } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { CoinBadge } from "@/components/coin-badge";
import { EGG_PRIZES } from "@/constants";
import { useAppDispatch } from "@/store/hooks";
import { addCoins } from "@/store/wallet-slice";

const randomPrize = () =>
  EGG_PRIZES[Math.floor(Math.random() * EGG_PRIZES.length)];

export function Minigame() {
  const dispatch = useAppDispatch();
  const [prize, setPrize] = useState<number | null>(null);
  const cracked = prize !== null;

  const onEggPress = () => {
    if (cracked) return setPrize(null); // fresh egg
    const won = randomPrize();
    dispatch(addCoins(won));
    setPrize(won);
  };

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: "Lucky Egg",
          headerRight: () => (
            <View style={{ marginRight: 20 }}>
              <CoinBadge />
            </View>
          ),
        }}
      />

      <View style={styles.game}>
        <Text style={styles.title}>Tap the egg to win coins!</Text>
        <Text style={styles.subtitle}>
          You can win {EGG_PRIZES.slice(0, -1).join(", ")}, or{" "}
          {EGG_PRIZES.at(-1)} coins
        </Text>

        <Pressable
          onPress={onEggPress}
          accessibilityRole="button"
          accessibilityLabel={
            cracked
              ? `Cracked egg. You won ${prize} coins. Tap for a new egg.`
              : "Egg. Tap to crack it and win coins."
          }
          style={({ pressed }) => [styles.egg, pressed && styles.pressed]}
        >
          <Image
            source={
              cracked
                ? require("@/assets/images/Opened_Egg.png")
                : require("@/assets/images/Egg.png")
            }
            contentFit="contain"
            style={StyleSheet.absoluteFill}
          />
          {cracked && (
            <View style={styles.prize}>
              <Text style={styles.prizeText}>+{prize} coins!</Text>
            </View>
          )}
        </Pressable>

        <Text style={styles.subtitle} accessibilityLiveRegion="polite">
          👆 {cracked ? "Tap again for a new egg!" : "Tap the egg!"}
        </Text>
      </View>

      <View style={styles.rewards}>
        <Text style={styles.rewardsTitle}>Possible Rewards</Text>
        <View style={styles.chips}>
          {EGG_PRIZES.map((value) => (
            <View
              key={value}
              style={[styles.chip, value === prize && styles.chipWon]}
            >
              <Coins size={14} color="#374151" />
              <Text style={styles.chipText}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f3f4f6", padding: 16 },
  game: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
  title: { fontSize: 18, fontWeight: "700", color: "#111827" },
  subtitle: { fontSize: 14, color: "#6b7280" },
  egg: {
    width: 200,
    height: 240,
    marginVertical: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { transform: [{ scale: 0.97 }] },
  prize: {
    backgroundColor: "#facc15",
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
  },
  prizeText: { fontSize: 18, fontWeight: "800", color: "#1f2937" },
  rewards: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    gap: 12,
    alignItems: "center",
    marginBottom: 8,
  },
  rewardsTitle: { fontWeight: "600", color: "#111827" },
  chips: { flexDirection: "row", gap: 10 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  chipWon: { backgroundColor: "#fef9c3", borderColor: "#facc15" },
  chipText: { fontWeight: "600", color: "#374151" },
});
