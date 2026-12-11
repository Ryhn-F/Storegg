import { Image } from "expo-image";
import { Stack } from "expo-router";
import { Check, Coins } from "lucide-react-native";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";

import { BackButton } from "@/components/back-button";
import { Skeleton } from "@/components/skeleton";
import { useProduct } from "@/hooks/use-products";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { buy, selectCoins, selectIsOwned, sell } from "@/store/wallet-slice";

import { FullscreenImage } from "./fullscreen-image";

export function ProductDetail({ id }: { id: string }) {
  const styles = useStyles();
  const c = useTheme();
  const { data: product, isPending, isError, error, refetch } = useProduct(id);
  const coins = useAppSelector(selectCoins);
  const owned = useAppSelector(selectIsOwned(Number(id)));
  const dispatch = useAppDispatch();
  const [fullscreen, setFullscreen] = useState(false);

  const header = (
    <Stack.Screen
      options={{ title: "Product Details", headerLeft: () => <BackButton /> }}
    />
  );

  if (isPending)
    return (
      <View
        style={styles.screen}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel="Loading product"
      >
        {header}
        <Skeleton style={[styles.image, { borderRadius: 0 }]} />
        <View style={styles.body}>
          <Skeleton style={{ height: 14, width: 90 }} />
          <Skeleton style={{ height: 22, width: "85%" }} />
          <Skeleton style={{ height: 16, width: "100%" }} />
          <Skeleton style={{ height: 16, width: "95%" }} />
          <Skeleton style={{ height: 16, width: "60%" }} />
          <Skeleton style={{ height: 20, width: 100 }} />
          <Skeleton style={{ height: 46, borderRadius: 10, marginTop: 6 }} />
          <Skeleton style={{ height: 48, borderRadius: 10 }} />
        </View>
      </View>
    );

  if (isError)
    return (
      <View style={styles.center}>
        {header}
        <Text style={styles.muted}>{error.message}</Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => refetch()}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Try again</Text>
        </Pressable>
      </View>
    );

  const canAfford = coins >= product.price;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {header}
      <Pressable
        onPress={() => setFullscreen(true)}
        accessibilityRole="imagebutton"
        accessibilityLabel={`${product.title}, view fullscreen`}
      >
        <Image
          source={product.image}
          contentFit="contain"
          style={styles.image}
        />
      </Pressable>
      <FullscreenImage
        uri={product.image}
        label={product.title}
        visible={fullscreen}
        onClose={() => setFullscreen(false)}
      />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.description}>{product.description}</Text>

        <View style={styles.price}>
          <Coins size={16} color={c.textSecondary} />
          <Text style={styles.priceText}>{product.price} coins</Text>
        </View>

        <View style={styles.balance}>
          <Text style={styles.muted}>Your Balance:</Text>
          <View style={styles.price}>
            <Coins size={14} color={c.textSecondary} />
            <Text style={styles.balanceText}>{coins} coins</Text>
          </View>
        </View>

        {owned ? (
          <>
            <View style={styles.ownedNote}>
              <Check size={14} color={c.textSecondary} />
              <Text style={styles.muted}>You own this product</Text>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => dispatch(sell(product.id))}
              style={({ pressed }) => [
                styles.button,
                styles.sell,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.buttonText}>
                Sell for {product.price} coins
              </Text>
            </Pressable>
          </>
        ) : (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled: !canAfford }}
            disabled={!canAfford}
            onPress={() => dispatch(buy(product))}
            style={({ pressed }) => [
              styles.button,
              !canAfford && styles.disabled,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.buttonText}>
              {canAfford
                ? "Buy Now"
                : `Not enough coins (need ${product.price - coins} more)`}
            </Text>
          </Pressable>
        )}
      </View>
    </ScrollView>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.card },
    content: { paddingBottom: 32 },
    center: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: 12,
    },
    image: { width: "100%", aspectRatio: 1, backgroundColor: "#fff" },
    body: { padding: 16, gap: 10 },
    category: { fontSize: 12, color: c.muted, textTransform: "capitalize" },
    title: { fontSize: 18, fontWeight: "700", color: c.text },
    description: { fontSize: 14, lineHeight: 20, color: c.textSecondary },
    price: { flexDirection: "row", alignItems: "center", gap: 6 },
    priceText: { fontSize: 16, fontWeight: "600", color: c.text },
    balance: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      borderRadius: 10,
      padding: 12,
      marginTop: 6,
    },
    balanceText: {
      fontWeight: "600",
      color: c.text,
      fontVariant: ["tabular-nums"],
    },
    ownedNote: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      borderRadius: 10,
      padding: 12,
    },
    muted: { color: c.muted },
    button: {
      alignItems: "center",
      backgroundColor: c.primary,
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 10,
    },
    sell: { backgroundColor: c.secondary },
    disabled: { backgroundColor: c.disabled },
    pressed: { opacity: 0.8 },
    buttonText: { color: c.onPrimary, fontWeight: "600" },
  }),
);
