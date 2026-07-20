-- ============================================================
-- BASE DE DATOS: TecnoInnova S.A.
-- Sistema de Gestión de Seguridad Electrónica
-- Análisis de Sistemas II / Base de Datos I
-- Profesor: Ing. Simón Castillo
-- ============================================================

-- Eliminar tablas si existen (para recrear)
DROP TABLE IF EXISTS seguimientos CASCADE;
DROP TABLE IF EXISTS facturas CASCADE;
DROP TABLE IF EXISTS pedidos CASCADE;
DROP TABLE IF EXISTS tecnicos CASCADE;
DROP TABLE IF EXISTS productos CASCADE;
DROP TABLE IF EXISTS clientes CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;

-- ============================================================
-- 1. TABLA: USUARIOS
-- ============================================================
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    rol VARCHAR(20) NOT NULL CHECK (rol IN ('admin', 'vendedor', 'tecnico', 'logistica', 'facturacion')),
    password VARCHAR(100) NOT NULL,
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 2. TABLA: CLIENTES
-- ============================================================
CREATE TABLE clientes (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    contacto VARCHAR(100),
    telefono VARCHAR(20),
    email VARCHAR(100),
    direccion TEXT,
    zona VARCHAR(50),
    historial VARCHAR(20) DEFAULT 'Bueno',
    pagos_pendientes BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 3. TABLA: PRODUCTOS
-- ============================================================
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(50),
    precio INTEGER NOT NULL CHECK (precio >= 0),
    stock INTEGER DEFAULT 0 CHECK (stock >= 0),
    stock_minimo INTEGER DEFAULT 10,
    proveedor VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 4. TABLA: TÉCNICOS
-- ============================================================
CREATE TABLE tecnicos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    telefono VARCHAR(20),
    email VARCHAR(100),
    zona VARCHAR(50),
    especialidad VARCHAR(100),
    carga_trabajo INTEGER DEFAULT 0 CHECK (carga_trabajo >= 0 AND carga_trabajo <= 5),
    disponible BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 5. TABLA: PEDIDOS
-- ============================================================
CREATE TABLE pedidos (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER NOT NULL REFERENCES clientes(id) ON DELETE CASCADE,
    fecha DATE DEFAULT CURRENT_DATE,
    tipo VARCHAR(50) NOT NULL,
    productos INTEGER[] DEFAULT '{}',
    estado VARCHAR(20) DEFAULT 'Pendiente' CHECK (estado IN ('Pendiente', 'Aprobado', 'En Proceso', 'Completado', 'Rechazado')),
    tecnico_id INTEGER REFERENCES tecnicos(id) ON DELETE SET NULL,
    total INTEGER DEFAULT 0,
    fecha_instalacion DATE,
    zona VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 6. TABLA: FACTURAS
-- ============================================================
CREATE TABLE facturas (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    numero VARCHAR(20) UNIQUE NOT NULL,
    fecha DATE DEFAULT CURRENT_DATE,
    cliente VARCHAR(100) NOT NULL,
    monto INTEGER NOT NULL CHECK (monto >= 0),
    estado VARCHAR(20) DEFAULT 'Pendiente' CHECK (estado IN ('Pagada', 'Pendiente')),
    metodo_pago VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- 7. TABLA: SEGUIMIENTOS (POSTVENTA)
-- ============================================================
CREATE TABLE seguimientos (
    id SERIAL PRIMARY KEY,
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    fecha DATE,
    satisfaccion INTEGER CHECK (satisfaccion BETWEEN 1 AND 5),
    comentario TEXT,
    tipo VARCHAR(50) DEFAULT 'Pendiente' CHECK (tipo IN ('Satisfacción', 'Sugerencia', 'Reclamo', 'Pendiente')),
    atendido_por VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- INSERTS DE DATOS DE PRUEBA
-- ============================================================

-- Usuarios
INSERT INTO usuarios (nombre, email, rol, password) VALUES
('Administrador', 'admin@tecnoinnova.com', 'admin', 'admin123'),
('Juan Pérez', 'juan@tecnoinnova.com', 'vendedor', 'vendedor123'),
('María García', 'maria@tecnoinnova.com', 'tecnico', 'tecnico123'),
('Carlos López', 'carlos@tecnoinnova.com', 'logistica', 'logistica123'),
('Ana Rodríguez', 'ana@tecnoinnova.com', 'facturacion', 'facturacion123');

-- Clientes
INSERT INTO clientes (nombre, contacto, telefono, email, direccion, zona, historial, pagos_pendientes) VALUES
('Empresa ABC S.A.', 'Pedro Martínez', '300-123-4567', 'pedro@abc.com', 'Calle 123 #45-67, Bogotá', 'Norte', 'Bueno', false),
('Constructora XYZ', 'Luisa Torres', '310-987-6543', 'luisa@xyz.com', 'Carrera 45 #12-34, Medellín', 'Sur', 'Regular', true),
('Hotel Las Palmas', 'Roberto Díaz', '320-456-7890', 'roberto@laspalmas.com', 'Av. Principal #100, Cali', 'Este', 'Excelente', false),
('Centro Comercial Plaza', 'Diana Castro', '315-789-0123', 'diana@plaza.com', 'Calle 80 #24-15, Barranquilla', 'Oeste', 'Bueno', false),
('Banco Financiero', 'Andrés Silva', '301-234-5678', 'andres@banco.com', 'Carrera 7 #32-10, Bogotá', 'Norte', 'Excelente', false);

-- Productos
INSERT INTO productos (nombre, categoria, precio, stock, stock_minimo, proveedor) VALUES
('Cámara de Videovigilancia HD', 'Cámaras', 450000, 25, 10, 'TechVision Corp'),
('Sensor de Movimiento PIR', 'Sensores', 85000, 50, 20, 'SecureTech Ltda'),
('Alarma Central Inalámbrica', 'Alarmas', 320000, 8, 15, 'AlarmPro S.A.'),
('Cámara PTZ 360°', 'Cámaras', 890000, 12, 5, 'TechVision Corp'),
('Sensor de Humo Inteligente', 'Sensores', 120000, 30, 15, 'SecureTech Ltda'),
('Panel de Control Touch', 'Control', 650000, 5, 8, 'AlarmPro S.A.'),
('Cámara Nocturna IR', 'Cámaras', 380000, 18, 10, 'TechVision Corp'),
('Sirena de Emergencia', 'Alarmas', 95000, 40, 20, 'SecureTech Ltda');

-- Técnicos
INSERT INTO tecnicos (nombre, telefono, email, zona, especialidad, carga_trabajo, disponible) VALUES
('Miguel Ángel Ruiz', '310-111-2222', 'miguel@tecnoinnova.com', 'Norte', 'Cámaras y Redes', 2, true),
('Sofía Herrera', '315-333-4444', 'sofia@tecnoinnova.com', 'Sur', 'Alarmas y Sensores', 4, false),
('Diego Morales', '320-555-6666', 'diego@tecnoinnova.com', 'Este', 'Instalación Integral', 1, true),
('Laura Vargas', '301-777-8888', 'laura@tecnoinnova.com', 'Oeste', 'Cámaras y Control', 3, true),
('Javier Castro', '318-999-0000', 'javier@tecnoinnova.com', 'Norte', 'Alarmas y Redes', 5, false);

-- Pedidos
INSERT INTO pedidos (cliente_id, fecha, tipo, productos, estado, tecnico_id, total, fecha_instalacion, zona) VALUES
(1, '2026-07-15', 'Instalación Completa', ARRAY[1, 2, 3], 'Completado', 1, 855000, '2026-07-18', 'Norte'),
(3, '2026-07-16', 'Mantenimiento', ARRAY[4], 'En Proceso', 3, 890000, '2026-07-22', 'Este'),
(5, '2026-07-17', 'Instalación Completa', ARRAY[1, 2, 5, 8], 'Aprobado', NULL, 735000, NULL, 'Norte'),
(2, '2026-07-18', 'Ampliación', ARRAY[6, 7], 'Pendiente', NULL, 1030000, NULL, 'Sur'),
(4, '2026-07-19', 'Instalación Completa', ARRAY[2, 3, 5], 'Rechazado', NULL, 505000, NULL, 'Oeste'),
(1, '2026-07-19', 'Mantenimiento', ARRAY[1], 'Aprobado', 1, 450000, '2026-07-25', 'Norte');

-- Facturas
INSERT INTO facturas (pedido_id, numero, fecha, cliente, monto, estado, metodo_pago) VALUES
(1, 'FAC-2026-001', '2026-07-18', 'Empresa ABC S.A.', 855000, 'Pagada', 'Transferencia'),
(2, 'FAC-2026-002', '2026-07-20', 'Hotel Las Palmas', 890000, 'Pendiente', 'Crédito'),
(6, 'FAC-2026-003', '2026-07-20', 'Empresa ABC S.A.', 450000, 'Pendiente', 'Efectivo');

-- Seguimientos
INSERT INTO seguimientos (pedido_id, fecha, satisfaccion, comentario, tipo, atendido_por) VALUES
(1, '2026-07-25', 5, 'Excelente servicio, muy profesionales', 'Satisfacción', 'Ana Rodríguez'),
(2, '2026-07-20', 4, 'Buen trabajo, pero se demoraron un poco', 'Sugerencia', 'Ana Rodríguez'),
(3, NULL, NULL, NULL, 'Pendiente', NULL);

-- ============================================================
-- VISTAS ÚTILES PARA EL DASHBOARD
-- ============================================================

-- Vista de pedidos con info de cliente
CREATE VIEW vista_pedidos_completos AS
SELECT 
    p.id,
    p.fecha,
    p.tipo,
    p.estado,
    p.total,
    p.fecha_instalacion,
    p.zona,
    c.nombre as cliente_nombre,
    c.telefono as cliente_telefono,
    c.email as cliente_email,
    t.nombre as tecnico_nombre
FROM pedidos p
LEFT JOIN clientes c ON p.cliente_id = c.id
LEFT JOIN tecnicos t ON p.tecnico_id = t.id;

-- Vista de facturas pendientes
CREATE VIEW vista_facturas_pendientes AS
SELECT * FROM facturas WHERE estado = 'Pendiente';

-- Vista de productos con stock bajo
CREATE VIEW vista_stock_bajo AS
SELECT * FROM productos WHERE stock <= stock_minimo;

-- Vista de satisfacción promedio
CREATE VIEW vista_satisfaccion_promedio AS
SELECT 
    AVG(satisfaccion) as promedio,
    COUNT(*) as total_seguimientos
FROM seguimientos 
WHERE satisfaccion IS NOT NULL;
