# TecnoInnova S.A. - Sistema de Gestión

## Proyecto Final de Semestre
**Materias:** Análisis de Sistemas II & Base de Datos I  
**Profesor:** Ing. Simón Castillo  
**Empresa:** TecnoInnova S.A. (Sistemas de Seguridad Electrónica)

---

## 📋 Contenido del Sistema

El sistema cubre los 5 procesos principales de TecnoInnova S.A.:

1. **Gestión de Pedidos** - Recepción, validación y aprobación de pedidos
2. **Asignación de Técnicos** - Gestión de técnicos y órdenes de instalación
3. **Control de Inventario** - Stock de productos y solicitudes de reposición
4. **Facturación** - Emisión de facturas y control de pagos
5. **Seguimiento Postventa** - Atención al cliente y satisfacción

---

## 🚀 Tecnologías Utilizadas

| Tecnología | Uso |
|------------|-----|
| **React** | Framework frontend |
| **Tailwind CSS** | Estilos y diseño responsive |
| **Recharts** | Gráficos y dashboard |
| **Lucide React** | Iconos |
| **Supabase** | Base de datos PostgreSQL (futuro) |

---

## 📦 Instalación Local

### Requisitos previos
- Node.js (v16 o superior)
- npm o yarn

### Pasos

```bash
# 1. Clonar o descargar el proyecto
cd tecno-innova-app

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm start

# 4. Abrir en navegador
# http://localhost:3000
```

---

## 🔐 Credenciales de Acceso

### Usuario Administrador
- **Email:** `admin@tecnoinnova.com`
- **Contraseña:** `admin123`
- **Rol:** Administrador (acceso total)

### Otros usuarios de prueba
| Rol | Email | Contraseña |
|-----|-------|------------|
| Vendedor | juan@tecnoinnova.com | vendedor123 |
| Técnico | maria@tecnoinnova.com | tecnico123 |
| Logística | carlos@tecnoinnova.com | logistica123 |
| Facturación | ana@tecnoinnova.com | facturacion123 |

---

## 📊 Dashboard

El dashboard incluye:
- **Gráfico de área:** Ventas por mes
- **Gráfico circular:** Pedidos por estado
- **Gráfico de barras:** Pedidos por zona geográfica
- **Gráfico de líneas:** Nivel de satisfacción del cliente
- **Tablas:** Pedidos recientes y facturas pendientes

---

## 🗄️ Base de Datos (Supabase)

Para conectar con Supabase:

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ejecutar el SQL en `database/schema.sql`
3. Obtener URL y API Key desde Project Settings > API
4. Configurar en `src/utils/supabase.js`

---

## 🌐 Despliegue en Vercel

1. Crear cuenta en [vercel.com](https://vercel.com)
2. Importar repositorio de GitHub
3. Framework Preset: **Create React App**
4. Click **Deploy**

---

## 📁 Estructura del Proyecto

```
tecno-innova-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── Sidebar.js
│   ├── hooks/
│   │   └── useAuth.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Dashboard.js
│   │   ├── Pedidos.js
│   │   ├── Tecnicos.js
│   │   ├── Inventario.js
│   │   ├── Facturacion.js
│   │   └── Postventa.js
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   └── data.js
│   ├── App.js
│   └── index.js
├── database/
│   └── schema.sql
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 📝 Notas para el Profesor

- El sistema utiliza datos de prueba (mock data) que simulan la base de datos.
- Para producción, conectar con Supabase siguiendo las instrucciones anteriores.
- El dashboard muestra estadísticas reales basadas en los datos del sistema.
- La autenticación incluye control de roles por tipo de usuario.

---

**Desarrollado para:** TecnoInnova S.A.  
**Asignatura:** Análisis de Sistemas II / Base de Datos I  
**Docente:** Ing. Simón Castillo
