export const API_ENDPOINTS = {
  // Progress Tracking
  PROGRESS_TRACKING: '/progress/tracking',
  PROGRESS_ASSESSMENTS: '/progress/assessments',
  PROGRESS_ATTENDANCE: '/progress/attendance',
  PROGRESS_ANALYTICS: '/progress/analytics',

  // Learning Paths
  LEARNING_PATHS: '/learning-paths',

  // Assessments
  ASSESSMENTS: '/assessments',

  // Targets & Reminders
  TARGETS: '/targets',
  REMINDERS: '/targets/reminders',

  // Course Scheduling
  SCHEDULES: '/schedules',

  // Activity Management
  ACTIVITIES: '/activities',

  // Automation
  AUTOMATION: '/automation',

  // Localization
  LOCALIZATION: '/localization',

  // Analytics & Reports
  ANALYTICS_DASHBOARD: '/analytics/dashboard',
  ANALYTICS_REPORTS: '/analytics/reports',
  ANALYTICS_USERS: '/analytics/users',
  ANALYTICS_COURSES: '/analytics/courses',
  ANALYTICS_PERFORMANCE: '/analytics/performance'
};

export const USER_ROLES = {
  ADMIN: 'admin',
  INSTRUCTOR: 'instructor',
  STUDENT: 'student'
} as const;

export const ASSESSMENT_TYPES = {
  MULTIPLE_CHOICE: 'Multiple Choice',
  PRACTICAL: 'Practical',
  MIXED: 'Mixed',
  ESSAY: 'Essay'
} as const;

export const COURSE_DIFFICULTY = {
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced'
} as const;

export const STATUS_TYPES = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  DRAFT: 'Draft',
  ARCHIVED: 'Archived',
  COMPLETED: 'Completed',
  IN_PROGRESS: 'In Progress',
  NOT_STARTED: 'Not Started'
} as const;

export const PRIORITY_LEVELS = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low'
} as const;

export const CHART_COLORS = [
  '#3B82F6', // Blue
  '#10B981', // Emerald
  '#F59E0B', // Amber
  '#EF4444', // Red
  '#8B5CF6', // Violet
  '#06B6D4', // Cyan
  '#84CC16', // Lime
  '#F97316', // Orange
  '#EC4899', // Pink
  '#6366F1'  // Indigo
];

export const TOAST_DURATION = {
  SHORT: 3000,
  MEDIUM: 5000,
  LONG: 8000
};