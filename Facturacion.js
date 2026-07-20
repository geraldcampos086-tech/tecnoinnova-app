import { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Search, 
  Mail, 
  Download, 
  CheckCircle, 
  Clock,
  DollarSign,
  Calendar,
  User,
  Send,
  Archive
} from 'lucide-react';
import { facturas, pedidos, clientes } from '../utils/data';

export default function Facturacion() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('Todos');
  const [showFacturaModal, setShowFacturaModal] = useState(false);
  const [facturaSeleccionada, setFacturaSeleccionada] = useState(null);

  const estados = ['Todos', 'Pagada', 'Pendiente'];

  const filteredFacturas = facturas.filter(fact => {
    const matchesSearch = fact.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          fact.cliente.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = filterEstado === 'Todos' || fact.estado === filterEstado;
    return matchesSearch && matchesEstado;
  });

  const totalFacturado = facturas.reduce((sum, f) => sum + f.monto, 0);
  const totalPendiente = facturas.filter(f => f.estado === 'Pendiente').reduce((sum, f) => sum + f.monto, 0);
  const totalPagado = facturas.filter(f => f.estado === 'Pagada').reduce((sum, f) => sum + f.monto, 0);

  const verFactura = (factura) => {
    setFacturaSeleccionada(factura);
    setShowFacturaModal(true);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Facturación</h1>
          <p className="text-gray-500">Gestión de facturas y cobros</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nueva Factura
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{facturas.length}</p>
              <p className="text-sm text-gray-500">Total Facturas</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">${(totalPagado / 1000000).toFixed(1)}M</p>
              <p className="text-sm text-gray-500">Pagado</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">${(totalPendiente / 1000000).toFixed(1)}M</p>
              <p className="text-sm text-gray-500">Pendiente</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por número o cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={filterEstado}
          onChange={(e) => setFilterEstado(e.target.value)}
          className="input-field w-full sm:w-48"
        >
          {estados.map(e => <option key={e} value={e}>{e}</option>)}
        </select>
      </div>

      {/* Tabla de Facturas */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Número</th>
              <th>Cliente</th>
              <th>Fecha</th>
              <th>Monto</th>
              <th>Método de Pago</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredFacturas.map((factura) => (
              <tr key={factura.id}>
                <td className="font-medium">{factura.numero}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-gray-400" />
                    {factura.cliente}
                  </div>
                </td>
                <td>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    {factura.fecha}
                  </div>
                </td>
                <td className="font-bold">${factura.monto.toLocaleString()}</td>
                <td>{factura.metodoPago}</td>
                <td>
                  <span className={`badge ${factura.estado === 'Pagada' ? 'badge-success' : 'badge-warning'}`}>
                    {factura.estado === 'Pagada' ? <CheckCircle className="w-3 h-3 inline mr-1" /> : <Clock className="w-3 h-3 inline mr-1" />}
                    {factura.estado}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button 
                      className="text-accent hover:text-secondary text-sm font-medium"
                      onClick={() => verFactura(factura)}
                    >
                      Ver
                    </button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      <Mail className="w-4 h-4" />
                    </button>
                    <button className="text-gray-600 hover:text-gray-800 text-sm font-medium">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal de Factura */}
      {showFacturaModal && facturaSeleccionada && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Factura {facturaSeleccionada.numero}</h2>
                <p className="text-gray-500 text-sm">{facturaSeleccionada.fecha}</p>
              </div>
              <span className={`badge ${facturaSeleccionada.estado === 'Pagada' ? 'badge-success' : 'badge-warning'} text-base`}>
                {facturaSeleccionada.estado}
              </span>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Cliente</p>
                  <p className="font-bold flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {facturaSeleccionada.cliente}
                  </p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-500 mb-1">Método de Pago</p>
                  <p className="font-bold">{facturaSeleccionada.metodoPago}</p>
                </div>
              </div>

              <div className="border rounded-lg">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-3">Concepto</th>
                      <th className="text-right p-3">Monto</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="p-3">Servicios de instalación y productos</td>
                      <td className="p-3 text-right font-medium">${facturaSeleccionada.monto.toLocaleString()}</td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="p-3 font-bold">Total</td>
                      <td className="p-3 text-right font-bold text-lg">${facturaSeleccionada.monto.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setShowFacturaModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                Cerrar
              </button>
              <button className="btn-primary flex items-center gap-2">
                <Send className="w-4 h-4" />
                Enviar por Email
              </button>
              <button className="btn-success flex items-center gap-2">
                <Archive className="w-4 h-4" />
                Archivar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
