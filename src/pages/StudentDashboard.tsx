import React from 'react';
import { 
  BookOpen, 
  Clock, 
  Trophy, 
  Calendar,
  ChevronRight,
  PlayCircle
} from 'lucide-react';
import { MOCK_ENROLLMENTS, MOCK_COURSES } from '../data/mock';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const StudentDashboard = () => {
  const enrolledCourses = MOCK_ENROLLMENTS.map(e => ({
    ...e,
    course: MOCK_COURSES.find(c => c.id === e.courseId)!
  }));

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Learning</h1>
          <p className="text-slate-500">Continue where you left off and track your progress.</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Courses in Progress', value: '4', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Completed Courses', value: '12', icon: Trophy, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Learning Hours', value: '124h', icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        ].map((stat, i) => (
          <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center space-x-4">
              <div className={cn("rounded-xl p-3", stat.bg, "dark:bg-slate-800")}>
                <stat.icon size={24} className={stat.color} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Enrolled Courses */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Continue Learning</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {enrolledCourses.map((item) => (
              <div key={item.id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
                <div className="relative aspect-video overflow-hidden">
                  <img src={item.course.thumbnail} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                    <div className="rounded-full bg-white/20 p-3 backdrop-blur-md">
                      <PlayCircle size={32} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="mb-3 font-bold text-slate-900 dark:text-white">{item.course.title}</h3>
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Progress</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{item.progress}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                      <div 
                        className="h-full rounded-full bg-indigo-600 transition-all duration-500" 
                        style={{ width: `${item.progress}%` }}
                      ></div>
                    </div>
                  </div>
                  <button className="flex w-full items-center justify-center rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white transition-all hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700">
                    Resume Lesson
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Upcoming Deadlines</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-6">
              {[
                { title: 'Final Project Submission', course: 'React Patterns', date: 'Tomorrow', type: 'Assignment' },
                { title: 'Mid-term Quiz', course: 'UI/UX Design', date: 'Oct 28', type: 'Quiz' },
                { title: 'Module 4 Assignment', course: 'Fullstack Web', date: 'Oct 30', type: 'Assignment' },
              ].map((deadline, i) => (
                <div key={i} className="flex items-start space-x-3">
                  <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{deadline.title}</h4>
                    <p className="text-xs text-slate-500">{deadline.course}</p>
                    <p className="mt-1 text-[10px] font-bold uppercase text-red-500">{deadline.date}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-6 w-full rounded-xl border border-slate-200 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800">
              View Calendar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
