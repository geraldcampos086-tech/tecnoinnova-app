import { useAuth } from '../hooks/useAuth';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  Wrench, 
  Package, 
  FileText, 
  HeadphonesIcon, 
  LogOut,
  Shield,
  ChevronRight
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'vendedor', 'tecnico', 'logistica', 'facturacion'] },
  { id: 'pedidos', label: 'Gestión de Pedidos', icon: ShoppingCart, roles: ['admin', 'vendedor'] },
  { id: 'tecnicos', label: 'Asignación de Técnicos', icon: Wrench, roles: ['admin', 'tecnico'] },
  { id: 'inventario', label: 'Control de Inventario', icon: Package, roles: ['admin', 'logistica'] },
  { id: 'facturacion', label: 'Facturación', icon: FileText, roles: ['admin', 'facturacion'] },
  { id: 'postventa', label: 'Seguimiento Postventa', icon: HeadphonesIcon, roles: ['admin', 'vendedor'] },
];

export default function Sidebar({ activePage, onPageChange }) {
  const { user, logout, hasRole } = useAuth();

  const filteredMenu = menuItems.filter(item => hasRole(item.roles));

  return (
    <aside className="w-64 bg-primary min-h-screen flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">TecnoInnova</h2>
            <p className="text-white/60 text-xs">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      <div className="p-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-white font-bold">
            {user?.nombre?.charAt(0) || 'U'}
          </div>
          <div>
            <p className="text-white text-sm font-medium">{user?.nombre}</p>
            <p className="text-white/60 text-xs capitalize">{user?.rol}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`sidebar-item w-full ${isActive ? 'active' : ''}`}
            >
              <Icon className="w-5 h-5" />
              <span className="flex-1 text-left">{item.label}</span>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={logout}
          className="sidebar-item w-full text-red-300 hover:text-red-200 hover:bg-red-500/10"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </aside>
  );
}
