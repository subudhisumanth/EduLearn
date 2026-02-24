import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import DashboardLayout from './components/DashboardLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import InstructorDashboard from './pages/InstructorDashboard';
import StudentDashboard from './pages/StudentDashboard';
import ContentCreatorDashboard from './pages/ContentCreatorDashboard';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetails from './pages/CourseDetails';
import CourseCreation from './pages/CourseCreation';
import AssignmentSubmission from './pages/AssignmentSubmission';
import StudentAssignments from './pages/StudentAssignments';
import StudentGrades from './pages/StudentGrades';
import InstructorAssignments from './pages/InstructorAssignments';
import DiscussionForum from './pages/DiscussionForum';
import ProfileSettings from './pages/ProfileSettings';

const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" />;

  switch (user.role) {
    case 'ADMIN':
      return <AdminDashboard />;
    case 'INSTRUCTOR':
      return <InstructorDashboard />;
    case 'STUDENT':
      return <StudentDashboard />;
    case 'CONTENT_CREATOR':
      return <ContentCreatorDashboard />;
    default:
      return <Navigate to="/" />;
  }
};

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<LoginPage />} /> {/* Reusing login for demo */}
          
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardRouter />} />
            <Route path="/courses" element={<CourseCatalog />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/instructor/create" element={<CourseCreation />} />
            <Route path="/instructor/assignments" element={<InstructorAssignments />} />
            <Route path="/student/assignments" element={<StudentAssignments />} />
            <Route path="/student/assignments/:id" element={<AssignmentSubmission />} />
            <Route path="/student/grades" element={<StudentGrades />} />
            <Route path="/discussion" element={<DiscussionForum />} />
            <Route path="/settings" element={<ProfileSettings />} />
            
            {/* Placeholder routes for other features */}
            <Route path="/admin/users" element={<AdminDashboard />} />
            <Route path="/admin/analytics" element={<AdminDashboard />} />
            <Route path="/instructor/courses" element={<InstructorDashboard />} />
            <Route path="/student/learning" element={<StudentDashboard />} />
          </Route>
        </Routes>
      </AuthProvider>
    </ThemeProvider>
  );
}
