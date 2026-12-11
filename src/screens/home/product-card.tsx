import { Image } from "expo-image";
import { router } from "expo-router";
import { Coins } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";

import type { Product } from "@/api/products";

type Props = { product: Product; layout: "grid" | "list" };

export function ProductCard({ product, layout }: Props) {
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
          <Coins size={14} color="#6b7280" />
          <Text style={styles.priceText}>{product.price}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#e5e7eb",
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
  title: { fontSize: 14, fontWeight: "600", color: "#111827" },
  category: { fontSize: 12, color: "#6b7280", textTransform: "capitalize" },
  price: { flexDirection: "row", alignItems: "center", gap: 4 },
  priceText: { fontSize: 13, fontWeight: "600", color: "#374151" },
});
