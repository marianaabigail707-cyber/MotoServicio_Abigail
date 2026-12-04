

 -- Script de población para PostgreSQL (compatible con GENERATED ALWAYS AS IDENTITY)
-- Nota: Asegúrate de que la tabla "estados" ya tenga registros previos.
-- Este script asume que los IDs de "estados" comienzan en 1 (ej. 1, 2, 3, 4).
-- Si tus IDs de estados son distintos, ajusta el subselect en la inserción de pedidos.
BEGIN;

-- 1. Insertar Estados exactos
INSERT INTO estados (nombre, descripcion, color)
VALUES
    ('Pendiente', 'Pedido recibido y pendiente de entrega', '#F59E0B'),
    ('En Camino', 'Pedido en ruta al destino', '#3B82F6'),
    ('Entrego', 'Pedido entregado', '#22C55E'),
    ('Cancelado', 'Pedido cancelado', '#c52222')
ON CONFLICT (nombre) DO NOTHING;

-- 2. Insertar 1 Repartidor
INSERT INTO repartidores (
    nombre, apellido_paterno, apellido_materno, telefono, licencia, placa, correo, contrasena_hash
) VALUES (
    'Carlos', 'Mendoza', 'Ruiz', '9831122334', 'LIC-QROO-884920', 'UUV-452-A', 'carlos.mendoza@entregas.mx', '$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW'
) ON CONFLICT (correo) DO NOTHING;

-- 3. Insertar Categorías
INSERT INTO categorias (nombre) VALUES
    ('Comida Rápida'),
    ('Supermercado y Abarrotes'),
    ('Farmacia y Salud'),
    ('Paquetería y Documentos'),
    ('Electrónica y Accesorios'),
    ('Bebidas y Licores'),
    ('Postres y Cafetería'),
    ('Ferretería y Hogar')
ON CONFLICT (nombre) DO NOTHING;

-- 4. Insertar 25 Clientes
INSERT INTO clientes (nombre, apellido_paterno, apellido_materno, telefono, direccion, correo) VALUES
    ('Ana', 'López', 'García', '9831010101', 'Av. Héroes #120, Col. Centro', 'ana.lopez@correo.com'),
    ('Luis', 'Pérez', 'Martínez', '9831020202', 'Av. Insurgentes #450, Col. Caminera', 'luis.perez@correo.com'),
    ('María', 'González', 'Sánchez', '9831030303', 'Calle Cristóbal Colón #88, Col. Centro', 'maria.gonzalez@correo.com'),
    ('Jorge', 'Ramírez', 'Torres', '9831040404', 'Av. Álvaro Obregón #310, Col. Centro', 'jorge.ramirez@correo.com'),
    ('Sofía', 'Hernández', 'Flores', '9831050505', 'Calle Plutarco Elías Calles #215, Col. Barrio Bravo', 'sofia.hernandez@correo.com'),
    ('Miguel', 'Díaz', 'Cruz', '9831060606', 'Av. Andrés Quintana Roo #512, Col. Taxistas', 'miguel.diaz@correo.com'),
    ('Laura', 'Morales', 'Vázquez', '9831070707', 'Calle Erick Paolo Martínez #102, Col. Payo Obispo', 'laura.morales@correo.com'),
    ('Pedro', 'Castillo', 'Reyes', '9831080808', 'Av. Maxuxac #780, Col. Proterritorio', 'pedro.castillo@correo.com'),
    ('Elena', 'Ortiz', 'Gutiérrez', '9831090909', 'Calle Juárez #45, Col. Centro', 'elena.ortiz@correo.com'),
    ('Fernando', 'Chávez', 'Mendoza', '9831101010', 'Blvd. Bahía #900, Col. Bosque', 'fernando.chavez@correo.com'),
    ('Valeria', 'Ruiz', 'Jiménez', '9831111111', 'Av. San Salvador #330, Col. 8 de Octubre', 'valeria.ruiz@correo.com'),
    ('Ricardo', 'Aguilar', 'Navarro', '9831121212', 'Calle Carmen Ochoa de Merino #150, Col. Centro', 'ricardo.aguilar@correo.com'),
    ('Gabriela', 'Silva', 'Ramos', '9831131313', 'Av. Venustiano Carranza #620, Col. Adolfo López Mateos', 'gabriela.silva@correo.com'),
    ('Alejandro', 'Rojas', 'Medina', '9831141414', 'Calle Lázaro Cárdenas #280, Col. Plutarco Elías Calles', 'alejandro.rojas@correo.com'),
    ('Daniela', 'Vargas', 'Castro', '9831151515', 'Av. Constituyentes #410, Col. Del Bosque', 'daniela.vargas@correo.com'),
    ('Roberto', 'Guzmán', 'Herrera', '9831161616', 'Calle Sicilia #95, Col. Italia', 'roberto.guzman@correo.com'),
    ('Patricia', 'Méndez', 'Paredes', '9831171717', 'Av. Javier Rojo Gómez #540, Col. Pacto Obrero', 'patricia.mendez@correo.com'),
    ('Eduardo', 'Salazar', 'Peña', '9831181818', 'Calle 4 de Marzo #112, Col. Solidaridad', 'eduardo.salazar@correo.com'),
    ('Camila', 'Fuentes', 'Ibarra', '9831191919', 'Av. Universidad #205, Col. Magisterial', 'camila.fuentes@correo.com'),
    ('Hugo', 'Cabrera', 'Ríos', '9831202020', 'Calle Primo de Verdad #318, Col. Centro', 'hugo.cabrera@correo.com'),
    ('Natalia', 'Campos', 'Vega', '9831212121', 'Av. Centenario #840, Col. Nuevo Progreso', 'natalia.campos@correo.com'),
    ('Óscar', 'Núñez', 'Solís', '9831222222', 'Calle Nicolás Bravo #77, Col. Centro', 'oscar.nunez@correo.com'),
    ('Paola', 'Cortés', 'Miranda', '9831232323', 'Av. Calzada Veracruz #490, Col. Barrio Bravo', 'paola.cortes@correo.com'),
    ('Andrés', 'Espinoza', 'León', '9831242424', 'Calle Bugambilias #63, Col. Jardines', 'andres.espinoza@correo.com'),
    ('Mónica', 'Pacheco', 'Cárdenas', '9831252525', 'Av. Nicolás Bravo #515, Col. Adolfo López Mateos', 'monica.pacheco@correo.com')
