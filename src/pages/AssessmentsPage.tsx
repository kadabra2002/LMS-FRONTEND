import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { assessmentsApi } from '../services/api/index';
import { FileText } from 'lucide-react';

const AssessmentsPage = () => {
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
            title: 'JavaScript Fundamentals Quiz',
            type: 'Multiple Choice',
            questions: 25,
            duration: 45,
            attempts: 152,
            averageScore: 87.3,
            status: 'Active'
          },
          {
            id: 2,
            title: 'React Components Assessment',
            type: 'Practical',
            questions: 10,
            duration: 120,
            attempts: 89,
            averageScore: 91.2,
            status: 'Active'
          },
          {
            id: 3,
            title: 'Database Design Final',
            type: 'Mixed',
            questions: 40,
            duration: 180,
            attempts: 67,
            averageScore: 78.5,
            status: 'Draft'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching assessments:', error);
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
          value === 'Multiple Choice' ? 'bg-blue-100 text-blue-800' :
          value === 'Practical' ? 'bg-purple-100 text-purple-800' :
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'questions', label: 'Questions', sortable: true },
    {
      key: 'duration',
      label: 'Duration',
      render: (value: number) => `${value} min`
    },
    { key: 'attempts', label: 'Attempts', sortable: true },
    {
      key: 'averageScore',
      label: 'Avg Score',
      sortable: true,
      render: (value: number) => `${value.toFixed(1)}%`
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
        { value: 'Multiple Choice', label: 'Multiple Choice' },
        { value: 'Practical', label: 'Practical' },
        { value: 'Mixed', label: 'Mixed' },
        { value: 'Essay', label: 'Essay' }
      ]
    },
    { name: 'questions', label: 'Number of Questions', type: 'number' as const, required: true },
    { name: 'duration', label: 'Duration (minutes)', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Active', label: 'Active' },
        { value: 'Draft', label: 'Draft' },
        { value: 'Archived', label: 'Archived' }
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
    if (window.confirm('Are you sure you want to delete this assessment?')) {
      try {
        console.log('Deleting assessment:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting assessment:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating assessment:', formData);
      } else {
        console.log('Creating assessment:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving assessment:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <FileText className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Assessments</h1>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Assessment Management"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Assessment' : 'Create Assessment'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default AssessmentsPage;