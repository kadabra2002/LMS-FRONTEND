import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { activitiesApi } from '../services/api/index';
import { Activity } from 'lucide-react';

const ActivitiesPage = () => {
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
            title: 'JavaScript Coding Challenge',
            type: 'Assignment',
            course: 'Web Development',
            dueDate: '2024-01-25',
            submissions: 23,
            maxPoints: 100,
            avgScore: 87.5,
            status: 'Active'
          },
          {
            id: 2,
            title: 'Group Project Discussion',
            type: 'Discussion',
            course: 'React Advanced',
            dueDate: '2024-01-30',
            submissions: 15,
            maxPoints: 50,
            avgScore: 92.3,
            status: 'Active'
          },
          {
            id: 3,
            title: 'Database Design Workshop',
            type: 'Workshop',
            course: 'Database Management',
            dueDate: '2024-02-05',
            submissions: 0,
            maxPoints: 75,
            avgScore: 0,
            status: 'Draft'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching activities:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'title', label: 'Title', sortable: true },
    {
      key: 'type',
      label: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Assignment' ? 'bg-blue-100 text-blue-800' :
          value === 'Discussion' ? 'bg-purple-100 text-purple-800' :
          value === 'Workshop' ? 'bg-green-100 text-green-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'course', label: 'Course', sortable: true },
    { key: 'dueDate', label: 'Due Date', sortable: true },
    { key: 'submissions', label: 'Submissions', sortable: true },
    { key: 'maxPoints', label: 'Max Points', sortable: true },
    {
      key: 'avgScore',
      label: 'Avg Score',
      sortable: true,
      render: (value: number) => value > 0 ? `${value.toFixed(1)}%` : 'N/A'
    },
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
    }
  ];

  const formFields = [
    { name: 'title', label: 'Title', type: 'text' as const, required: true },
    {
      name: 'type',
      label: 'Type',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Assignment', label: 'Assignment' },
        { value: 'Discussion', label: 'Discussion' },
        { value: 'Workshop', label: 'Workshop' },
        { value: 'Quiz', label: 'Quiz' },
        { value: 'Project', label: 'Project' }
      ]
    },
    { name: 'course', label: 'Course', type: 'text' as const, required: true },
    { name: 'dueDate', label: 'Due Date', type: 'date' as const, required: true },
    { name: 'maxPoints', label: 'Maximum Points', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Draft', label: 'Draft' },
        { value: 'Closed', label: 'Closed' }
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
    if (window.confirm('Are you sure you want to delete this activity?')) {
      try {
        console.log('Deleting activity:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting activity:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating activity:', formData);
      } else {
        console.log('Creating activity:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving activity:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Activity className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Activity Management</h1>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Learning Activities"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Activity' : 'Create Activity'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default ActivitiesPage;