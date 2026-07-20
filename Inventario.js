import { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Truck,
  ArrowUp,
  ArrowDown,
  Box,
  ShoppingBag
} from 'lucide-react';
import { productos, solicitudesReposicion } from '../utils/data';

export default function Inventario() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('Todas');
  const [showReposicionModal, setShowReposicionModal] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const categorias = ['Todas', 'Cámaras', 'Sensores', 'Alarmas', 'Control'];

  const filteredProductos = productos.filter(prod => {
    const matchesSearch = prod.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          prod.proveedor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategoria = filterCategoria === 'Todas' || prod.categoria === filterCategoria;
    return matchesSearch && matchesCategoria;
  });

  const productosBajoStock = productos.filter(p => p.stock <= p.stockMinimo);

  const getStockColor = (stock, minimo) => {
    if (stock <= minimo) return 'text-red-600 bg-red-50';
    if (stock <= minimo * 1.5) return 'text-orange-600 bg-orange-50';
    return 'text-green-600 bg-green-50';
  };

  const getStockBarColor = (stock, minimo) => {
    if (stock <= minimo) return 'bg-red-500';
    if (stock <= minimo * 1.5) return 'bg-orange-500';
    return 'bg-green-500';
  };

  const getStockPorcentaje = (stock, minimo) => {
    const max = minimo * 3;
    return Math.min((stock / max) * 100, 100);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Control de Inventario</h1>
          <p className="text-gray-500">Gestión de productos y stock</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Nuevo Producto
        </button>
      </div>

      {/* Alertas de Stock Bajo */}
      {productosBajoStock.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-red-700">Alertas de Stock Bajo</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {productosBajoStock.map(prod => (
              <div key={prod.id} className="bg-white rounded-lg p-3 flex items-center justify-between">
                <div>
                  <p className="font-medium text-sm">{prod.nombre}</p>
                  <p className="text-xs text-gray-500">Stock: {prod.stock} / Mín: {prod.stockMinimo}</p>
                </div>
                <button 
                  className="btn-danger text-xs py-1 px-2"
                  onClick={() => {
                    setProductoSeleccionado(prod);
                    setShowReposicionModal(true);
                  }}
                >
                  <Truck className="w-3 h-3 inline mr-1" />
                  Reponer
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Box className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{productos.length}</p>
              <p className="text-sm text-gray-500">Productos</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{productos.filter(p => p.stock > p.stockMinimo * 1.5).length}</p>
              <p className="text-sm text-gray-500">Stock OK</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{productosBajoStock.length}</p>
              <p className="text-sm text-gray-500">Stock Bajo</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{solicitudesReposicion.length}</p>
              <p className="text-sm text-gray-500">Reposiciones</p>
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
            placeholder="Buscar producto o proveedor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10"
          />
        </div>
        <select
          value={filterCategoria}
          onChange={(e) => setFilterCategoria(e.target.value)}
          className="input-field w-full sm:w-48"
        >
          {categorias.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Tabla de Productos */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Mínimo</th>
              <th>Proveedor</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredProductos.map((prod) => (
              <tr key={prod.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-gray-400" />
                    <span className="font-medium">{prod.nombre}</span>
                  </div>
                </td>
                <td>{prod.categoria}</td>
                <td className="font-medium">${prod.precio.toLocaleString()}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <span className={`font-bold ${prod.stock <= prod.stockMinimo ? 'text-red-600' : 'text-gray-800'}`}>
                      {prod.stock}
                    </span>
                    <div className="w-16 h-2 bg-gray-200 rounded-full">
                      <div 
                        className={`h-2 rounded-full ${getStockBarColor(prod.stock, prod.stockMinimo)}`}
                        style={{ width: `${getStockPorcentaje(prod.stock, prod.stockMinimo)}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td>{prod.stockMinimo}</td>
                <td>{prod.proveedor}</td>
                <td>
                  <span className={`badge ${
                    prod.stock <= prod.stockMinimo ? 'badge-danger' :
                    prod.stock <= prod.stockMinimo * 1.5 ? 'badge-warning' :
                    'badge-success'
                  }`}>
                    {prod.stock <= prod.stockMinimo ? 'Crítico' :
                     prod.stock <= prod.stockMinimo * 1.5 ? 'Bajo' : 'OK'}
                  </span>
                </td>
                <td>
                  <div className="flex gap-2">
                    <button className="text-accent hover:text-secondary text-sm font-medium">
                      <ArrowUp className="w-4 h-4 inline" />
                    </button>
                    <button className="text-accent hover:text-secondary text-sm font-medium">
                      <ArrowDown className="w-4 h-4 inline" />
                    </button>
                    {prod.stock <= prod.stockMinimo && (
                      <button 
                        className="text-orange-600 hover:text-orange-700 text-sm font-medium"
                        onClick={() => {
                          setProductoSeleccionado(prod);
                          setShowReposicionModal(true);
                        }}
                      >
                        <Truck className="w-4 h-4 inline" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Solicitudes de Reposición */}
      <div className="card">
        <h3 className="font-bold text-lg mb-4">Solicitudes de Reposición</h3>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Fecha</th>
                <th>Proveedor</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {solicitudesReposicion.map((sol) => {
                const prod = productos.find(p => p.id === sol.productoId);
                return (
                  <tr key={sol.id}>
                    <td className="font-medium">#{sol.id}</td>
                    <td>{prod?.nombre}</td>
                    <td>{sol.cantidad} unidades</td>
                    <td>{sol.fecha}</td>
                    <td>{sol.proveedor}</td>
                    <td>
                      <span className={`badge ${sol.estado === 'Enviada' ? 'badge-info' : 'badge-warning'}`}>
                        {sol.estado}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Reposición */}
      {showReposicionModal && productoSeleccionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Solicitar Reposición</h2>
              <p className="text-gray-500 text-sm mt-1">{productoSeleccionado.nombre}</p>
            </div>
            <div className="p-6 space-y-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Stock actual: <span className="font-bold text-red-600">{productoSeleccionado.stock}</span></p>
                <p className="text-sm text-gray-600">Stock mínimo: <span className="font-bold">{productoSeleccionado.stockMinimo}</span></p>
                <p className="text-sm text-gray-600">Proveedor: <span className="font-bold">{productoSeleccionado.proveedor}</span></p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad a solicitar</label>
                <input type="number" className="input-field" defaultValue={productoSeleccionado.stockMinimo * 2} />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setShowReposicionModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                Cancelar
              </button>
              <button 
                className="btn-primary"
                onClick={() => setShowReposicionModal(false)}
              >
                <Truck className="w-4 h-4 inline mr-1" />
                Enviar Solicitud
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
