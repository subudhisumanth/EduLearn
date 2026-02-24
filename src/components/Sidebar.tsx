import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  Settings, 
  BarChart3, 
  MessageSquare, 
  Calendar,
  FileText,
  PlusCircle,
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { cn } from '../lib/utils';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const getNavItems = () => {
    const common = [
      { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
      { name: 'Courses', path: '/courses', icon: BookOpen },
      { name: 'Discussion', path: '/discussion', icon: MessageSquare },
    ];

    switch (user?.role) {
      case 'ADMIN':
        return [
          ...common,
          { name: 'User Management', path: '/admin/users', icon: Users },
          { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
          { name: 'Settings', path: '/settings', icon: Settings },
        ];
      case 'INSTRUCTOR':
        return [
          ...common,
          { name: 'My Courses', path: '/instructor/courses', icon: FileText },
          { name: 'Create Course', path: '/instructor/create', icon: PlusCircle },
          { name: 'Assignments', path: '/instructor/assignments', icon: FileText },
          { name: 'Calendar', path: '/calendar', icon: Calendar },
        ];
      case 'STUDENT':
        return [
          ...common,
          { name: 'My Learning', path: '/student/learning', icon: BookOpen },
          { name: 'Assignments', path: '/student/assignments', icon: FileText },
          { name: 'Grades', path: '/student/grades', icon: BarChart3 },
        ];
      case 'CONTENT_CREATOR':
        return [
          ...common,
          { name: 'Content Library', path: '/creator/library', icon: FileText },
          { name: 'Quality Review', path: '/creator/review', icon: ShieldCheck },
        ];
      default:
        return common;
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-950 sm:translate-x-0">
      <div className="flex h-full flex-col px-3 py-4">
        <div className="mb-10 flex items-center px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <BookOpen size={24} />
          </div>
          <span className="ml-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">EduFlow</span>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400" 
                    : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-900/50"
                )}
              >
                <item.icon size={18} className="mr-3" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            onClick={logout}
            className="flex w-full items-center rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
          >
            <LogOut size={18} className="mr-3" />
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
