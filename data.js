// Datos de prueba para TecnoInnova S.A.
// Estos datos simulan la base de datos antes de conectar con Supabase

export const usuarios = [
  { id: 1, nombre: "Administrador", email: "admin@tecnoinnova.com", rol: "admin", password: "admin123", activo: true },
  { id: 2, nombre: "Juan Pérez", email: "juan@tecnoinnova.com", rol: "vendedor", password: "vendedor123", activo: true },
  { id: 3, nombre: "María García", email: "maria@tecnoinnova.com", rol: "tecnico", password: "tecnico123", activo: true },
  { id: 4, nombre: "Carlos López", email: "carlos@tecnoinnova.com", rol: "logistica", password: "logistica123", activo: true },
  { id: 5, nombre: "Ana Rodríguez", email: "ana@tecnoinnova.com", rol: "facturacion", password: "facturacion123", activo: true },
];

export const clientes = [
  { id: 1, nombre: "Empresa ABC S.A.", contacto: "Pedro Martínez", telefono: "300-123-4567", email: "pedro@abc.com", direccion: "Calle 123 #45-67, Bogotá", zona: "Norte", historial: "Bueno", pagosPendientes: false },
  { id: 2, nombre: "Constructora XYZ", contacto: "Luisa Torres", telefono: "310-987-6543", email: "luisa@xyz.com", direccion: "Carrera 45 #12-34, Medellín", zona: "Sur", historial: "Regular", pagosPendientes: true },
  { id: 3, nombre: "Hotel Las Palmas", contacto: "Roberto Díaz", telefono: "320-456-7890", email: "roberto@laspalmas.com", direccion: "Av. Principal #100, Cali", zona: "Este", historial: "Excelente", pagosPendientes: false },
  { id: 4, nombre: "Centro Comercial Plaza", contacto: "Diana Castro", telefono: "315-789-0123", email: "diana@plaza.com", direccion: "Calle 80 #24-15, Barranquilla", zona: "Oeste", historial: "Bueno", pagosPendientes: false },
  { id: 5, nombre: "Banco Financiero", contacto: "Andrés Silva", telefono: "301-234-5678", email: "andres@banco.com", direccion: "Carrera 7 #32-10, Bogotá", zona: "Norte", historial: "Excelente", pagosPendientes: false },
];

export const productos = [
  { id: 1, nombre: "Cámara de Videovigilancia HD", categoria: "Cámaras", precio: 450000, stock: 25, stockMinimo: 10, proveedor: "TechVision Corp" },
  { id: 2, nombre: "Sensor de Movimiento PIR", categoria: "Sensores", precio: 85000, stock: 50, stockMinimo: 20, proveedor: "SecureTech Ltda" },
  { id: 3, nombre: "Alarma Central Inalámbrica", categoria: "Alarmas", precio: 320000, stock: 8, stockMinimo: 15, proveedor: "AlarmPro S.A." },
  { id: 4, nombre: "Cámara PTZ 360°", categoria: "Cámaras", precio: 890000, stock: 12, stockMinimo: 5, proveedor: "TechVision Corp" },
  { id: 5, nombre: "Sensor de Humo Inteligente", categoria: "Sensores", precio: 120000, stock: 30, stockMinimo: 15, proveedor: "SecureTech Ltda" },
  { id: 6, nombre: "Panel de Control Touch", categoria: "Control", precio: 650000, stock: 5, stockMinimo: 8, proveedor: "AlarmPro S.A." },
  { id: 7, nombre: "Cámara Nocturna IR", categoria: "Cámaras", precio: 380000, stock: 18, stockMinimo: 10, proveedor: "TechVision Corp" },
  { id: 8, nombre: "Sirena de Emergencia", categoria: "Alarmas", precio: 95000, stock: 40, stockMinimo: 20, proveedor: "SecureTech Ltda" },
];

export const tecnicos = [
  { id: 1, nombre: "Miguel Ángel Ruiz", telefono: "310-111-2222", email: "miguel@tecnoinnova.com", zona: "Norte", especialidad: "Cámaras y Redes", cargaTrabajo: 2, disponible: true },
  { id: 2, nombre: "Sofía Herrera", telefono: "315-333-4444", email: "sofia@tecnoinnova.com", zona: "Sur", especialidad: "Alarmas y Sensores", cargaTrabajo: 4, disponible: false },
  { id: 3, nombre: "Diego Morales", telefono: "320-555-6666", email: "diego@tecnoinnova.com", zona: "Este", especialidad: "Instalación Integral", cargaTrabajo: 1, disponible: true },
  { id: 4, nombre: "Laura Vargas", telefono: "301-777-8888", email: "laura@tecnoinnova.com", zona: "Oeste", especialidad: "Cámaras y Control", cargaTrabajo: 3, disponible: true },
  { id: 5, nombre: "Javier Castro", telefono: "318-999-0000", email: "javier@tecnoinnova.com", zona: "Norte", especialidad: "Alarmas y Redes", cargaTrabajo: 5, disponible: false },
];

