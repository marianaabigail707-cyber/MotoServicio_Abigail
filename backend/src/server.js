import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

const allowedOrigins = ["http://localhost:5173", "https://mi-sitio.com"];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origen no permitido por CORS"));
      }
    },
  })
);

app.use(express.json());

const CAMPOS_PEDIDO_PERMITIDOS = [
  "categoria_id",
  "repartidor_id",
  "cliente_id",
  "estado_id",
  "precio",
  "descripcion",
  "destino_lat",
  "destino_lng",
  "duracion_min",
  "distancia_km",
  "direccion_origen",
  "direccion_destino",
  "origen_lat",
  "origen_lng",
];

app.get("/", (req, res) => {
  res.json({
    message:
      "Bienvenido al backend de mi motoservicio para conectarse al frontend de la app",
  });
});

app.get("/api/categorias", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre FROM categorias ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar categorias" });
  }
});

app.get("/api/clientes", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, nombre, apellido_paterno, apellido_materno,
              telefono, direccion, correo
       FROM clientes ORDER BY id`
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar clientes" });
  }
});

app.get("/api/pedidos", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
          pedidos.id,
          pedidos.cliente_id,
          categorias.nombre AS categoria,
          CONCAT_WS(' ', clientes.nombre, clientes.apellido_paterno, clientes.apellido_materno) AS cliente,
          pedidos.estado_id,
          estados.nombre AS estado,
          estados.color AS estado_color,
          pedidos.repartidor_id,
          CONCAT_WS(' ', repartidores.nombre, repartidores.apellido_paterno, repartidores.apellido_materno) AS repartidor,
          pedidos.precio,
          pedidos.descripcion,
          pedidos.destino_lat,
          pedidos.destino_lng,
          pedidos.creado_en,
          pedidos.duracion_min,
          pedidos.distancia_km,
          pedidos.direccion_origen,
          pedidos.direccion_destino,
          COALESCE(NULLIF(pedidos.direccion_origen, ''), 'Sin origen') AS "displayNameOrigen",
          COALESCE(NULLIF(pedidos.direccion_destino, ''), 'Sin destino') AS "displayNameDestino",
          pedidos.origen_lat,
          pedidos.origen_lng
       FROM pedidos
       JOIN clientes ON clientes.id = pedidos.cliente_id
       JOIN categorias ON categorias.id = pedidos.categoria_id
       JOIN estados ON estados.id = pedidos.estado_id
       JOIN repartidores ON repartidores.id = pedidos.repartidor_id
       ORDER BY pedidos.id DESC`
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar pedidos" });
  }
});

app.post("/api/pedidos", async (req, res) => {
  const {
    cliente_id,
    categoria_id,
    repartidor_id,
    estado_id,
    descripcion = null,
    direccion_origen = null,
    origen_lat = null,
    origen_lng = null,
    direccion_destino,
    destino_lat = null,
    destino_lng = null,
    duracion_min = null,
    distancia_km = null,
    precio,
  } = req.body;

  if (
    !cliente_id ||
    !categoria_id ||
    !repartidor_id ||
    !direccion_destino ||
    precio === undefined ||
    precio === null ||
    Number.isNaN(Number(precio)) ||
    Number(precio) < 0
  ) {
    return res.status(400).json({
      error:
        "Los campos cliente_id, categoria_id, repartidor_id, direccion_destino y precio (>= 0) son obligatorios",
    });
  }

  try {
    let pedidoEstadoId = estado_id;
    if (!pedidoEstadoId) {
      const estado = await pool.query(
        "SELECT id FROM estados WHERE nombre = 'Pendiente' LIMIT 1"
      );
      pedidoEstadoId = estado.rows[0]?.id;
    }

    if (!pedidoEstadoId) {
      return res
        .status(400)
        .json({ error: "No se pudo determinar el estado del pedido" });
    }

    const result = await pool.query(
      `INSERT INTO pedidos
        (cliente_id, categoria_id, repartidor_id, estado_id, descripcion,
         direccion_origen, origen_lat, origen_lng, direccion_destino,
         destino_lat, destino_lng, duracion_min, distancia_km, precio)
       VALUES
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
       RETURNING *`,
      [
        cliente_id,
        categoria_id,
        repartidor_id,
        pedidoEstadoId,
        descripcion,
        direccion_origen,
        origen_lat,
        origen_lng,
        direccion_destino,
        destino_lat,
        destino_lng,
        duracion_min,
        distancia_km,
        precio,
      ]
    );

    const pedidoCreado = result.rows[0];
    res.status(201).json({
      ...pedidoCreado,
      displayNameOrigen: pedidoCreado.direccion_origen || "Sin origen",
      displayNameDestino: pedidoCreado.direccion_destino || "Sin destino",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear el pedido" });
  }
});

app.patch("/api/pedidos/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID de pedido inválido" });
  }

  const entradasValidas = Object.entries(req.body ?? {}).filter(
    ([campo, valor]) =>
      CAMPOS_PEDIDO_PERMITIDOS.includes(campo) && valor !== undefined
  );

  if (entradasValidas.length === 0) {
    return res.status(400).json({
      error:
        "Debes enviar al menos un campo permitido para actualizar (ej. estado_id, precio, descripcion, direccion_destino)",
    });
  }

  const setClauses = entradasValidas.map(
    ([campo], index) => `${campo} = $${index + 1}`
  );
  const values = entradasValidas.map(([, valor]) => valor);
  values.push(id);

  try {
    const result = await pool.query(
      `UPDATE pedidos
       SET ${setClauses.join(", ")}
       WHERE id = $${values.length}
       RETURNING *`,
      values
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar el pedido" });
  }
});

app.delete("/api/pedidos/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID de pedido inválido" });
  }

  try {
    const result = await pool.query(
      "DELETE FROM pedidos WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }

    res.json({ message: "Pedido eliminado correctamente", id: result.rows[0].id });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el pedido" });
  }
});

app.listen(port, () => {
  console.log(`Backend disponible en http://localhost:${port}`);
});