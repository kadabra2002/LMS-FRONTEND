import React, { useState, useEffect } from 'react';
import Chart from '../components/common/Chart';
import { analyticsApi } from '../services/api/index';
import { BarChart3, Users, BookOpen, TrendingUp, Award } from 'lucide-react';

const AnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      setTimeout(() => {
        setAnalyticsData({
          userGrowth: [
            { name: 'Jan', value: 400 },
            { name: 'Feb', value: 300 },
            { name: 'Mar', value: 500 },
            { name: 'Apr', value: 280 },
            { name: 'May', value: 590 },
            { name: 'Jun', value: 320 }
          ],
          courseCompletion: [
            { name: 'Web Dev', value: 85 },
            { name: 'React', value: 78 },
            { name: 'Database', value: 92 },
            { name: 'UI/UX', value: 67 },
            { name: 'Python', value: 81 }
          ],
          learningProgress: [
            { name: 'Week 1', Mathematics: 65, Science: 75, History: 55 },
            { name: 'Week 2', Mathematics: 78, Science: 80, History: 62 },
            { name: 'Week 3', Mathematics: 82, Science: 85, History: 70 },
            { name: 'Week 4', Mathematics: 89, Science: 88, History: 78 },
            { name: 'Week 5', Mathematics: 95, Science: 92, History: 85 }
          ],
          deviceUsage: [
            { name: 'Desktop', value: 45 },
            { name: 'Mobile', value: 35 },
            { name: 'Tablet', value: 20 }
          ],
          assessmentScores: [
            { name: 'Jan', value: 76 },
            { name: 'Feb', value: 82 },
            { name: 'Mar', value: 78 },
            { name: 'Apr', value: 85 },
            { name: 'May', value: 88 },
            { name: 'Jun', value: 91 }
          ]
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const kpiCards = [
    {
      icon: Users,
      title: 'Total Users',
      value: '2,845',
      change: '+12.5%',
      changeType: 'positive',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: BookOpen,
      title: 'Active Courses',
      value: '167',
      change: '+8.2%',
      changeType: 'positive',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      icon: Award,
      title: 'Certifications',
      value: '1,239',
      change: '+15.3%',
      changeType: 'positive',
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      icon: TrendingUp,
      title: 'Avg. Score',
      value: '87.2%',
      change: '+3.1%',
      changeType: 'positive',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center space-x-2">
        <BarChart3 className="h-8 w-8 text-blue-600" />
        <h1 className="text-3xl font-bold text-gray-900">Analytics & Reports</h1>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <span className={`text-sm font-medium ${
                      kpi.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {kpi.change}
                    </span>
                    <span className="text-sm text-gray-500">vs last month</span>
                  </div>
                </div>
                <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                  <Icon className={`h-6 w-6 ${kpi.color}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          type="line"
          data={analyticsData.userGrowth || []}
          title="User Growth Trend"
          xKey="name"
          yKey="value"
          height={300}
        />
        <Chart
          type="bar"
          data={analyticsData.courseCompletion || []}
          title="Course Completion Rates"
          xKey="name"
          yKey="value"
          height={300}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Chart
          type="pie"
          data={analyticsData.deviceUsage || []}
          title="Device Usage Distribution"
          height={300}
        />
        <Chart
          type="area"
          data={analyticsData.assessmentScores || []}
          title="Assessment Score Trends"
          xKey="name"
          yKey="value"
          height={300}
        />
      </div>

      {/* Multi-series Chart */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Progress by Subject</h3>
          <div className="h-80">
            {/* Custom multi-line chart would go here */}
            <div className="flex items-center justify-center h-full text-gray-500">
              Multi-series chart showing Mathematics, Science, and History progress over time
            </div>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Generated Reports</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'Monthly Performance Report', date: '2024-01-15', type: 'PDF' },
            { title: 'Student Progress Summary', date: '2024-01-10', type: 'Excel' },
            { title: 'Course Analytics Dashboard', date: '2024-01-08', type: 'PDF' }
          ].map((report, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
              <h3 className="font-medium text-gray-900">{report.title}</h3>
              <p className="text-sm text-gray-600 mt-1">Generated: {report.date}</p>
              <div className="flex items-center justify-between mt-3">
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  report.type === 'PDF' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
                }`}>
                  {report.type}
                </span>
                <button className="text-blue-600 hover:text-blue-900 text-sm font-medium">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;