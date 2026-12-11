import { Image } from "expo-image";
import { Stack } from "expo-router";
import { Coins } from "lucide-react-native";
import { useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";

import { BackButton } from "@/components/back-button";
import { CoinBadge } from "@/components/coin-badge";
import { EGG_PRIZES } from "@/constants";
import { useAppDispatch } from "@/store/hooks";
import { addCoins } from "@/store/wallet-slice";

// Animation lengths, matching the timings used below.
const WOBBLE_MS = 240;
const HARD_SHAKE_MS = 560;
const POP_MS = 500;
const POP = { mass: 1, stiffness: 300, damping: 15 };
const NEW_EGG_DELAY_S = 3;

const randomPrize = () =>
  EGG_PRIZES[Math.floor(Math.random() * EGG_PRIZES.length)];

export function Minigame() {
  const styles = useStyles();
  const c = useTheme();
  const dispatch = useAppDispatch();
  const reduceMotion = useReducedMotion();
  const [prize, setPrize] = useState<number | null>(null);
  const [hit, setHit] = useState(false);
  const [shaking, setShaking] = useState(false);
  const [cooldown, setCooldown] = useState(0); // seconds until a new egg is allowed
  const cracked = prize !== null;

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [cooldown]);

  const rotation = useSharedValue(0);
  const eggScale = useSharedValue(1);
  const prizeScale = useSharedValue(0);

  // Ignore taps until the current animation finishes.
  const busy = useRef(false);
  const lockFor = (ms: number) => {
    if (reduceMotion) return;
    busy.current = true;
    setTimeout(() => {
      busy.current = false;
    }, ms);
  };

  const crack = () => {
    const won = randomPrize();
    dispatch(addCoins(won));
    setPrize(won);
    setHit(false);
    setShaking(false);
    setCooldown(NEW_EGG_DELAY_S);
    eggScale.value = withSequence(
      withTiming(1.1, { duration: 80 }),
      withSpring(1, POP),
    );
    prizeScale.value = 0;
    prizeScale.value = withSpring(1, POP);
  };

  const onEggPress = () => {
    if (busy.current || cooldown > 0) return;
    if (cracked) {
      lockFor(POP_MS);
      setPrize(null);
      eggScale.value = 0.8;
      eggScale.value = withSpring(1, POP);
      return;
    }
    if (!hit) {
      // First tap: a single light wobble.
      lockFor(WOBBLE_MS);
      setHit(true);
      rotation.value = withSequence(
        withTiming(-6, { duration: 60 }),
        withTiming(6, { duration: 120 }),
        withTiming(0, { duration: 60 }),
      );
      return;
    }
    // Second tap: shake harder, then crack.

    if (reduceMotion) return crack();
    lockFor(HARD_SHAKE_MS + POP_MS); // shake, then the crack pop
    setShaking(true);
    rotation.value = withSequence(
      withTiming(-15, { duration: 40 }),
      withRepeat(withTiming(15, { duration: 80 }), 6, true),
      withTiming(0, { duration: 40 }),
    );
    setTimeout(crack, HARD_SHAKE_MS);
  };

  const eggStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }, { scale: eggScale.value }],
  }));
  const prizeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: prizeScale.value }],
  }));

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{
          title: "Lucky Egg",
          headerLeft: () => <BackButton />,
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
              ? `Cracked egg. You won ${prize} coins. ${cooldown > 0 ? `New egg in ${cooldown} seconds.` : "Tap for a new egg."}`
              : shaking
                ? "Cracking the egg"
                : hit
                  ? "Egg is about to crack. Tap again."
                  : "Egg. Tap twice to crack it and win coins."
          }
          style={({ pressed }) => [styles.egg, pressed && styles.pressed]}
        >
          <Animated.View style={[StyleSheet.absoluteFill, eggStyle]}>
            {/* Both stay mounted so the cracked egg is already loaded; swapping
                `source` on native keeps the old image until the new one loads. */}
            <Image
              source={require("@/assets/images/Egg.png")}
              contentFit="contain"
              style={[StyleSheet.absoluteFill, cracked && styles.hidden]}
            />
            <Image
              source={require("@/assets/images/Opened_Egg.png")}
              contentFit="contain"
              style={[StyleSheet.absoluteFill, !cracked && styles.hidden]}
            />
          </Animated.View>
          {cracked && (
            <Animated.View style={[styles.prize, prizeStyle]}>
              <Coins size={18} color="#1f2937" />
              <Text style={styles.prizeText}>+{prize} coins!</Text>
            </Animated.View>
          )}
        </Pressable>

        <Text style={styles.subtitle} accessibilityLiveRegion="polite">
          👆{" "}
          {cracked
            ? cooldown > 0
              ? `New egg in ${cooldown}s...`
              : "Tap again for a new egg!"
            : hit
              ? "Tap again to crack it!"
              : "Tap the egg!"}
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
              <Coins size={14} color={c.textSecondary} />
              <Text style={styles.chipText}>{value}</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.background, padding: 16 },
    game: { flex: 1, alignItems: "center", justifyContent: "center", gap: 8 },
    title: { fontSize: 18, fontWeight: "700", color: c.text },
    subtitle: { fontSize: 14, color: c.muted },
    egg: {
      width: 200,
      height: 240,
      marginVertical: 24,
      alignItems: "center",
      justifyContent: "center",
    },
    pressed: { transform: [{ scale: 0.97 }] },
    hidden: { opacity: 0 },
    prize: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: "#facc15",
      paddingHorizontal: 18,
      paddingVertical: 10,
      borderRadius: 999,
    },
    prizeText: { fontSize: 18, fontWeight: "800", color: "#1f2937" },
    rewards: {
      backgroundColor: c.card,
      borderRadius: 12,
      padding: 16,
      gap: 12,
      alignItems: "center",
      marginBottom: 8,
    },
    rewardsTitle: { fontWeight: "600", color: c.text },
    chips: { flexDirection: "row", gap: 10 },
    chip: {
      flexDirection: "row",
      alignItems: "center",
      gap: 4,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 6,
    },
    chipWon: { backgroundColor: c.highlight, borderColor: "#facc15" },
    chipText: { fontWeight: "600", color: c.textSecondary },
  }),
);
