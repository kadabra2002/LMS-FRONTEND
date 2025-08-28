import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import ErrorBoundary from './components/ui/ErrorBoundary';
import ToastContainer from './components/ui/ToastContainer';
import { useToast } from './hooks/useToast';
import Dashboard from './pages/Dashboard';
import ProgressPage from './pages/ProgressPage';
import LearningPathsPage from './pages/LearningPathsPage';
import AssessmentsPage from './pages/AssessmentsPage';
import TargetsPage from './pages/TargetsPage';
import SchedulingPage from './pages/SchedulingPage';
import ActivitiesPage from './pages/ActivitiesPage';
import AutomationPage from './pages/AutomationPage';
import LocalizationPage from './pages/LocalizationPage';
import AnalyticsPage from './pages/AnalyticsPage';

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { toasts, removeToast } = useToast();

  return (
    <ErrorBoundary>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Sidebar 
            isCollapsed={sidebarCollapsed} 
            onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
          />
          <Header sidebarCollapsed={sidebarCollapsed} />
          
          <main className={`transition-all duration-300 pt-20 ${
            sidebarCollapsed ? 'ml-16' : 'ml-64'
          } p-6`}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/learning-paths" element={<LearningPathsPage />} />
              <Route path="/assessments" element={<AssessmentsPage />} />
              <Route path="/targets" element={<TargetsPage />} />
              <Route path="/scheduling" element={<SchedulingPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/automation" element={<AutomationPage />} />
              <Route path="/localization" element={<LocalizationPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
            </Routes>
          </main>
          
          <ToastContainer toasts={toasts} onRemove={removeToast} />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;