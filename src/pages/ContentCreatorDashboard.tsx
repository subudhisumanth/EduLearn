import React from 'react';
import { 
  FileText, 
  Plus, 
  CheckCircle, 
  Clock, 
  Edit3, 
  Eye,
  Layers,
  Video,
  File
} from 'lucide-react';
import { motion } from 'motion/react';

const ContentCreatorDashboard = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Content Creator Dashboard</h1>
          <p className="text-slate-500">Develop and manage high-quality learning materials.</p>
        </div>
        <button className="flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30">
          <Plus size={18} className="mr-2" /> New Module
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Modules', value: '156', icon: Layers, color: 'text-blue-600' },
          { label: 'Videos Produced', value: '42', icon: Video, color: 'text-indigo-600' },
          { label: 'Pending Review', value: '8', icon: Clock, color: 'text-orange-600' },
          { label: 'Approved Content', value: '148', icon: CheckCircle, color: 'text-emerald-600' },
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
        {/* Content Library */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Recent Content</h2>
            <div className="flex space-x-2">
              <button className="text-xs font-bold text-slate-500 hover:text-indigo-600">All</button>
              <button className="text-xs font-bold text-slate-500 hover:text-indigo-600">Videos</button>
              <button className="text-xs font-bold text-slate-500 hover:text-indigo-600">Documents</button>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Introduction to React Hooks', type: 'Video', status: 'Approved', date: '2 days ago' },
              { title: 'Advanced CSS Grid Guide', type: 'PDF', status: 'In Review', date: '5 hours ago' },
              { title: 'State Management Overview', type: 'Video', status: 'Approved', date: '1 week ago' },
              { title: 'TypeScript Best Practices', type: 'PDF', status: 'Draft', date: 'Just now' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-slate-500 dark:bg-slate-800">
                    {item.type === 'Video' ? <Video size={18} /> : <File size={18} />}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h4>
                    <p className="text-xs text-slate-500">{item.type} • {item.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={cn(
                    "text-[10px] font-bold uppercase px-2 py-1 rounded-full",
                    item.status === 'Approved' ? "bg-emerald-100 text-emerald-700" : 
                    item.status === 'In Review' ? "bg-orange-100 text-orange-700" : "bg-slate-100 text-slate-700"
                  )}>
                    {item.status}
                  </span>
                  <div className="flex space-x-1">
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600"><Eye size={16} /></button>
                    <button className="p-1.5 text-slate-400 hover:text-indigo-600"><Edit3 size={16} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Review Workflow */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Review Workflow</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="relative space-y-8 before:absolute before:left-4 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
              {[
                { step: 'Content Creation', status: 'Completed', desc: 'Drafting initial materials' },
                { step: 'Peer Review', status: 'In Progress', desc: 'Awaiting feedback from senior creators' },
                { step: 'Quality Assurance', status: 'Pending', desc: 'Final check for standards' },
                { step: 'Publishing', status: 'Pending', desc: 'Ready for instructor use' },
              ].map((step, i) => (
                <div key={i} className="relative pl-10">
                  <div className={cn(
                    "absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white dark:border-slate-900",
                    step.status === 'Completed' ? "bg-emerald-500 text-white" : 
                    step.status === 'In Progress' ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-400"
                  )}>
                    {step.status === 'Completed' ? <CheckCircle size={14} /> : <span className="text-xs font-bold">{i + 1}</span>}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">{step.step}</h4>
                    <p className="text-xs text-slate-500">{step.desc}</p>
                    <span className={cn(
                      "mt-1 inline-block text-[10px] font-bold uppercase",
                      step.status === 'Completed' ? "text-emerald-500" : 
                      step.status === 'In Progress' ? "text-indigo-600" : "text-slate-400"
                    )}>
                      {step.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { cn } from '../lib/utils';
export default ContentCreatorDashboard;
