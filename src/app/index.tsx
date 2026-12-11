import { useProducts } from "@/hooks/use-products";
import { Image } from "expo-image";
import { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Index() {
  const { data, isPending, isError, error, refetch, isRefetching } =
    useProducts();

  const [query, setQuery] = useState("");

  if (isPending) return <ActivityIndicator style={{ flex: 1 }} />;

  if (isError)
    return (
      <View style={styles.container}>
        <Text>{error.message}</Text>
      </View>
    );

  const products = data.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <FlatList
      data={products}
      keyExtractor={(p) => String(p.id)}
      ListHeaderComponent={
        <TextInput
          placeholder="Search products..."
          value={query}
          onChangeText={setQuery}
        />
      }
      refreshing={isRefetching}
      onRefresh={refetch}
      renderItem={({ item }) => (
        <View>
          <Image
            source={item.image}
            style={{ width: 80, height: 80 }}
            contentFit="contain"
          />

          <Text> {item.title}</Text>
          <Text> {item.price} Coins</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
