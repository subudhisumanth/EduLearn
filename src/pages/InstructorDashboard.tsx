import React from 'react';
import { 
  Plus, 
  BookOpen, 
  Users, 
  FileText, 
  MessageSquare, 
  Clock,
  ChevronRight,
  MoreHorizontal,
  Star
} from 'lucide-react';
import { MOCK_COURSES } from '../data/mock';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const InstructorDashboard = () => {
  const myCourses = MOCK_COURSES.slice(0, 2);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Instructor Dashboard</h1>
          <p className="text-slate-500">Manage your courses and interact with your students.</p>
        </div>
        <button className="flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30">
          <Plus size={18} className="mr-2" /> Create New Course
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Students', value: '2,840', icon: Users, color: 'text-blue-600' },
          { label: 'Course Rating', value: '4.8/5', icon: Star, color: 'text-amber-600' },
          { label: 'Assignments', value: '12', icon: FileText, color: 'text-indigo-600' },
          { label: 'Questions', value: '45', icon: MessageSquare, color: 'text-emerald-600' },
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <stat.icon className={stat.color} size={20} />
            </div>
            <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* My Courses */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">My Courses</h2>
            <button className="text-sm font-bold text-indigo-600 hover:underline dark:text-indigo-400">View All</button>
          </div>
          <div className="space-y-4">
            {myCourses.map((course) => (
              <div key={course.id} className="flex items-center rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <img src={course.thumbnail} alt="" className="h-16 w-24 rounded-lg object-cover" />
                <div className="ml-4 flex-1">
                  <h3 className="font-bold text-slate-900 dark:text-white">{course.title}</h3>
                  <div className="mt-1 flex items-center space-x-4 text-xs text-slate-500">
                    <span className="flex items-center"><Users size={12} className="mr-1" /> {course.enrolledCount} Students</span>
                    <span className="flex items-center"><Clock size={12} className="mr-1" /> {course.duration}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800">Edit</button>
                  <button className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700">
                    <MoreHorizontal size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Activity</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-6">
              {[
                { user: 'Alex Rivera', action: 'submitted assignment', time: '10m ago', course: 'React Patterns' },
                { user: 'Sarah Chen', action: 'asked a question', time: '1h ago', course: 'UI/UX Design' },
                { user: 'Mike Ross', action: 'enrolled in course', time: '3h ago', course: 'Fullstack Web' },
              ].map((activity, i) => (
                <div key={i} className="flex space-x-3">
                  <div className="h-8 w-8 shrink-0 rounded-full bg-slate-100"></div>
                  <div>
                    <p className="text-sm text-slate-900 dark:text-white">
                      <span className="font-bold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-slate-500">{activity.course} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full rounded-xl border border-slate-200 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800">
              View All Activity
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;
