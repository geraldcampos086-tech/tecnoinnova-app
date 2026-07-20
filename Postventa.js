import { useState } from 'react';
import { 
  HeadphonesIcon, 
  Bell, 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  ThumbsDown, 
  AlertCircle,
  CheckCircle,
  Clock,
  Calendar,
  User,
  Phone,
  Send,
  Filter
} from 'lucide-react';
import { seguimientos, pedidos, clientes } from '../utils/data';

export default function Postventa() {
  const [filterTipo, setFilterTipo] = useState('Todos');
  const [showSeguimientoModal, setShowSeguimientoModal] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);
  const [satisfaccion, setSatisfaccion] = useState(0);
  const [comentario, setComentario] = useState('');
  const [tipoSeguimiento, setTipoSeguimiento] = useState('Satisfacción');

  const tipos = ['Todos', 'Satisfacción', 'Sugerencia', 'Reclamo', 'Pendiente'];

  const pedidosCompletados = pedidos.filter(p => p.estado === 'Completado');
  const seguimientosPendientes = seguimientos.filter(s => s.tipo === 'Pendiente');
  const seguimientosRealizados = seguimientos.filter(s => s.tipo !== 'Pendiente');

  const filteredSeguimientos = [...seguimientosRealizados].filter(s => {
    const matchesTipo = filterTipo === 'Todos' || s.tipo === filterTipo;
    return matchesTipo;
  });

  const getSatisfaccionColor = (nivel) => {
    if (nivel >= 4) return 'text-green-600';
    if (nivel >= 3) return 'text-orange-600';
    return 'text-red-600';
  };

  const getSatisfaccionBg = (nivel) => {
    if (nivel >= 4) return 'bg-green-50';
    if (nivel >= 3) return 'bg-orange-50';
    return 'bg-red-50';
  };

  const abrirSeguimiento = (pedido) => {
    setPedidoSeleccionado(pedido);
    setSatisfaccion(0);
    setComentario('');
    setTipoSeguimiento('Satisfacción');
    setShowSeguimientoModal(true);
  };

  const renderStars = (count, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onClick={() => interactive && setSatisfaccion(star)}
            className={`${interactive ? 'cursor-pointer hover:scale-110' : 'cursor-default'} transition-transform`}
            disabled={!interactive}
          >
            <Star 
              className={`w-6 h-6 ${
                star <= count 
                  ? 'text-yellow-400 fill-yellow-400' 
                  : 'text-gray-300'
              }`} 
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Seguimiento Postventa</h1>
        <p className="text-gray-500">Atención al cliente y registro de satisfacción</p>
      </div>

      {/* Alertas de Seguimiento Pendiente */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-3">
          <Bell className="w-5 h-5 text-blue-600" />
          <h3 className="font-bold text-blue-700">Alertas Automáticas de Seguimiento</h3>
        </div>
        <p className="text-sm text-blue-600 mb-3">
          Los pedidos completados requieren seguimiento una semana después de la instalación.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {pedidosCompletados.map((pedido) => {
            const cliente = clientes.find(c => c.id === pedido.clienteId);
            const seguimiento = seguimientos.find(s => s.pedidoId === pedido.id);
            const pendiente = !seguimiento || seguimiento.tipo === 'Pendiente';

            return (
              <div key={pedido.id} className={`rounded-lg p-3 ${pendiente ? 'bg-white border-l-4 border-l-orange-500' : 'bg-green-50 border-l-4 border-l-green-500'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Pedido #{pedido.id} - {cliente?.nombre}</p>
                    <p className="text-xs text-gray-500">Instalado: {pedido.fechaInstalacion}</p>
                  </div>
                  {pendiente ? (
                    <button 
                      className="btn-warning text-xs py-1 px-2"
                      onClick={() => abrirSeguimiento(pedido)}
                    >
                      <HeadphonesIcon className="w-3 h-3 inline mr-1" />
                      Contactar
                    </button>
                  ) : (
                    <span className="badge badge-success text-xs">
                      <CheckCircle className="w-3 h-3 inline mr-1" />
                      Completado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <HeadphonesIcon className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{seguimientos.length}</p>
              <p className="text-sm text-gray-500">Total Seguimientos</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{seguimientosPendientes.length}</p>
              <p className="text-sm text-gray-500">Pendientes</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <ThumbsUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{seguimientosRealizados.filter(s => s.satisfaccion >= 4).length}</p>
              <p className="text-sm text-gray-500">Satisfechos</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">4.5</p>
              <p className="text-sm text-gray-500">Promedio</p>
            </div>
          </div>
        </div>
      </div>

      {/* Seguimientos Realizados */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">Historial de Seguimientos</h3>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={filterTipo}
              onChange={(e) => setFilterTipo(e.target.value)}
              className="input-field text-sm py-1 w-40"
            >
              {tipos.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
        </div>
        <div className="space-y-3">
          {filteredSeguimientos.map((seg) => {
            const pedido = pedidos.find(p => p.id === seg.pedidoId);
            const cliente = clientes.find(c => c.id === pedido?.clienteId);
            return (
              <div key={seg.id} className={`p-4 rounded-lg ${getSatisfaccionBg(seg.satisfaccion || 3)}`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold">Pedido #{seg.pedidoId}</span>
                      <span className="text-gray-500">-</span>
                      <span>{cliente?.nombre}</span>
                      <span className={`badge ${
                        seg.tipo === 'Satisfacción' ? 'badge-success' :
                        seg.tipo === 'Sugerencia' ? 'badge-info' :
                        seg.tipo === 'Reclamo' ? 'badge-danger' :
                        'badge-warning'
                      } text-xs`}>
                        {seg.tipo}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{seg.comentario}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {seg.fecha}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {seg.atendidoPor}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    {seg.satisfaccion && (
                      <div className={`text-2xl font-bold ${getSatisfaccionColor(seg.satisfaccion)}`}>
                        {seg.satisfaccion}/5
                      </div>
                    )}
                    {seg.satisfaccion && renderStars(seg.satisfaccion)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal de Seguimiento */}
      {showSeguimientoModal && pedidoSeleccionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Seguimiento Postventa</h2>
              <p className="text-gray-500 text-sm mt-1">
                Pedido #{pedidoSeleccionado.id} - {clientes.find(c => c.id === pedidoSeleccionado.clienteId)?.nombre}
              </p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nivel de Satisfacción</label>
                {renderStars(satisfaccion, true)}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tipo de Contacto</label>
                <div className="flex gap-2">
                  {['Satisfacción', 'Sugerencia', 'Reclamo'].map((tipo) => (
                    <button
                      key={tipo}
                      onClick={() => setTipoSeguimiento(tipo)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                        tipoSeguimiento === tipo
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {tipo === 'Satisfacción' && <ThumbsUp className="w-4 h-4 inline mr-1" />}
                      {tipo === 'Sugerencia' && <MessageSquare className="w-4 h-4 inline mr-1" />}
                      {tipo === 'Reclamo' && <AlertCircle className="w-4 h-4 inline mr-1" />}
                      {tipo}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Comentarios</label>
                <textarea
                  value={comentario}
                  onChange={(e) => setComentario(e.target.value)}
                  className="input-field h-24 resize-none"
                  placeholder="Escribe los comentarios del cliente..."
                />
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setShowSeguimientoModal(false)} className="px-4 py-2 border rounded-lg hover:bg-gray-50">
                Cancelar
              </button>
              <button 
                className="btn-primary flex items-center gap-2"
                onClick={() => setShowSeguimientoModal(false)}
              >
                <Send className="w-4 h-4" />
                Guardar Seguimiento
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
