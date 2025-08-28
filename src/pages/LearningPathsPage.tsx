import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { learningPathsApi } from '../services/api/index';
import { BookOpen } from 'lucide-react';

const LearningPathsPage = () => {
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
            title: 'Web Development Fundamentals',
            description: 'Complete course covering HTML, CSS, and JavaScript basics',
            duration: '12 weeks',
            difficulty: 'Beginner',
            enrolledStudents: 245,
            status: 'Active'
          },
          {
            id: 2,
            title: 'Advanced React Development',
            description: 'Deep dive into React hooks, context, and performance optimization',
            duration: '8 weeks',
            difficulty: 'Advanced',
            enrolledStudents: 127,
            status: 'Active'
          },
          {
            id: 3,
            title: 'Data Science Essentials',
            description: 'Introduction to Python, statistics, and machine learning',
            duration: '16 weeks',
            difficulty: 'Intermediate',
            enrolledStudents: 189,
            status: 'Draft'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching learning paths:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'title', label: 'Title', sortable: true },
    { key: 'description', label: 'Description' },
    { key: 'duration', label: 'Duration', sortable: true },
    {
      key: 'difficulty',
      label: 'Difficulty',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Beginner' ? 'bg-green-100 text-green-800' :
          value === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    { key: 'enrolledStudents', label: 'Enrolled', sortable: true },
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
    { name: 'description', label: 'Description', type: 'textarea' as const, required: true },
    { name: 'duration', label: 'Duration', type: 'text' as const, required: true },
    {
      name: 'difficulty',
      label: 'Difficulty',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Beginner', label: 'Beginner' },
        { value: 'Intermediate', label: 'Intermediate' },
        { value: 'Advanced', label: 'Advanced' }
      ]
    },
    { name: 'enrolledStudents', label: 'Enrolled Students', type: 'number' as const },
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
    if (window.confirm('Are you sure you want to delete this learning path?')) {
      try {
        console.log('Deleting learning path:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting learning path:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating learning path:', formData);
      } else {
        console.log('Creating learning path:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving learning path:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <BookOpen className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Learning Paths</h1>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Learning Paths Management"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Learning Path' : 'Create Learning Path'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default LearningPathsPage;