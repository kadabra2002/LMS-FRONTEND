import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { automationApi } from '../services/api/index';
import { Bot, Play } from 'lucide-react';

const AutomationPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setTimeout(() => {
        setData([
          {
            id: 1,
            name: 'Weekly Progress Reports',
            trigger: 'Schedule',
            frequency: 'Weekly',
            action: 'Send Email Report',
            status: 'Active',
            lastRun: '2024-01-15T10:00:00Z',
            nextRun: '2024-01-22T10:00:00Z'
          },
          {
            id: 2,
            name: 'Assignment Due Reminders',
            trigger: 'Date-based',
            frequency: 'Daily',
            action: 'Send Notifications',
            status: 'Active',
            lastRun: '2024-01-16T08:00:00Z',
            nextRun: '2024-01-17T08:00:00Z'
          },
          {
            id: 3,
            name: 'Course Completion Certificates',
            trigger: 'Event',
            frequency: 'On Completion',
            action: 'Generate Certificate',
            status: 'Active',
            lastRun: '2024-01-14T15:30:00Z',
            nextRun: 'On Event'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching automation rules:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    {
      key: 'trigger',
      label: 'Trigger',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Schedule' ? 'bg-blue-100 text-blue-800' :
          value === 'Date-based' ? 'bg-green-100 text-green-800' :
          'bg-purple-100 text-purple-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'frequency', label: 'Frequency', sortable: true },
    { key: 'action', label: 'Action' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Active' ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'lastRun',
      label: 'Last Run',
      render: (value: string) => value ? new Date(value).toLocaleDateString() : 'Never'
    },
    {
      key: 'nextRun',
      label: 'Next Run',
      render: (value: string) => 
        value === 'On Event' ? value : value ? new Date(value).toLocaleDateString() : 'N/A'
    }
  ];

  const formFields = [
    { name: 'name', label: 'Name', type: 'text' as const, required: true },
    {
      name: 'trigger',
      label: 'Trigger Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Schedule', label: 'Schedule' },
        { value: 'Date-based', label: 'Date-based' },
        { value: 'Event', label: 'Event' }
      ]
    },
    {
      name: 'frequency',
      label: 'Frequency',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Daily', label: 'Daily' },
        { value: 'Weekly', label: 'Weekly' },
        { value: 'Monthly', label: 'Monthly' },
        { value: 'On Completion', label: 'On Completion' }
      ]
    },
    {
      name: 'action',
      label: 'Action',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Send Email Report', label: 'Send Email Report' },
        { value: 'Send Notifications', label: 'Send Notifications' },
        { value: 'Generate Certificate', label: 'Generate Certificate' },
        { value: 'Update Records', label: 'Update Records' }
      ]
    },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Inactive', label: 'Inactive' }
      ]
    }
  ];

  const handleCreate = () => {
    setEditingItem(null);
    setModalOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setModalOpen(true);
  };

  const handleDelete = async (item: any) => {
    if (window.confirm('Are you sure you want to delete this automation rule?')) {
      try {
        console.log('Deleting automation rule:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting automation rule:', error);
      }
    }
  };

  const handleExecute = async (item: any) => {
    try {
      console.log('Executing automation rule:', item);
      // Show success message
      alert('Automation rule executed successfully!');
    } catch (error) {
      console.error('Error executing automation rule:', error);
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating automation rule:', formData);
      } else {
        console.log('Creating automation rule:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving automation rule:', error);
    }
  };

  // Enhanced DataTable with execute action
  const enhancedColumns = [
    ...columns,
    {
      key: 'actions',
      label: 'Execute',
      render: (value: any, item: any) => (
        <button
          onClick={() => handleExecute(item)}
          className="text-green-600 hover:text-green-900 p-1 rounded hover:bg-green-50 transition-colors duration-200 flex items-center space-x-1"
        >
          <Play className="h-4 w-4" />
          <span className="text-sm">Run</span>
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Bot className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Automation</h1>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <h2 className="text-xl font-semibold text-gray-900">Automation Rules</h2>
            <button
              onClick={handleCreate}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
            >
              <Bot className="h-5 w-5" />
              <span>Create Rule</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {enhancedColumns.map((column) => (
                  <th
                    key={column.key}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {column.label}
                  </th>
                ))}
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((item: any) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  {enhancedColumns.map((column) => (
                    <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {column.render ? column.render(item[column.key], item) : item[column.key]}
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded hover:bg-blue-50 transition-colors duration-200"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        className="text-red-600 hover:text-red-900 p-1 rounded hover:bg-red-50 transition-colors duration-200"
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Automation Rule' : 'Create Automation Rule'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default AutomationPage;