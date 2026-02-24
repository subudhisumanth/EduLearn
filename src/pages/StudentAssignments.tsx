import React from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const StudentAssignments = () => {
  const assignments = [
    { id: '1', title: 'Custom Hooks Implementation', course: 'Advanced React Patterns', dueDate: 'Oct 30, 2023', status: 'Pending', points: 100 },
    { id: '2', title: 'Responsive Dashboard Design', course: 'Modern UI/UX Design', dueDate: 'Oct 25, 2023', status: 'Submitted', points: 50 },
    { id: '3', title: 'API Integration with Node.js', course: 'Fullstack Web Development', dueDate: 'Oct 20, 2023', status: 'Graded', points: 100, grade: 95 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">My Assignments</h1>
        <p className="text-slate-500">Track your upcoming deadlines and submission status.</p>
      </div>

      <div className="grid gap-6">
        {assignments.map((assignment, i) => (
          <motion.div
            key={assignment.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center space-x-4">
              <div className={cn(
                "flex h-12 w-12 items-center justify-center rounded-xl",
                assignment.status === 'Pending' ? "bg-amber-50 text-amber-600 dark:bg-amber-900/20" :
                assignment.status === 'Submitted' ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20" :
                "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20"
              )}>
                <FileText size={24} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white">{assignment.title}</h3>
                <p className="text-sm text-slate-500">{assignment.course}</p>
                <div className="mt-1 flex items-center space-x-4 text-xs font-medium">
                  <span className="flex items-center text-slate-400"><Clock size={14} className="mr-1" /> Due: {assignment.dueDate}</span>
                  <span className="text-slate-400">{assignment.points} Points</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-6">
              <div className="text-right">
                <span className={cn(
                  "inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase",
                  assignment.status === 'Pending' ? "bg-amber-100 text-amber-700" :
                  assignment.status === 'Submitted' ? "bg-blue-100 text-blue-700" :
                  "bg-emerald-100 text-emerald-700"
                )}>
                  {assignment.status}
                </span>
                {assignment.grade !== undefined && (
                  <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">Grade: {assignment.grade}/{assignment.points}</p>
                )}
              </div>
              
              {assignment.status === 'Pending' ? (
                <Link
                  to={`/student/assignments/${assignment.id}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white transition-all hover:bg-indigo-700"
                >
                  <ChevronRight size={20} />
                </Link>
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
                  <CheckCircle size={20} />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default StudentAssignments;
