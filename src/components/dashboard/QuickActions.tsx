import React from 'react';
import { Plus, Upload, Download, Settings } from 'lucide-react';

interface QuickAction {
  label: string;
  icon: React.ComponentType<any>;
  onClick: () => void;
  color: string;
}

interface QuickActionsProps {
  actions?: QuickAction[];
}

const QuickActions: React.FC<QuickActionsProps> = ({ actions }) => {
  const defaultActions: QuickAction[] = [
    {
      label: 'Create Course',
      icon: Plus,
      onClick: () => console.log('Create course'),
      color: 'bg-blue-600 hover:bg-blue-700'
    },
    {
      label: 'Import Data',
      icon: Upload,
      onClick: () => console.log('Import data'),
      color: 'bg-green-600 hover:bg-green-700'
    },
    {
      label: 'Export Report',
      icon: Download,
      onClick: () => console.log('Export report'),
      color: 'bg-purple-600 hover:bg-purple-700'
    },
    {
      label: 'Settings',
      icon: Settings,
      onClick: () => console.log('Settings'),
      color: 'bg-gray-600 hover:bg-gray-700'
    }
  ];

  const actionList = actions || defaultActions;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actionList.map((action, index) => {
          const Icon = action.icon;
          return (
            <button
              key={index}
              onClick={action.onClick}
              className={`${action.color} text-white p-3 rounded-lg transition-colors duration-200 flex items-center space-x-2 text-sm font-medium`}
            >
              <Icon className="h-4 w-4" />
              <span>{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;