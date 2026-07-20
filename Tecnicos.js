import { useState } from 'react';
import { 
  Wrench, 
  MapPin, 
  Phone, 
  Mail, 
  Calendar, 
  CheckCircle, 
  XCircle, 
  Clock,
  User,
  Briefcase,
  TrendingUp
} from 'lucide-react';
import { tecnicos, pedidos, clientes } from '../utils/data';

export default function Tecnicos() {
  const [selectedTecnico, setSelectedTecnico] = useState(null);
  const [showAsignarModal, setShowAsignarModal] = useState(false);
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null);

  const pedidosSinAsignar = pedidos.filter(p => p.estado === 'Aprobado' && !p.tecnicoId);
  const pedidosAsignados = pedidos.filter(p => p.tecnicoId !== null);

  const getPedidosTecnico = (tecnicoId) => {
    return pedidos.filter(p => p.tecnicoId === tecnicoId);
  };

  const getCargaColor = (carga) => {
    if (carga <= 2) return 'text-green-600';
    if (carga <= 4) return 'text-orange-600';
    return 'text-red-600';
  };

  const getCargaBarra = (carga) => {
    const porcentaje = (carga / 5) * 100;
    if (carga <= 2) return 'bg-green-500';
    if (carga <= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Asignación de Técnicos</h1>
        <p className="text-gray-500">Gestionar técnicos y asignar órdenes de instalación</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tecnicos.length}</p>
              <p className="text-sm text-gray-500">Total Técnicos</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{tecnicos.filter(t => t.disponible).length}</p>
              <p className="text-sm text-gray-500">Disponibles</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{pedidosSinAsignar.length}</p>
              <p className="text-sm text-gray-500">Por Asignar</p>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-2xl font-bold">{pedidosAsignados.length}</p>
              <p className="text-sm text-gray-500">Asignados</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Técnicos */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-bold text-lg">Técnicos Disponibles</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tecnicos.map((tecnico) => {
              const pedidosTecnico = getPedidosTecnico(tecnico.id);
              return (
                <div 
                  key={tecnico.id} 
                  className={`card cursor-pointer transition-all hover:shadow-lg ${selectedTecnico?.id === tecnico.id ? 'ring-2 ring-accent' : ''}`}
                  onClick={() => setSelectedTecnico(tecnico)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-800">{tecnico.nombre}</p>
                        <p className="text-sm text-gray-500">{tecnico.especialidad}</p>
                      </div>
                    </div>
                    <span className={`badge ${tecnico.disponible ? 'badge-success' : 'badge-danger'}`}>
                      {tecnico.disponible ? 'Disponible' : 'Ocupado'}
                    </span>
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>Zona: {tecnico.zona}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Phone className="w-4 h-4" />
                      <span>{tecnico.telefono}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Mail className="w-4 h-4" />
                      <span>{tecnico.email}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-gray-500">Carga de trabajo</span>
                      <span className={`text-sm font-bold ${getCargaColor(tecnico.cargaTrabajo)}`}>
                        {tecnico.cargaTrabajo}/5
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all ${getCargaBarra(tecnico.cargaTrabajo)}`}
                        style={{ width: `${(tecnico.cargaTrabajo / 5) * 100}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-gray-500">
                      <Briefcase className="w-4 h-4 inline mr-1" />
                      {pedidosTecnico.length} pedidos asignados
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pedidos por Asignar */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg">Pedidos por Asignar</h3>
          <div className="space-y-3">
            {pedidosSinAsignar.length === 0 ? (
              <div className="card text-center py-8">
                <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-gray-500">Todos los pedidos están asignados</p>
              </div>
            ) : (
              pedidosSinAsignar.map((pedido) => {
                const cliente = clientes.find(c => c.id === pedido.clienteId);
                return (
                  <div key={pedido.id} className="card border-l-4 border-l-orange-500">
                    <div className="flex items-start justify-between mb-2">
                      <span className="font-bold text-sm">#{pedido.id} - {pedido.tipo}</span>
                      <span className="badge badge-warning text-xs">{pedido.estado}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      <User className="w-3 h-3 inline mr-1" />
                      {cliente?.nombre}
                    </p>
                    <p className="text-sm text-gray-600 mb-1">
                      <MapPin className="w-3 h-3 inline mr-1" />
                      {pedido.zona}
                    </p>
                    <p className="text-sm text-gray-600 mb-3">
                      <Calendar className="w-3 h-3 inline mr-1" />
                      {pedido.fecha}
                    </p>
                    <button 
                      className="w-full btn-primary text-sm py-2"
                      onClick={() => {
                        setPedidoSeleccionado(pedido);
                        setShowAsignarModal(true);
                      }}
                    >
                      Asignar Técnico
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Modal Asignar Técnico */}
      {showAsignarModal && pedidoSeleccionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">Asignar Técnico</h2>
              <p className="text-gray-500 text-sm mt-1">Pedido #{pedidoSeleccionado.id}</p>
            </div>
            <div className="p-6 space-y-3">
              <p className="text-sm text-gray-600 mb-2">Selecciona un técnico disponible:</p>
              {tecnicos.filter(t => t.disponible).map((tecnico) => (
                <div 
                  key={tecnico.id}
                  className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => setShowAsignarModal(false)}
                >
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{tecnico.nombre}</p>
                    <p className="text-sm text-gray-500">{tecnico.zona} - {tecnico.especialidad}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-bold ${getCargaColor(tecnico.cargaTrabajo)}`}>
                      {tecnico.cargaTrabajo}/5
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-6 border-t flex justify-end">
              <button 
                onClick={() => setShowAsignarModal(false)}
                className="px-4 py-2 border rounded-lg hover:bg-gray-50"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
