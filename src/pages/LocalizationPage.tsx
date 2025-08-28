import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { localizationApi } from '../services/api/index';
import { Languages } from 'lucide-react';

const LocalizationPage = () => {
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
            key: 'dashboard.title',
            english: 'Dashboard',
            spanish: 'Panel de Control',
            french: 'Tableau de Bord',
            german: 'Instrumententafel',
            status: 'Complete'
          },
          {
            id: 2,
            key: 'course.title',
            english: 'Course',
            spanish: 'Curso',
            french: 'Cours',
            german: 'Kurs',
            status: 'Complete'
          },
          {
            id: 3,
            key: 'assessment.submit',
            english: 'Submit Assessment',
            spanish: 'Enviar Evaluación',
            french: 'Soumettre l\'évaluation',
            german: '',
            status: 'Incomplete'
          },
          {
            id: 4,
            key: 'notification.reminder',
            english: 'Reminder',
            spanish: 'Recordatorio',
            french: 'Rappel',
            german: 'Erinnerung',
            status: 'Complete'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching localization data:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'key', label: 'Translation Key', sortable: true },
    { key: 'english', label: 'English', sortable: true },
    { key: 'spanish', label: 'Spanish' },
    { key: 'french', label: 'French' },
    { key: 'german', label: 'German' },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Complete' ? 'bg-green-100 text-green-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const formFields = [
    { name: 'key', label: 'Translation Key', type: 'text' as const, required: true },
    { name: 'english', label: 'English', type: 'text' as const, required: true },
    { name: 'spanish', label: 'Spanish', type: 'text' as const },
    { name: 'french', label: 'French', type: 'text' as const },
    { name: 'german', label: 'German', type: 'text' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Complete', label: 'Complete' },
        { value: 'Incomplete', label: 'Incomplete' },
        { value: 'Review', label: 'Review' }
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
    if (window.confirm('Are you sure you want to delete this translation?')) {
      try {
        console.log('Deleting translation:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting translation:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating translation:', formData);
      } else {
        console.log('Creating translation:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving translation:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Languages className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Localization</h1>
      </div>

      {/* Language Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { language: 'English', complete: 100, color: 'bg-green-500' },
          { language: 'Spanish', complete: 85, color: 'bg-blue-500' },
          { language: 'French', complete: 75, color: 'bg-yellow-500' },
          { language: 'German', complete: 60, color: 'bg-red-500' }
        ].map((lang) => (
          <div key={lang.language} className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{lang.language}</h3>
            <div className="flex items-center space-x-3">
              <div className="flex-1 bg-gray-200 rounded-full h-3">
                <div
                  className={`${lang.color} h-3 rounded-full transition-all duration-300`}
                  style={{ width: `${lang.complete}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-600">{lang.complete}%</span>
            </div>
          </div>
        ))}
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Translation Management"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Translation' : 'Create Translation'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default LocalizationPage;