import { useLocalSearchParams } from "expo-router";

import { ProductDetail } from "@/screens/product-detail";

export default function ProductDetailRoute() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <ProductDetail id={id} />;
}