ON CONFLICT (correo) DO NOTHING;

-- 5. Insertar 200 Pedidos haciendo match exacto con los IDs generados
INSERT INTO pedidos (
    categoria_id,
    repartidor_id,
    cliente_id,
    estado_id,
    precio,
    descripcion,
    origen_lat,
    origen_lng,
    direccion_origen,
    destino_lat,
    destino_lng,
    direccion_destino,
    creado_en,
    duracion_min,
    distancia_km
)
SELECT
    (SELECT id FROM categorias ORDER BY random() + (gs * 0) LIMIT 1),
    (SELECT id FROM repartidores WHERE correo = 'carlos.mendoza@entregas.mx' LIMIT 1),
    (SELECT id FROM clientes ORDER BY random() + (gs * 0) LIMIT 1),
    (SELECT id FROM estados WHERE nombre =
        CASE
            WHEN gs <= 15 THEN 'Pendiente'
            WHEN gs <= 25 THEN 'En Camino'
            WHEN gs <= 180 THEN 'Entrego'
            ELSE 'Cancelado'
        END
    LIMIT 1),
    ROUND((45 + random() * 405)::numeric, 2),
    (ARRAY[
        'Entrega estándar a domicilio, tocar timbre',
        'Pedido frágil, manejar con precaución',
        'Dejar en recepción / caseta de vigilancia',
        'Pago contra entrega confirmado, llevar cambio',
        'Entrega express urgente en puerta principal',
        'Paquete sellado, solicitar firma o código al entregar',
        'Alimentos calientes, mantener en mochila térmica',
        'Llamar al cliente 5 minutos antes de llegar'
    ])[1 + floor(random() * 8)::int] || ' (Ref #' || gs || ')',
    ROUND((18.495000 + random() * 0.040000)::numeric, 6),
    ROUND((-88.330000 + random() * 0.050000)::numeric, 6),
    (ARRAY[
        'Plaza Las Américas, Av. Insurgentes',
        'Mercado Ignacio Manuel Altamirano, Centro',
        'Supermercado Av. Héroes #240',
        'Farmacia Yza, Av. Álvaro Obregón',
        'Restaurante Zona Centro, Calle Juárez',
        'Bodega Comercial, Av. Maxuxac',
        'Cafetería Blvd. Bahía #310',
        'Centro de Distribución, Av. Constituyentes'
    ])[1 + floor(random() * 8)::int],
    ROUND((18.495000 + random() * 0.040000)::numeric, 6),
    ROUND((-88.330000 + random() * 0.050000)::numeric, 6),
    'Calle ' || (1 + floor(random() * 50)::int) || ' #' || (100 + floor(random() * 899)::int) || ', Col. ' ||
    (ARRAY['Centro', 'Payo Obispo', 'Proterritorio', 'Adolfo López Mateos', 'Del Bosque', '8 de Octubre', 'Taxistas', 'Jardines'])[1 + floor(random() * 8)::int],
    CASE
        WHEN gs <= 25 THEN CURRENT_TIMESTAMP - (random() * interval '3 hours')
        ELSE CURRENT_TIMESTAMP - (interval '4 hours' + random() * interval '30 days')
    END,
    (8 + floor(random() * 38))::int,
    ROUND((1.2 + random() * 13.3)::numeric, 2)
FROM generate_series(1, 200) AS gs;

COMMIT;