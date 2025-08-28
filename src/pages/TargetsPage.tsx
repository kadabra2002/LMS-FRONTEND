import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { targetsApi } from '../services/api/index';
import { Target } from 'lucide-react';

const TargetsPage = () => {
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
            title: 'Complete React Course',
            description: 'Finish all modules of the React development course',
            targetDate: '2024-02-15',
            priority: 'High',
            progress: 75,
            status: 'In Progress',
            reminderDate: '2024-02-10'
          },
          {
            id: 2,
            title: 'Submit Final Project',
            description: 'Submit the capstone project for web development',
            targetDate: '2024-02-28',
            priority: 'High',
            progress: 45,
            status: 'In Progress',
            reminderDate: '2024-02-20'
          },
          {
            id: 3,
            title: 'Study for Database Exam',
            description: 'Prepare for the database management systems exam',
            targetDate: '2024-03-05',
            priority: 'Medium',
            progress: 30,
            status: 'Not Started',
            reminderDate: '2024-02-25'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching targets:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'title', label: 'Title', sortable: true },
    { key: 'description', label: 'Description' },
    { key: 'targetDate', label: 'Target Date', sortable: true },
    {
      key: 'priority',
      label: 'Priority',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'High' ? 'bg-red-100 text-red-800' :
          value === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'progress',
      label: 'Progress',
      sortable: true,
      render: (value: number) => (
        <div className="flex items-center space-x-2">
          <div className="w-16 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium">{value}%</span>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Completed' ? 'bg-green-100 text-green-800' :
          value === 'In Progress' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'reminderDate', label: 'Reminder Date', sortable: true }
  ];

  const formFields = [
    { name: 'title', label: 'Title', type: 'text' as const, required: true },
    { name: 'description', label: 'Description', type: 'textarea' as const, required: true },
    { name: 'targetDate', label: 'Target Date', type: 'date' as const, required: true },
    {
      name: 'priority',
      label: 'Priority',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'High', label: 'High' },
        { value: 'Medium', label: 'Medium' },
        { value: 'Low', label: 'Low' }
      ]
    },
    { name: 'progress', label: 'Progress (%)', type: 'number' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Not Started', label: 'Not Started' },
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' }
      ]
    },
    { name: 'reminderDate', label: 'Reminder Date', type: 'date' as const }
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
    if (window.confirm('Are you sure you want to delete this target?')) {
      try {
        console.log('Deleting target:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting target:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating target:', formData);
      } else {
        console.log('Creating target:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving target:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Target className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Targets & Reminders</h1>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Learning Targets Management"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Target' : 'Create Target'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default TargetsPage;