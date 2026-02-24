import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft,
  Clock,
  Send
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const AssignmentSubmission = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
            <CheckCircle size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Submission Successful!</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Your assignment has been submitted for grading.</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="mt-8 rounded-xl bg-indigo-600 px-8 py-3 font-bold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div className="flex items-center space-x-4">
        <button onClick={() => navigate(-1)} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Assignment Submission</h1>
          <p className="text-sm text-slate-500">React Advanced Patterns • Module 4</p>
        </div>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-8 rounded-2xl bg-indigo-50 p-6 dark:bg-indigo-900/20">
          <h3 className="mb-2 font-bold text-indigo-900 dark:text-indigo-300">Assignment: Custom Hooks Implementation</h3>
          <p className="text-sm text-indigo-700 dark:text-indigo-400/80">
            Create a set of reusable custom hooks for handling form state and API calls. 
            Ensure proper TypeScript types are used and include a small demo component.
          </p>
          <div className="mt-4 flex items-center space-x-6 text-xs font-bold text-indigo-600 dark:text-indigo-400">
            <span className="flex items-center"><Clock size={14} className="mr-1" /> Due: Oct 30, 2023</span>
            <span className="flex items-center"><FileText size={14} className="mr-1" /> Points: 100</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Submission Notes</label>
            <textarea
              rows={4}
              placeholder="Add any comments for your instructor..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Upload Files</label>
            <div className="flex h-48 w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800">
              <div className="text-center">
                <Upload className="mx-auto mb-2 text-slate-400" size={32} />
                <p className="text-sm text-slate-500">Drag and drop your files here</p>
                <p className="text-xs text-slate-400">ZIP, PDF, or JS files up to 50MB</p>
                <button type="button" className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-bold text-slate-900 shadow-sm dark:bg-slate-700 dark:text-white">
                  Browse Files
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center rounded-xl bg-amber-50 p-4 text-amber-800 dark:bg-amber-900/20 dark:text-amber-400">
            <AlertCircle size={18} className="mr-3 shrink-0" />
            <p className="text-xs">Once submitted, you cannot edit your submission. Please double-check your files.</p>
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center rounded-xl bg-indigo-600 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30"
          >
            <Send size={20} className="mr-2" /> Submit Assignment
          </button>
        </form>
      </div>
    </div>
  );
};

export default AssignmentSubmission;
