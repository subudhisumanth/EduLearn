import React from 'react';
import { 
  FileText, 
  Users, 
  CheckCircle, 
  Clock, 
  Search,
  Filter,
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const InstructorAssignments = () => {
  const assignments = [
    { id: '1', title: 'Custom Hooks Implementation', course: 'Advanced React Patterns', submissions: 45, graded: 32, dueDate: 'Oct 30, 2023', status: 'Active' },
    { id: '2', title: 'Responsive Dashboard Design', course: 'Modern UI/UX Design', submissions: 28, graded: 28, dueDate: 'Oct 25, 2023', status: 'Completed' },
    { id: '3', title: 'API Integration with Node.js', course: 'Fullstack Web Development', submissions: 12, graded: 0, dueDate: 'Nov 05, 2023', status: 'Active' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assignment Management</h1>
          <p className="text-slate-500">Track submissions and grade student work.</p>
        </div>
        <button className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 shadow-lg shadow-indigo-500/30">
          Create Assignment
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search assignments..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div className="flex space-x-2">
          <button className="flex h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <Filter size={16} className="mr-2" /> All Courses
          </button>
        </div>
      </div>

      <div className="grid gap-6">
        {assignments.map((assignment, i) => (
          <motion.div
            key={assignment.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900"
          >
            <div className="flex flex-col justify-between space-y-4 md:flex-row md:items-center md:space-y-0">
              <div className="flex items-center space-x-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400">
                  <FileText size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{assignment.title}</h3>
                  <p className="text-sm text-slate-500">{assignment.course}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{assignment.submissions}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Submissions</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-emerald-600">{assignment.graded}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Graded</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-slate-900 dark:text-white">{assignment.dueDate}</p>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Due Date</p>
                </div>
                <div className="flex items-center justify-center">
                  <span className={cn(
                    "rounded-full px-3 py-1 text-[10px] font-bold uppercase",
                    assignment.status === 'Active' ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-700"
                  )}>
                    {assignment.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2">
                <button className="flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white hover:bg-indigo-700">
                  Grade Now <ArrowUpRight size={16} className="ml-2" />
                </button>
                <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-500">Grading Progress</span>
                <span className="font-bold text-indigo-600">{Math.round((assignment.graded / assignment.submissions) * 100)}%</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                <div 
                  className="h-full rounded-full bg-indigo-600" 
                  style={{ width: `${(assignment.graded / assignment.submissions) * 100}%` }}
                ></div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default InstructorAssignments;
