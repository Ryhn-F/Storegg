import { useQuery } from "@tanstack/react-query";

import { fetchProduct, fetchProducts } from "@/api/products";

export const productKeys = {
  all: ["products"] as const,
  detail: (id: number | string) => ["products", String(id)] as const,
};

export function useProducts() {
  return useQuery({ queryKey: productKeys.all, queryFn: fetchProducts });
}

export function useProduct(id: number | string) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProduct(id),
    retry: false,
  });
}
