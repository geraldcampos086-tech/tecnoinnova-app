import { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { 
  ShoppingCart, 
  Wrench, 
  Package, 
  FileText, 
  Users, 
  TrendingUp,
  AlertTriangle,
  Star,
  Calendar,
  DollarSign
} from 'lucide-react';
import { 
  estadisticas, 
  pedidos, 
  productos, 
  tecnicos, 
  facturas, 
  clientes 
} from '../utils/data';

const COLORS = ['#1e3a5f', '#4299e1', '#48bb78', '#ed8936', '#f56565', '#9f7aea'];

export default function Dashboard() {
  const [periodo, setPeriodo] = useState('mes');

  const statsCards = [
    { 
      title: 'Total Pedidos', 
      value: estadisticas.totalPedidos, 
      icon: ShoppingCart, 
      color: 'bg-primary',
      trend: '+12%',
      trendUp: true
    },
    { 
      title: 'Pedidos Completados', 
      value: estadisticas.pedidosCompletados, 
      icon: TrendingUp, 
      color: 'bg-success',
      trend: '+8%',
      trendUp: true
    },
    { 
      title: 'Total Facturado', 
      value: `$${(estadisticas.totalFacturado / 1000000).toFixed(1)}M`, 
      icon: DollarSign, 
      color: 'bg-accent',
      trend: '+15%',
      trendUp: true
    },
    { 
      title: 'Clientes', 
      value: estadisticas.totalClientes, 
      icon: Users, 
      color: 'bg-purple-600',
      trend: '+5%',
      trendUp: true
    },
    { 
      title: 'Técnicos Disp.', 
      value: estadisticas.tecnicosDisponibles, 
      icon: Wrench, 
      color: 'bg-warning',
      trend: '-1',
      trendUp: false
    },
    { 
      title: 'Productos Bajo Stock', 
      value: estadisticas.productosBajoStock, 
      icon: AlertTriangle, 
      color: 'bg-danger',
      trend: 'Alerta',
      trendUp: false
    },
  ];

  const pedidosRecientes = pedidos.slice(-5).reverse();
  const facturasPendientes = facturas.filter(f => f.estado === 'Pendiente');

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500">Resumen general del sistema TecnoInnova</p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg p-1 border">
          {['semana', 'mes', 'año'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriodo(p)}
              className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
                periodo === p 
                  ? 'bg-primary text-white' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statsCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="card">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-500 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                  <div className="flex items-center gap-1 mt-2">
                    <span className={`text-xs font-medium ${stat.trendUp ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.trend}
                    </span>
                    <span className="text-gray-400 text-xs">vs período anterior</span>
                  </div>
                </div>
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Ventas por Mes</h3>
            <TrendingUp className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={estadisticas.ventasPorMes}>
              <defs>
                <linearGradient id="colorVentas" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value) => `$${(value/1000000).toFixed(1)}M`} />
              <Legend />
              <Area type="monotone" dataKey="monto" stroke="#1e3a5f" fillOpacity={1} fill="url(#colorVentas)" name="Ventas (COP)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Pedidos por Estado</h3>
            <Package className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={estadisticas.pedidosPorEstado}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ estado, cantidad }) => `${estado}: ${cantidad}`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="cantidad"
                nameKey="estado"
              >
                {estadisticas.pedidosPorEstado.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Pedidos por Zona Geográfica</h3>
            <Users className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={estadisticas.pedidosPorZona}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zona" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="cantidad" fill="#4299e1" name="Cantidad de Pedidos" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Nivel de Satisfacción del Cliente</h3>
            <Star className="w-5 h-5 text-gray-400" />
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={estadisticas.satisfaccionPorMes}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis domain={[0, 5]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="promedio" stroke="#48bb78" strokeWidth={3} name="Satisfacción (1-5)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Pedidos Recientes</h3>
            <Calendar className="w-5 h-5 text-gray-400" />
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Cliente</th>
                  <th>Tipo</th>
                  <th>Estado</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {pedidosRecientes.map((pedido) => {
                  const cliente = clientes.find(c => c.id === pedido.clienteId);
                  return (
                    <tr key={pedido.id}>
                      <td className="font-medium">#{pedido.id}</td>
                      <td>{cliente?.nombre}</td>
                      <td>{pedido.tipo}</td>
                      <td>
                        <span className={`badge ${
                          pedido.estado === 'Completado' ? 'badge-success' :
                          pedido.estado === 'Aprobado' ? 'badge-info' :
                          pedido.estado === 'En Proceso' ? 'badge-warning' :
                          pedido.estado === 'Rechazado' ? 'badge-danger' :
                          'badge-warning'
                        }`}>
                          {pedido.estado}
                        </span>
                      </td>
                      <td className="font-medium">${pedido.total.toLocaleString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-800">Facturas Pendientes</h3>
            <FileText className="w-5 h-5 text-gray-400" />
          </div>
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Número</th>
                  <th>Cliente</th>
                  <th>Monto</th>
                  <th>Método</th>
                </tr>
              </thead>
              <tbody>
                {facturasPendientes.map((factura) => (
                  <tr key={factura.id}>
                    <td className="font-medium">{factura.numero}</td>
                    <td>{factura.cliente}</td>
                    <td className="font-medium">${factura.monto.toLocaleString()}</td>
                    <td>
                      <span className="badge badge-warning">{factura.metodoPago}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
