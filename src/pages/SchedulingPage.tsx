import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import { schedulesApi } from '../services/api/index';
import { Calendar } from 'lucide-react';

const SchedulingPage = () => {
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
            courseName: 'Web Development Fundamentals',
            instructor: 'John Smith',
            startTime: '09:00',
            endTime: '11:00',
            date: '2024-01-20',
            location: 'Room A101',
            capacity: 30,
            enrolled: 25,
            status: 'Scheduled'
          },
          {
            id: 2,
            courseName: 'React Advanced Concepts',
            instructor: 'Sarah Johnson',
            startTime: '14:00',
            endTime: '16:30',
            date: '2024-01-22',
            location: 'Lab B205',
            capacity: 20,
            enrolled: 18,
            status: 'Scheduled'
          },
          {
            id: 3,
            courseName: 'Database Management',
            instructor: 'Mike Brown',
            startTime: '10:30',
            endTime: '12:00',
            date: '2024-01-25',
            location: 'Room C301',
            capacity: 35,
            enrolled: 35,
            status: 'Full'
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching schedules:', error);
      setLoading(false);
    }
  };

  const columns = [
    { key: 'courseName', label: 'Course', sortable: true },
    { key: 'instructor', label: 'Instructor', sortable: true },
    { key: 'date', label: 'Date', sortable: true },
    {
      key: 'startTime',
      label: 'Time',
      render: (value: string, item: any) => `${value} - ${item.endTime}`
    },
    { key: 'location', label: 'Location', sortable: true },
    {
      key: 'enrolled',
      label: 'Enrollment',
      render: (value: number, item: any) => (
        <div className="flex items-center space-x-2">
          <span>{value}/{item.capacity}</span>
          <div className="w-16 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(value / item.capacity) * 100}%` }}
            ></div>
          </div>
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Scheduled' ? 'bg-green-100 text-green-800' :
          value === 'Full' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const formFields = [
    { name: 'courseName', label: 'Course Name', type: 'text' as const, required: true },
    { name: 'instructor', label: 'Instructor', type: 'text' as const, required: true },
    { name: 'date', label: 'Date', type: 'date' as const, required: true },
    { name: 'startTime', label: 'Start Time', type: 'text' as const, required: true, placeholder: 'HH:MM' },
    { name: 'endTime', label: 'End Time', type: 'text' as const, required: true, placeholder: 'HH:MM' },
    { name: 'location', label: 'Location', type: 'text' as const, required: true },
    { name: 'capacity', label: 'Capacity', type: 'number' as const, required: true },
    { name: 'enrolled', label: 'Enrolled Students', type: 'number' as const },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'Scheduled', label: 'Scheduled' },
        { value: 'Full', label: 'Full' },
        { value: 'Cancelled', label: 'Cancelled' }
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
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      try {
        console.log('Deleting schedule:', item);
        fetchData();
      } catch (error) {
        console.error('Error deleting schedule:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        console.log('Updating schedule:', formData);
      } else {
        console.log('Creating schedule:', formData);
      }
      setModalOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error saving schedule:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2">
        <Calendar className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Course Scheduling</h1>
      </div>

      <DataTable
        data={data}
        columns={columns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Course Schedule Management"
      />

      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Schedule' : 'Create Schedule'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default SchedulingPage;