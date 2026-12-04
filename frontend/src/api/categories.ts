import { request } from "./client";

export type Categories = {
  id: number;
  nombre: string;
};

export const getCategories = () => request<Categories[]>("/api/categorias");
