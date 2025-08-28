import React, { useEffect, useState } from 'react';
import Chart from '../components/common/Chart';
import StatsCard from '../components/dashboard/StatsCard';
import QuickActions from '../components/dashboard/QuickActions';
import RecentActivity from '../components/dashboard/RecentActivity';
import { analyticsApi } from '../services/api';
import { Users, BookOpen, Target, Calendar, TrendingUp, Award, GraduationCap, Clock } from 'lucide-react';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Simulate dashboard data since API might not be ready
      setTimeout(() => {
        setDashboardData({
          stats: {
            totalUsers: 1234,
            activeCourses: 45,
            completedAssessments: 789,
            upcomingEvents: 12
          },
          progressChart: [
            { name: 'Week 1', value: 65 },
            { name: 'Week 2', value: 78 },
            { name: 'Week 3', value: 82 },
            { name: 'Week 4', value: 89 },
            { name: 'Week 5', value: 95 }
          ],
          courseDistribution: [
            { name: 'Mathematics', value: 30 },
            { name: 'Science', value: 25 },
            { name: 'History', value: 20 },
            { name: 'Literature', value: 15 },
            { name: 'Art', value: 10 }
          ],
          performanceData: [
            { name: 'Jan', value: 75 },
            { name: 'Feb', value: 80 },
            { name: 'Mar', value: 85 },
            { name: 'Apr', value: 82 },
            { name: 'May', value: 90 },
            { name: 'Jun', value: 88 }
          ]
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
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
          {[...Array(2)].map((_, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-md animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
              <div className="h-64 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Students',
      value: dashboardData.stats?.totalUsers || 0,
      change: '+12.5%',
      changeType: 'positive' as const,
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Active Courses',
      value: dashboardData.stats?.activeCourses || 0,
      change: '+8.2%',
      changeType: 'positive' as const,
      icon: BookOpen,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      title: 'Completed Assessments',
      value: dashboardData.stats?.completedAssessments || 0,
      change: '+15.3%',
      changeType: 'positive' as const,
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100'
    },
    {
      title: 'Upcoming Events',
      value: dashboardData.stats?.upcomingEvents || 0,
      change: '+3.1%',
      changeType: 'positive' as const,
      icon: Calendar,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Course Completion Rate',
      value: '87.2%',
      change: '+2.4%',
      changeType: 'positive' as const,
      icon: GraduationCap,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Avg. Study Time',
      value: '4.2h',
      change: '+0.8h',
      changeType: 'positive' as const,
      icon: Clock,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, John! 👋</h1>
            <p className="text-blue-100">Here's what's happening with your educational platform today.</p>
          </div>
          <div className="hidden md:block">
            <TrendingUp className="h-16 w-16 text-blue-200" />
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <QuickActions />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Chart
            type="area"
            data={dashboardData.progressChart || []}
            title="Learning Progress Trend"
            xKey="name"
            yKey="value"
            height={300}
          />
          <Chart
            type="pie"
            data={dashboardData.courseDistribution || []}
            title="Course Enrollment Distribution"
            height={300}
          />
        </div>

        <Chart
          type="bar"
          data={dashboardData.performanceData || []}
          title="Monthly Performance Overview"
          xKey="name"
          yKey="value"
          height={350}
        />
      </div>
    </div>
  );
};

export default Dashboard;
