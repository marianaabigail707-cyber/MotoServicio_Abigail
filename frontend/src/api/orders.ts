import { request } from "./client";

export type OrderReferences = {
  cliente_id: number;
  categoria_id: number;
  repartidor_id: number;
  estado_id: number;
};

export type NewOrder = OrderReferences & {
  direccion_destino: string;
  precio: string;
  estado_id?: number;
  descripcion?: string;
  direccion_origen?: string;
  displayNameOrigen?: string | null;
  displayNameDestino?: string | null;
  origen_lat?: string;
  origen_lng?: string;
  destino_lat?: string;
  destino_lng?: string;
  distancia_km?: string;
  duracion_min?: string;
};

export type Order = OrderReferences & {
  id: number;
  cliente: string;
  categoria: string;
  repartidor: string;
  estado: string;
  estado_color: string;
  descripcion: string | null;
  direccion_origen: string | null;
  displayNameOrigen?: string | null;
  displayNameDestino?: string | null;
  origen_lat: string | null;
  origen_lng: string | null;
  direccion_destino: string;
  destino_lat: string | null;
  destino_lng: string | null;
  distancia_km: string | null;
  duracion_min: string | null;
  precio: string;
  creado_en: string;
};

export const getOrders = () => request<Order[]>("/api/pedidos");

export const createOrder = (payload: NewOrder) =>
  request<Order>("/api/pedidos", {
    method: "POST",
    body: JSON.stringify(payload),
  });