export const pedidos = [
  { id: 1, clienteId: 1, fecha: "2026-07-15", tipo: "Instalación Completa", productos: [1, 2, 3], estado: "Completado", tecnicoId: 1, total: 855000, fechaInstalacion: "2026-07-18", zona: "Norte" },
  { id: 2, clienteId: 3, fecha: "2026-07-16", tipo: "Mantenimiento", productos: [4], estado: "En Proceso", tecnicoId: 3, total: 890000, fechaInstalacion: "2026-07-22", zona: "Este" },
  { id: 3, clienteId: 5, fecha: "2026-07-17", tipo: "Instalación Completa", productos: [1, 2, 5, 8], estado: "Aprobado", tecnicoId: null, total: 735000, fechaInstalacion: null, zona: "Norte" },
  { id: 4, clienteId: 2, fecha: "2026-07-18", tipo: "Ampliación", productos: [6, 7], estado: "Pendiente", tecnicoId: null, total: 1030000, fechaInstalacion: null, zona: "Sur" },
  { id: 5, clienteId: 4, fecha: "2026-07-19", tipo: "Instalación Completa", productos: [2, 3, 5], estado: "Rechazado", tecnicoId: null, total: 505000, fechaInstalacion: null, zona: "Oeste" },
  { id: 6, clienteId: 1, fecha: "2026-07-19", tipo: "Mantenimiento", productos: [1], estado: "Aprobado", tecnicoId: 1, total: 450000, fechaInstalacion: "2026-07-25", zona: "Norte" },
];

export const facturas = [
  { id: 1, pedidoId: 1, numero: "FAC-2026-001", fecha: "2026-07-18", cliente: "Empresa ABC S.A.", monto: 855000, estado: "Pagada", metodoPago: "Transferencia" },
  { id: 2, pedidoId: 2, numero: "FAC-2026-002", fecha: "2026-07-20", cliente: "Hotel Las Palmas", monto: 890000, estado: "Pendiente", metodoPago: "Crédito" },
  { id: 3, pedidoId: 6, numero: "FAC-2026-003", fecha: "2026-07-20", cliente: "Empresa ABC S.A.", monto: 450000, estado: "Pendiente", metodoPago: "Efectivo" },
];

export const seguimientos = [
  { id: 1, pedidoId: 1, fecha: "2026-07-25", satisfaccion: 5, comentario: "Excelente servicio, muy profesionales", tipo: "Satisfacción", atendidoPor: "Ana Rodríguez" },
  { id: 2, pedidoId: 2, fecha: "2026-07-20", satisfaccion: 4, comentario: "Buen trabajo, pero se demoraron un poco", tipo: "Sugerencia", atendidoPor: "Ana Rodríguez" },
  { id: 3, pedidoId: 3, fecha: null, satisfaccion: null, comentario: null, tipo: "Pendiente", atendidoPor: null },
];

export const solicitudesReposicion = [
  { id: 1, productoId: 3, cantidad: 20, fecha: "2026-07-19", estado: "Enviada", proveedor: "AlarmPro S.A." },
  { id: 2, productoId: 6, cantidad: 15, fecha: "2026-07-20", estado: "Pendiente", proveedor: "AlarmPro S.A." },
];

// Estadísticas para el Dashboard
export const estadisticas = {
  totalPedidos: 6,
  pedidosAprobados: 3,
  pedidosCompletados: 1,
  pedidosRechazados: 1,
  totalFacturado: 2195000,
  facturasPendientes: 2,
  totalClientes: 5,
  tecnicosDisponibles: 2,
  productosBajoStock: 2,
  satisfaccionPromedio: 4.5,
  pedidosPorZona: [
    { zona: "Norte", cantidad: 3 },
    { zona: "Sur", cantidad: 1 },
    { zona: "Este", cantidad: 1 },
    { zona: "Oeste", cantidad: 1 },
  ],
  pedidosPorEstado: [
    { estado: "Pendiente", cantidad: 1 },
    { estado: "Aprobado", cantidad: 2 },
    { estado: "En Proceso", cantidad: 1 },
    { estado: "Completado", cantidad: 1 },
    { estado: "Rechazado", cantidad: 1 },
  ],
  ventasPorMes: [
    { mes: "Enero", monto: 1200000 },
    { mes: "Febrero", monto: 1800000 },
    { mes: "Marzo", monto: 950000 },
    { mes: "Abril", monto: 2100000 },
    { mes: "Mayo", monto: 1650000 },
    { mes: "Junio", monto: 2300000 },
    { mes: "Julio", monto: 2195000 },
  ],
  satisfaccionPorMes: [
    { mes: "Enero", promedio: 4.2 },
    { mes: "Febrero", promedio: 4.5 },
    { mes: "Marzo", promedio: 4.0 },
    { mes: "Abril", promedio: 4.8 },
    { mes: "Mayo", promedio: 4.3 },
    { mes: "Junio", promedio: 4.6 },
    { mes: "Julio", promedio: 4.5 },
  ],
};
