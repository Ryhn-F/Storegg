import { API_URL } from "@/constants";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
};

type ProductDto = Product;

const toProduct = (dto: ProductDto): Product => ({
  id: dto.id,
  title: dto.title,
  price: Math.round(dto.price),
  description: dto.description,
  category: dto.category,
  image: dto.image,
});

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const data = await res.json().catch(() => null);
  if (data == null) throw new Error("Not found");
  return data as T;
}

export async function fetchProducts(): Promise<Product[]> {
  const list = await getJson<ProductDto[]>("/products");
  return list.map(toProduct);
}

export async function fetchProduct(id: number | string): Promise<Product> {
  return toProduct(await getJson<ProductDto>(`/products/${id}`));
}
