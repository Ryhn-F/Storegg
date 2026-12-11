import { Link, Stack } from "expo-router";
import { LayoutGrid, List, Package, Search } from "lucide-react-native";
import { useState } from "react";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { CoinBadge } from "@/components/coin-badge";
import { ProductCard, ProductCardSkeleton } from "@/components/product-card";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { useProducts } from "@/hooks/use-products";

import { ExitConfirm } from "./exit-confirm";

type Layout = "grid" | "list";

export function Home() {
  const { data, isPending, isError, error, refetch, isRefetching } =
    useProducts();
  const [query, setQuery] = useState("");
  const [layout, setLayout] = useState<Layout>("grid");
  const isGrid = layout === "grid";

  const debouncedQuery = useDebouncedValue(query);

  const products = data?.filter((p) =>
    p.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase()),
  );

  return (
    <View style={styles.screen}>
      <ExitConfirm />
      <Stack.Screen
        options={{
          title: "Storegg",
          headerRight: () => (
            <Link href="/minigame" asChild style={{ marginRight: 20 }}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Coin balance, open Lucky Egg"
              >
                <CoinBadge />
              </Pressable>
            </Link>
          ),
        }}
      />

      <View style={styles.toolbar}>
        <View style={styles.search}>
          <Search size={16} color="#9ca3af" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            placeholderTextColor="#9ca3af"
            value={query}
            onChangeText={setQuery}
            autoCorrect={false}
            returnKeyType="search"
            clearButtonMode="while-editing"
            accessibilityLabel="Search products"
          />
        </View>

        <View style={styles.row}>
          <Link href="/my-products" asChild>
            <Pressable accessibilityRole="button" style={styles.myProducts}>
              <Package size={16} color="#fff" />
              <Text style={styles.myProductsText}>My Products</Text>
            </Pressable>
          </Link>

          <View style={styles.toggle}>
            <ToggleButton
              label="Grid view"
              active={isGrid}
              onPress={() => setLayout("grid")}
            >
              <LayoutGrid size={16} color={isGrid ? "#fff" : "#6b7280"} />
            </ToggleButton>
            <ToggleButton
              label="List view"
              active={!isGrid}
              onPress={() => setLayout("list")}
            >
              <List size={16} color={!isGrid ? "#fff" : "#6b7280"} />
            </ToggleButton>
          </View>
        </View>
      </View>

      {isPending ? (
        <View
          style={[styles.listContent, isGrid && styles.skeletonGrid]}
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel="Loading products"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <View key={i} style={isGrid ? styles.gridCell : styles.listCell}>
              <ProductCardSkeleton layout={layout} />
            </View>
          ))}
        </View>
      ) : isError ? (
        <View style={styles.center}>
          <Text style={styles.muted}>{error.message}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => refetch()}
            style={styles.retry}
          >
            <Text style={styles.myProductsText}>Try again</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          // numColumns can't change on the fly; a new key remounts the list.
          key={layout}
          data={products}
          numColumns={isGrid ? 2 : 1}
          keyExtractor={(p) => String(p.id)}
          contentContainerStyle={styles.listContent}
          keyboardDismissMode="on-drag"
          refreshing={isRefetching}
          onRefresh={refetch}
          ListEmptyComponent={
            <Text style={[styles.muted, styles.empty]}>No products found</Text>
          }
          renderItem={({ item }) => (
            <View style={isGrid ? styles.gridCell : styles.listCell}>
              <ProductCard product={item} layout={layout} />
            </View>
          )}
        />
      )}
    </View>
  );
}

function ToggleButton({
  label,
  active,
  onPress,
  children,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      hitSlop={6}
      style={[styles.toggleButton, active && styles.toggleActive]}
    >
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f3f4f6" },
  toolbar: {
    backgroundColor: "#fff",
    padding: 12,
    gap: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#e5e7eb",
  },
  search: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchInput: { flex: 1, paddingVertical: 10, fontSize: 15, color: "#111827" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  myProducts: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1f2937",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  myProductsText: { color: "#fff", fontWeight: "600" },
  toggle: { flexDirection: "row", gap: 6 },
  toggleButton: { padding: 8, borderRadius: 8, backgroundColor: "#f3f4f6" },
  toggleActive: { backgroundColor: "#1f2937" },
  listContent: { padding: 6 },
  skeletonGrid: { flexDirection: "row", flexWrap: "wrap" },
  gridCell: { width: "50%", padding: 6 },
  listCell: { padding: 6 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 12 },
  muted: { color: "#6b7280" },
  empty: { textAlign: "center", marginTop: 40 },
  retry: {
    backgroundColor: "#1f2937",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
});
