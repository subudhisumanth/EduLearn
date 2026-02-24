import React from 'react';
import { 
  BarChart3, 
  Trophy, 
  BookOpen, 
  TrendingUp,
  Download
} from 'lucide-react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  ComposedChart, 
  Line, 
  Area, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend 
} from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'Assignment 1', score: 85, average: 78 },
  { name: 'Quiz 1', score: 92, average: 82 },
  { name: 'Assignment 2', score: 78, average: 75 },
  { name: 'Midterm', score: 88, average: 80 },
  { name: 'Assignment 3', score: 95, average: 84 },
];

const StudentGrades = () => {
  const grades = [
    { course: 'Advanced React Patterns', grade: 'A', percentage: 94, credits: 4 },
    { course: 'Modern UI/UX Design', grade: 'B+', percentage: 88, credits: 3 },
    { course: 'Fullstack Web Development', grade: 'A-', percentage: 91, credits: 5 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Grades & Performance</h1>
        <p className="text-slate-500">View your academic performance across all enrolled courses.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-3">
        {[
          { label: 'Current GPA', value: '3.85', icon: Trophy, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Completed Credits', value: '42', icon: BookOpen, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Rank in Class', value: 'Top 5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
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
        {/* Performance Chart */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white">Grade Trends</h3>
            <button className="flex items-center text-xs font-bold text-indigo-600 hover:underline">
              <Download size={14} className="mr-1" /> Export Report
            </button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" height={36}/>
                <Area type="monotone" dataKey="average" fill="#f1f5f9" stroke="#94a3b8" name="Class Average" />
                <Bar dataKey="score" barSize={20} fill="#4f46e5" radius={[4, 4, 0, 0]} name="My Score" />
                <Line type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4, fill: '#4f46e5' }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Course Summary */}
        <div className="space-y-6">
          <h3 className="font-bold text-slate-900 dark:text-white">Course Summary</h3>
          <div className="space-y-4">
            {grades.map((grade, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{grade.course}</h4>
                    <p className="text-xs text-slate-500">{grade.credits} Credits</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{grade.grade}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{grade.percentage}%</p>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                  <div 
                    className="h-full rounded-full bg-indigo-600" 
                    style={{ width: `${grade.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentGrades;
