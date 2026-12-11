import { Image } from "expo-image";
import { router } from "expo-router";
import { Check, Coins } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { makeStyles, useTheme } from "@/theme";

import type { Product } from "@/api/products";
import { Skeleton } from "@/components/skeleton";

type Props = {
  product: Product;
  layout: "grid" | "list";
  /** Shows a "✓ Owned" line, for My Products. */
  owned?: boolean;
};

export function ProductCard({ product, layout, owned }: Props) {
  const styles = useStyles();
  const c = useTheme();
  const isGrid = layout === "grid";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() =>
        router.push({ pathname: "/product/[id]", params: { id: product.id } })
      }
      accessibilityLabel={`${product.title}, ${product.price} coins`}
      style={({ pressed }) => [
        styles.card,
        isGrid ? styles.grid : styles.list,
        pressed && styles.pressed,
      ]}
    >
      <Image
        source={product.image}
        contentFit="contain"
        style={isGrid ? styles.gridImage : styles.listImage}
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={isGrid ? 1 : 2}>
          {product.title}
        </Text>
        {!isGrid && <Text style={styles.category}>{product.category}</Text>}
        <View style={styles.price}>
          <Coins size={14} color={c.muted} />
          <Text style={styles.priceText}>{product.price}</Text>
        </View>
        {owned && (
          <View style={styles.price}>
            <Check size={12} color={c.muted} />
            <Text style={styles.category}>Owned</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
}

/** Same box sizes as ProductCard, so nothing shifts when the real cards arrive. */
export function ProductCardSkeleton({ layout }: { layout: Props["layout"] }) {
  const styles = useStyles();
  const isGrid = layout === "grid";
  return (
    <View style={[styles.card, isGrid ? styles.grid : styles.list]}>
      <Skeleton style={isGrid ? styles.gridImage : styles.listImage} />
      <View style={styles.info}>
        <Skeleton style={{ height: 16, width: "80%" }} />
        {!isGrid && <Skeleton style={{ height: 14, width: "40%" }} />}
        <Skeleton style={{ height: 16, width: 48 }} />
      </View>
    </View>
  );
}

const useStyles = makeStyles((c) =>
  StyleSheet.create({
    card: {
      backgroundColor: c.card,
      borderRadius: 12,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.border,
      overflow: "hidden",
    },
    grid: { flex: 1 },
    list: { flexDirection: "row", alignItems: "center" },
    pressed: { opacity: 0.7 },
    gridImage: {
      width: "100%",
      aspectRatio: 1,
      backgroundColor: "#fff",
      marginTop: 10,
    },
    listImage: { width: 80, height: 80, margin: 8 },
    info: { flex: 1, padding: 10, gap: 4 },
    title: { fontSize: 14, fontWeight: "600", color: c.text },
    category: { fontSize: 12, color: c.muted, textTransform: "capitalize" },
    price: { flexDirection: "row", alignItems: "center", gap: 4 },
    priceText: { fontSize: 13, fontWeight: "600", color: c.textSecondary },
  }),
);
