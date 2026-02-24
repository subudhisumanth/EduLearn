import React, { useState } from 'react';
import { 
  Plus, 
  Trash2, 
  Video, 
  FileText, 
  HelpCircle, 
  Save, 
  ArrowLeft,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

const CourseCreation = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'details' | 'curriculum' | 'settings'>('details');
  const [modules, setModules] = useState([
    { id: '1', title: 'Introduction', lessons: [{ id: '1', title: 'Welcome', type: 'Video' }] }
  ]);

  const addModule = () => {
    setModules([...modules, { id: Date.now().toString(), title: 'New Module', lessons: [] }]);
  };

  const addLesson = (moduleId: string) => {
    setModules(modules.map(m => 
      m.id === moduleId 
        ? { ...m, lessons: [...m.lessons, { id: Date.now().toString(), title: 'New Lesson', type: 'Video' }] }
        : m
    ));
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button onClick={() => navigate(-1)} className="rounded-full p-2 hover:bg-slate-100 dark:hover:bg-slate-800">
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Create New Course</h1>
        </div>
        <div className="flex space-x-3">
          <button className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800">
            Save Draft
          </button>
          <button className="rounded-xl bg-indigo-600 px-6 py-2 text-sm font-bold text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30">
            Publish Course
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'details', label: 'Course Details' },
          { id: 'curriculum', label: 'Curriculum' },
          { id: 'settings', label: 'Settings' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "px-6 py-4 text-sm font-bold transition-all border-b-2",
              activeTab === tab.id 
                ? "border-indigo-600 text-indigo-600" 
                : "border-transparent text-slate-500 hover:text-slate-700"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {activeTab === 'details' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Course Title</label>
                <input
                  type="text"
                  placeholder="e.g. Advanced React Patterns"
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Category</label>
                <select className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white">
                  <option>Development</option>
                  <option>Design</option>
                  <option>Business</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Description</label>
              <textarea
                rows={4}
                placeholder="Describe what students will learn..."
                className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              ></textarea>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Course Thumbnail</label>
              <div className="flex h-48 w-full items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 transition-colors hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900">
                <div className="text-center">
                  <ImageIcon className="mx-auto mb-2 text-slate-400" size={32} />
                  <p className="text-sm text-slate-500">Click to upload or drag and drop</p>
                  <p className="text-xs text-slate-400">PNG, JPG up to 10MB</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'curriculum' && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            {modules.map((module, mIndex) => (
              <div key={module.id} className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-center justify-between border-b border-slate-100 p-4 dark:border-slate-800">
                  <div className="flex items-center space-x-3">
                    <span className="text-sm font-bold text-slate-400">0{mIndex + 1}</span>
                    <input
                      type="text"
                      value={module.title}
                      className="bg-transparent font-bold text-slate-900 outline-none dark:text-white"
                      onChange={(e) => {
                        const newModules = [...modules];
                        newModules[mIndex].title = e.target.value;
                        setModules(newModules);
                      }}
                    />
                  </div>
                  <button className="text-red-500 hover:text-red-600"><Trash2 size={18} /></button>
                </div>
                <div className="p-4 space-y-3">
                  {module.lessons.map((lesson, lIndex) => (
                    <div key={lesson.id} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                      <div className="flex items-center">
                        <div className="mr-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-indigo-600 shadow-sm dark:bg-slate-800">
                          {lesson.type === 'Video' ? <Video size={16} /> : <FileText size={16} />}
                        </div>
                        <input
                          type="text"
                          value={lesson.title}
                          className="bg-transparent text-sm font-medium text-slate-700 outline-none dark:text-slate-300"
                          onChange={(e) => {
                            const newModules = [...modules];
                            newModules[mIndex].lessons[lIndex].title = e.target.value;
                            setModules(newModules);
                          }}
                        />
                      </div>
                      <div className="flex items-center space-x-2">
                        <select className="bg-transparent text-xs text-slate-500 outline-none">
                          <option>Video</option>
                          <option>PDF</option>
                          <option>Quiz</option>
                        </select>
                        <button className="text-slate-400 hover:text-red-500"><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ))}
                  <button
                    onClick={() => addLesson(module.id)}
                    className="flex w-full items-center justify-center rounded-xl border border-dashed border-slate-300 py-3 text-sm font-bold text-slate-500 transition-all hover:border-indigo-500 hover:text-indigo-600 dark:border-slate-700"
                  >
                    <Plus size={16} className="mr-2" /> Add Lesson
                  </button>
                </div>
              </div>
            ))}
            <button
              onClick={addModule}
              className="flex w-full items-center justify-center rounded-2xl bg-slate-900 py-4 font-bold text-white transition-all hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700"
            >
              <Plus size={20} className="mr-2" /> Add New Module
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default CourseCreation;
