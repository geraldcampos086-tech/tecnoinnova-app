import { useState } from 'react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock,
  Truck,
  User,
  MapPin,
  Phone,
  Mail,
  ChevronDown
} from 'lucide-react';
import { pedidos, clientes, productos } from '../utils/data';

export default function Pedidos() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedPedido, setSelectedPedido] = useState(null);

  const estados = ['Todos', 'Pendiente', 'Aprobado', 'En Proceso', 'Completado', 'Rechazado'];

  const filteredPedidos = pedidos.filter(pedido => {
    const cliente = clientes.find(c => c.id === pedido.clienteId);
    const matchesSearch = cliente?.nombre.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          pedido.tipo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = filterEstado === 'Todos' || pedido.estado === filterEstado;
    return matchesSearch && matchesEstado;
  });

  const getEstadoBadge = (estado) => {
    switch(estado) {
      case 'Completado': return 'badge-success';
      case 'Aprobado': return 'badge-info';
      case 'En Proceso': return 'badge-warning';
      case 'Rechazado': return 'badge-danger';
      default: return 'badge-warning';
    }
  };

  const getEstadoIcon = (estado) => {
    switch(estado) {
      case 'Completado': return <CheckCircle className="w-4 h-4" />;
      case 'Rechazado': return <XCircle className="w-4 h-4" />;
      case 'En Proceso': return <Truck className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const verDetalle = (pedido) => {
    setSelectedPedido(pedido);
    setShowModal(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestión de Pedidos</h1>
          <p className="text-gray-500">Administrar solicitudes de productos y servicios</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nuevo Pedido
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por cliente o tipo de servicio..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <div className="relative">
          <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <select
            value={filterEstado}
            onChange={(e) => setFilterEstado(e.target.value)}
            className="input-field pl-10 pr-8 appearance-none cursor-pointer"
          >
            {estados.map(e => <option key={e} value={e}>{e}</option>)}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {estados.filter(e => e !== 'Todos').map(estado => {
          const count = pedidos.filter(p => p.estado === estado).length;
          return (
            <div key={estado} className="card text-center">
              <p className="text-2xl font-bold text-gray-800">{count}</p>
              <p className="text-sm text-gray-500">{estado}</p>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Tipo de Servicio</th>
              <th>Zona</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredPedidos.map((pedido) => {
              const cliente = clientes.find(c => c.id === pedido.clienteId);
              return (
                <tr key={pedido.id}>
                  <td className="font-medium">#{pedido.id}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span>{cliente?.nombre}</span>
                    </div>
                  </td>
                  <td>{pedido.tipo}</td>
                  <td>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      {pedido.zona}
                    </div>
                  </td>
                  <td>{pedido.fecha}</td>
                  <td>
                    <span className={`badge ${getEstadoBadge(pedido.estado)} flex items-center gap-1 w-fit`}>
                      {getEstadoIcon(pedido.estado)}
                      {pedido.estado}
                    </span>
                  </td>
                  <td className="font-medium">${pedido.total.toLocaleString()}</td>
                  <td>
                    <button 
                      onClick={() => verDetalle(pedido)}
                      className="text-accent hover:text-secondary font-medium text-sm"
                    >
                      Ver detalle
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Modal de Detalle */}
      {showModal && selectedPedido && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">Detalle del Pedido #{selectedPedido.id}</h2>
                <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {(() => {
                const cliente = clientes.find(c => c.id === selectedPedido.clienteId);
                return (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Cliente</p>
                        <p className="font-medium flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {cliente?.nombre}
                        </p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-500 mb-1">Contacto</p>
                        <p className="font-medium flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          {cliente?.telefono}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center gap-2 mt-1">
                          <Mail className="w-4 h-4" />
                          {cliente?.email}
                        </p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-500 mb-2">Productos/Servicios</p>
                      <div className="space-y-2">
                        {selectedPedido.productos.map((prodId, idx) => {
                          const prod = productos.find(p => p.id === prodId);
                          return (
                            <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
                              <span>{prod?.nombre}</span>
                              <span className="font-medium">${prod?.precio.toLocaleString()}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-primary/5 rounded-lg">
                      <span className="font-bold">Total del Pedido</span>
                      <span className="text-xl font-bold text-primary">${selectedPedido.total.toLocaleString()}</span>
                    </div>
                  </>
                );
              })()}
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                Cerrar
              </button>
              {selectedPedido.estado === 'Pendiente' && (
                <>
                  <button className="btn-success">Aprobar</button>
                  <button className="btn-danger">Rechazar</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
