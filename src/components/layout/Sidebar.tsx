import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BookOpen, 
  FileText, 
  Target, 
  Calendar, 
  Activity, 
  Bot, 
  Languages, 
  BarChart3,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-600' },
    { path: '/progress', label: 'Progress', icon: TrendingUp, color: 'text-emerald-600' },
    { path: '/learning-paths', label: 'Learning Paths', icon: BookOpen, color: 'text-purple-600' },
    { path: '/assessments', label: 'Assessments', icon: FileText, color: 'text-amber-600' },
    { path: '/targets', label: 'Targets', icon: Target, color: 'text-red-600' },
    { path: '/scheduling', label: 'Scheduling', icon: Calendar, color: 'text-indigo-600' },
    { path: '/activities', label: 'Activities', icon: Activity, color: 'text-green-600' },
    { path: '/automation', label: 'Automation', icon: Bot, color: 'text-cyan-600' },
    { path: '/localization', label: 'Localization', icon: Languages, color: 'text-pink-600' },
    { path: '/analytics', label: 'Analytics', icon: BarChart3, color: 'text-orange-600' }
  ];

  return (
    <div className={`bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ${
      isCollapsed ? 'w-16' : 'w-64'
    } flex flex-col h-screen fixed left-0 top-0 z-30`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">EduPlatform</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors duration-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5 text-gray-600" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-600" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4">
        <div className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : item.color} transition-colors duration-200`} />
                {!isCollapsed && (
                  <span className="font-medium text-sm">{item.label}</span>
                )}
                {isCollapsed && (
                  <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                    {item.label}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        {!isCollapsed ? (
          <div className="text-xs text-gray-500 text-center">
            <p>© 2024 EduPlatform</p>
            <p>Version 1.0.0</p>
          </div>
        ) : (
          <div className="w-8 h-8 bg-gray-100 rounded-full mx-auto"></div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;