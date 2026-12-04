import { request } from "./client";

export type Customers = {
  id: number;
  nombre: string;
  apellido_paterno: string;
  apellido_materno: string | null;
  telefono: string | null;
  direccion: string | null;
  correo: string | null;
};

export const getCustomers = () => request<Customers[]>("/api/clientes");
