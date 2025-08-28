# Educational Platform Frontend

A comprehensive React-based frontend application for an educational platform built with TypeScript, Tailwind CSS, and modern web technologies.

## 🚀 Features

### Core Functionality
- **Dashboard** - Overview with analytics, KPIs, and quick actions
- **Progress Tracking** - Student progress monitoring and analytics
- **Learning Paths** - Course management and curriculum design
- **Assessments** - Quiz and test management system
- **Targets & Reminders** - Goal setting and notification system
- **Scheduling** - Course and event scheduling
- **Activities** - Assignment and activity management
- **Automation** - Automated workflows and rules
- **Localization** - Multi-language support
- **Analytics** - Comprehensive reporting and insights

### Technical Features
- **Professional Sidebar Navigation** - Collapsible with active states
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **CRUD Operations** - Complete Create, Read, Update, Delete functionality
- **Real-time Charts** - Interactive data visualization with Recharts
- **Error Handling** - Comprehensive error boundaries and API error handling
- **Toast Notifications** - User feedback system
- **Authentication Ready** - Context-based auth system
- **TypeScript** - Full type safety throughout the application

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Reusable components
│   │   ├── Chart.tsx
│   │   ├── DataTable.tsx
│   │   └── FormModal.tsx
│   ├── dashboard/       # Dashboard-specific components
│   │   ├── QuickActions.tsx
│   │   ├── RecentActivity.tsx
│   │   └── StatsCard.tsx
│   ├── layout/          # Layout components
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   └── ui/              # UI components
│       ├── ErrorBoundary.tsx
│       ├── LoadingSpinner.tsx
│       ├── NotificationToast.tsx
│       └── ToastContainer.tsx
├── contexts/            # React contexts
│   └── AuthContext.tsx
├── hooks/               # Custom hooks
│   ├── useApi.ts
│   └── useToast.ts
├── lib/                 # Utility functions
│   └── utils.ts
├── pages/               # Page components
│   ├── Dashboard.tsx
│   ├── ProgressPage.tsx
│   ├── LearningPathsPage.tsx
│   ├── AssessmentsPage.tsx
│   ├── TargetsPage.tsx
│   ├── SchedulingPage.tsx
│   ├── ActivitiesPage.tsx
│   ├── AutomationPage.tsx
│   ├── LocalizationPage.tsx
│   └── AnalyticsPage.tsx
├── services/            # API services
│   └── api/
│       └── index.ts
├── types/               # TypeScript type definitions
│   └── index.ts
├── config/              # Configuration files
│   └── constants.ts
├── App.tsx
└── main.tsx
```

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Recharts** - Chart library for data visualization
- **Lucide React** - Beautiful icon library
- **Axios** - HTTP client for API calls
- **Vite** - Fast build tool and development server

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Secondary**: Indigo (#6366F1)
- **Success**: Emerald (#10B981)
- **Warning**: Amber (#F59E0B)
- **Error**: Red (#EF4444)
- **Info**: Cyan (#06B6D4)

### Typography
- **Headings**: Inter font family with proper hierarchy
- **Body**: Optimized line heights (150% for body, 120% for headings)
- **Font Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)

### Spacing
- **8px Grid System** - Consistent spacing throughout
- **Responsive Breakpoints** - Mobile-first design approach

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd educational-platform-frontend
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env
```

4. Start the development server
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## 🔧 Configuration

### Environment Variables
```env
VITE_API_BASE_URL=http://localhost:8000
```

### API Integration
The application is configured to work with a FastAPI backend. Update the API base URL in the environment variables to match your backend server.

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 🔐 Authentication

The application includes an authentication context ready for integration:
- Login/logout functionality
- Protected routes
- Role-based access control (Admin, Instructor, Student)
- Token management

## 📊 Data Management

### API Services
- Centralized API service layer
- Error handling and interceptors
- Request/response transformation
- Authentication token management

### State Management
- React hooks for local state
- Context API for global state
- Custom hooks for data fetching

## 🎯 Key Features

### Professional Sidebar
- Collapsible navigation
- Active state indicators
- Hover tooltips when collapsed
- Smooth animations

### Data Tables
- Sorting and filtering
- Search functionality
- Pagination support
- CRUD operations

### Charts & Analytics
- Interactive charts with Recharts
- Multiple chart types (Line, Bar, Pie, Area)
- Responsive design
- Custom tooltips and legends

### Form Management
- Dynamic form generation
- Validation support
- Error handling
- Loading states

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with coverage
npm run test:coverage
```

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Preview the production build
npm run preview
```

## 📝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support, email support@eduplatform.com or join our Slack channel.