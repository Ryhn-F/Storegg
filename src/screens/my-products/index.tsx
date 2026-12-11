import { Link, Stack } from "expo-router";
import { Coins, Package } from "lucide-react-native";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { BackButton } from "@/components/back-button";
import { ProductCard } from "@/components/product-card";
import { useAppSelector } from "@/store/hooks";
import { selectOwnedProducts } from "@/store/wallet-slice";

export function MyProducts() {
  const products = useAppSelector(selectOwnedProducts);
  const totalValue = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <View style={styles.screen}>
      <Stack.Screen
        options={{ title: "My Products", headerLeft: () => <BackButton /> }}
      />

      <View style={styles.header}>
        <View style={styles.summary}>
          <View style={styles.row}>
            <Text style={styles.label}>Total Items:</Text>
            <Text style={styles.value}>{products.length}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Total Value:</Text>
            <View style={styles.coins}>
              <Coins size={14} color="#374151" />
              <Text style={styles.value}>{totalValue} coins</Text>
            </View>
          </View>
        </View>
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(p) => String(p.id)}
        contentContainerStyle={[
          styles.list,
          products.length === 0 && styles.emptyList,
        ]}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <ProductCard product={item} layout="grid" owned />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Package size={40} color="#9ca3af" />
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.label}>
              Products you buy will show up here.
            </Text>
            {/* dismissTo goes back to Home instead of stacking a second copy of it. */}
            <Link href="/" dismissTo asChild>
              <Pressable accessibilityRole="button" style={styles.button}>
                <Text style={styles.buttonText}>Browse products</Text>
              </Pressable>
            </Link>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f3f4f6" },
  header: {
    backgroundColor: "#fff",
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  summary: {
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    padding: 12,
    gap: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  coins: { flexDirection: "row", alignItems: "center", gap: 4 },
  label: { color: "#6b7280" },
  value: {
    fontWeight: "600",
    color: "#111827",
    fontVariant: ["tabular-nums"],
  },
  list: { padding: 6 },
  emptyList: { flexGrow: 1 },
  cell: { width: "50%", padding: 6 },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
  },
  emptyTitle: { fontSize: 16, fontWeight: "600", color: "#111827" },
  button: {
    marginTop: 8,
    backgroundColor: "#1f2937",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: { color: "#fff", fontWeight: "600" },
});
