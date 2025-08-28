import React, { useState, useEffect } from 'react';
import DataTable from '../components/common/DataTable';
import FormModal from '../components/common/FormModal';
import Chart from '../components/common/Chart';
import { progressApi } from '../services/api/index';
import { TrendingUp } from 'lucide-react';

const ProgressPage = () => {
  const [trackingData, setTrackingData] = useState([]);
  const [assessmentData, setAssessmentData] = useState([]);
  const [attendanceData, setAttendanceData] = useState([]);
  const [analyticsData, setAnalyticsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Simulate API calls with dummy data
      setTimeout(() => {
        setTrackingData([
          { id: 1, userId: 'user_001', courseName: 'Mathematics 101', progress: 85, lastAccessed: '2024-01-15', status: 'In Progress' },
          { id: 2, userId: 'user_002', courseName: 'Science Fundamentals', progress: 92, lastAccessed: '2024-01-14', status: 'Completed' },
          { id: 3, userId: 'user_003', courseName: 'History Overview', progress: 67, lastAccessed: '2024-01-13', status: 'In Progress' }
        ]);

        setAssessmentData([
          { id: 1, assessmentName: 'Mid-term Math', score: 88, maxScore: 100, date: '2024-01-10', status: 'Completed' },
          { id: 2, assessmentName: 'Science Quiz', score: 95, maxScore: 100, date: '2024-01-12', status: 'Completed' },
          { id: 3, assessmentName: 'History Essay', score: 0, maxScore: 100, date: '2024-01-20', status: 'Pending' }
        ]);

        setAttendanceData([
          { id: 1, date: '2024-01-15', present: true, course: 'Mathematics 101', duration: '2 hours' },
          { id: 2, date: '2024-01-14', present: false, course: 'Science Fundamentals', duration: '1.5 hours' },
          { id: 3, date: '2024-01-13', present: true, course: 'History Overview', duration: '3 hours' }
        ]);

        setAnalyticsData([
          { name: 'Jan', value: 75 },
          { name: 'Feb', value: 80 },
          { name: 'Mar', value: 85 },
          { name: 'Apr', value: 82 },
          { name: 'May', value: 90 }
        ]);

        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching progress data:', error);
      setLoading(false);
    }
  };

  const trackingColumns = [
    { key: 'userId', label: 'User ID', sortable: true },
    { key: 'courseName', label: 'Course', sortable: true },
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
    { key: 'lastAccessed', label: 'Last Accessed', sortable: true },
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
    }
  ];

  const assessmentColumns = [
    { key: 'assessmentName', label: 'Assessment', sortable: true },
    {
      key: 'score',
      label: 'Score',
      sortable: true,
      render: (value: number, item: any) => `${value}/${item.maxScore}`
    },
    { key: 'date', label: 'Date', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === 'Completed' ? 'bg-green-100 text-green-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const attendanceColumns = [
    { key: 'date', label: 'Date', sortable: true },
    { key: 'course', label: 'Course', sortable: true },
    {
      key: 'present',
      label: 'Attendance',
      render: (value: boolean) => (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {value ? 'Present' : 'Absent'}
        </span>
      )
    },
    { key: 'duration', label: 'Duration' }
  ];

  const formFields = [
    { name: 'userId', label: 'User ID', type: 'text' as const, required: true },
    { name: 'courseName', label: 'Course Name', type: 'text' as const, required: true },
    { name: 'progress', label: 'Progress (%)', type: 'number' as const, required: true },
    {
      name: 'status',
      label: 'Status',
      type: 'select' as const,
      required: true,
      options: [
        { value: 'In Progress', label: 'In Progress' },
        { value: 'Completed', label: 'Completed' },
        { value: 'Not Started', label: 'Not Started' }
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
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        // await progressApi.deleteTracking(item.id);
        console.log('Deleting item:', item);
        fetchData(); // Refresh data
      } catch (error) {
        console.error('Error deleting item:', error);
      }
    }
  };

  const handleSubmit = async (formData: any) => {
    try {
      if (editingItem) {
        // await progressApi.updateTracking(editingItem.id, formData);
        console.log('Updating item:', formData);
      } else {
        // await progressApi.createTracking(formData);
        console.log('Creating item:', formData);
      }
      setModalOpen(false);
      fetchData(); // Refresh data
    } catch (error) {
      console.error('Error saving item:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center space-x-2">
        <TrendingUp className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Progress Tracking</h1>
      </div>

      {/* Analytics Chart */}
      <Chart
        type="line"
        data={analyticsData}
        title="Progress Analytics Over Time"
        xKey="name"
        yKey="value"
        height={300}
      />

      {/* Progress Tracking Table */}
      <DataTable
        data={trackingData}
        columns={trackingColumns}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onCreate={handleCreate}
        loading={loading}
        title="Learning Progress Tracking"
      />

      {/* Assessment Results Table */}
      <DataTable
        data={assessmentData}
        columns={assessmentColumns}
        loading={loading}
        title="Assessment Results"
      />

      {/* Attendance Records Table */}
      <DataTable
        data={attendanceData}
        columns={attendanceColumns}
        loading={loading}
        title="Attendance Records"
      />

      {/* Form Modal */}
      <FormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        title={editingItem ? 'Edit Progress' : 'Add Progress'}
        fields={formFields}
        initialData={editingItem || {}}
      />
    </div>
  );
};

export default ProgressPage;