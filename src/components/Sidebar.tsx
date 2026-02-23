import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Briefcase, 
  ShoppingCart, 
  FileText, 
  Wallet, 
  BarChart3,
  Settings,
  HelpCircle
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/holdings', icon: Briefcase, label: 'Holdings' },
  { to: '/positions', icon: BarChart3, label: 'Positions' },
  { to: '/orders', icon: ShoppingCart, label: 'Orders' },
  { to: '/funds', icon: Wallet, label: 'Funds' },
  { to: '/reports', icon: FileText, label: 'Reports' },
];

export const Sidebar: React.FC = () => {
  return (
    <aside className="w-16 md:w-56 bg-[#fafafa] border-r border-gray-200 flex flex-col h-screen fixed left-0 top-14">
      <nav className="flex-1 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md transition-colors ${
                    isActive
                      ? 'bg-[#e8f4fd] text-[#387ed1] font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="hidden md:block">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="border-t border-gray-200 py-4">
        <ul className="space-y-1">
          <li>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <Settings size={20} />
              <span className="hidden md:block">Settings</span>
            </a>
          </li>
          <li>
            <a
              href="#"
              className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <HelpCircle size={20} />
              <span className="hidden md:block">Help</span>
            </a>
          </li>
        </ul>
      </div>
    </aside>
  );
};
