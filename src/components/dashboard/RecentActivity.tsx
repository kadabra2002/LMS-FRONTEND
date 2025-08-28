import React from 'react';
import { Clock, User, BookOpen, FileText, Target } from 'lucide-react';

interface Activity {
  id: string;
  type: 'course' | 'assessment' | 'target' | 'user';
  title: string;
  description: string;
  timestamp: string;
  user?: string;
}

interface RecentActivityProps {
  activities?: Activity[];
}

const RecentActivity: React.FC<RecentActivityProps> = ({ activities }) => {
  const defaultActivities: Activity[] = [
    {
      id: '1',
      type: 'course',
      title: 'New Course Created',
      description: 'React Advanced Concepts course was created',
      timestamp: '2 hours ago',
      user: 'John Smith'
    },
    {
      id: '2',
      type: 'assessment',
      title: 'Assessment Completed',
      description: 'JavaScript Fundamentals Quiz completed by 15 students',
      timestamp: '4 hours ago'
    },
    {
      id: '3',
      type: 'target',
      title: 'Target Updated',
      description: 'Complete React Course target progress updated to 85%',
      timestamp: '6 hours ago',
      user: 'Sarah Johnson'
    },
    {
      id: '4',
      type: 'user',
      title: 'New User Registered',
      description: 'Mike Brown joined the platform',
      timestamp: '1 day ago'
    }
  ];

  const activityList = activities || defaultActivities;

  const getIcon = (type: string) => {
    switch (type) {
      case 'course':
        return BookOpen;
      case 'assessment':
        return FileText;
      case 'target':
        return Target;
      case 'user':
        return User;
      default:
        return Clock;
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'course':
        return 'text-blue-600 bg-blue-100';
      case 'assessment':
        return 'text-green-600 bg-green-100';
      case 'target':
        return 'text-purple-600 bg-purple-100';
      case 'user':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
      <div className="space-y-4">
        {activityList.map((activity) => {
          const Icon = getIcon(activity.type);
          const iconColor = getIconColor(activity.type);
          
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${iconColor}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                <p className="text-sm text-gray-600">{activity.description}</p>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-gray-500">{activity.timestamp}</span>
                  {activity.user && (
                    <>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="text-xs text-gray-500">{activity.user}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-800 font-medium">
        View All Activity
      </button>
    </div>
  );
};

export default RecentActivity;