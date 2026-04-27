import { api } from "../components/Api/api";






export const allFilterOptions = async () => {
    const res = await api.get(`/products/filterOptions/product`);
    return res.data;
}


export const getProducts = async ( page: number, limit: number,types?: string,rarity?: string) => {

  const params: Record<string, any> = {
    page: page || 1,
    limit: limit || 20,
  };

  // types থাকলে add হবে
  if (types && types !== "All") {
    params.types = types;
  }

  // rarity থাকলে add হবে
  if (rarity && rarity !== "All") {
    params.rarity = rarity;
  }

  const res = await api.get('/products', { params });

  return res?.data;
};