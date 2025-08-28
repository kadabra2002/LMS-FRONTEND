// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'instructor' | 'student';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// Progress Types
export interface ProgressTracking {
  id: string;
  userId: string;
  courseName: string;
  progress: number;
  lastAccessed: string;
  status: 'In Progress' | 'Completed' | 'Not Started';
}

export interface Assessment {
  id: string;
  title: string;
  type: 'Multiple Choice' | 'Practical' | 'Mixed' | 'Essay';
  questions: number;
  duration: number;
  attempts: number;
  averageScore: number;
  status: 'Active' | 'Draft' | 'Archived';
}

// Learning Path Types
export interface LearningPath {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  enrolledStudents: number;
  status: 'Active' | 'Draft' | 'Archived';
}

// Target Types
export interface Target {
  id: string;
  title: string;
  description: string;
  targetDate: string;
  priority: 'High' | 'Medium' | 'Low';
  progress: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
  reminderDate?: string;
}

// Schedule Types
export interface Schedule {
  id: string;
  courseName: string;
  instructor: string;
  startTime: string;
  endTime: string;
  date: string;
  location: string;
  capacity: number;
  enrolled: number;
  status: 'Scheduled' | 'Full' | 'Cancelled';
}

// Activity Types
export interface Activity {
  id: string;
  title: string;
  type: 'Assignment' | 'Discussion' | 'Workshop' | 'Quiz' | 'Project';
  course: string;
  dueDate: string;
  submissions: number;
  maxPoints: number;
  avgScore: number;
  status: 'Active' | 'Draft' | 'Closed';
}

// Automation Types
export interface AutomationRule {
  id: string;
  name: string;
  trigger: 'Schedule' | 'Date-based' | 'Event';
  frequency: 'Daily' | 'Weekly' | 'Monthly' | 'On Completion';
  action: string;
  status: 'Active' | 'Inactive';
  lastRun?: string;
  nextRun?: string;
}

// Localization Types
export interface Translation {
  id: string;
  key: string;
  english: string;
  spanish?: string;
  french?: string;
  german?: string;
  status: 'Complete' | 'Incomplete' | 'Review';
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Chart Data Types
export interface ChartData {
  name: string;
  value: number;
  [key: string]: any;
}

// Toast Types
export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
  duration?: number;
}