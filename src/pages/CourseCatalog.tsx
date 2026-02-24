import React from 'react';
import { 
  BookOpen, 
  Users, 
  Clock, 
  Star, 
  Search, 
  Filter, 
  LayoutGrid, 
  List 
} from 'lucide-react';
import { MOCK_COURSES } from '../data/mock';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const CourseCatalog = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between space-y-4 sm:flex-row sm:items-center sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Course Catalog</h1>
          <p className="text-slate-500">Explore our wide range of professional courses.</p>
        </div>
        <div className="flex space-x-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <LayoutGrid size={18} />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:space-x-4 lg:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search courses..."
            className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
          />
        </div>
        <div className="flex space-x-2">
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white">
            <option>All Categories</option>
            <option>Development</option>
            <option>Design</option>
            <option>Business</option>
          </select>
          <select className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white">
            <option>All Levels</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <button className="flex h-11 items-center rounded-xl bg-slate-900 px-4 text-sm font-bold text-white hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700">
            <Filter size={16} className="mr-2" /> More Filters
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {MOCK_COURSES.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative aspect-video overflow-hidden">
              <img
                src={course.thumbnail}
                alt={course.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute left-3 top-3 rounded-lg bg-white/90 px-2 py-1 text-[10px] font-bold uppercase text-slate-900 backdrop-blur-sm">
                {course.category}
              </div>
            </div>
            <div className="p-5">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-medium text-indigo-600 dark:text-indigo-400">{course.level}</span>
                <div className="flex items-center text-xs text-amber-500">
                  <Star size={12} className="mr-1 fill-current" />
                  <span className="font-bold">{course.rating}</span>
                </div>
              </div>
              <h3 className="mb-2 line-clamp-1 text-lg font-bold text-slate-900 dark:text-white">{course.title}</h3>
              <p className="mb-4 line-clamp-2 text-sm text-slate-500">{course.description}</p>
              
              <div className="mb-4 flex items-center space-x-4 text-xs text-slate-500">
                <div className="flex items-center">
                  <Clock size={14} className="mr-1" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <Users size={14} className="mr-1" />
                  {course.enrolledCount}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-xl font-bold text-slate-900 dark:text-white">${course.price}</span>
                <Link
                  to={`/courses/${course.id}`}
                  className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-all hover:bg-indigo-700"
                >
                  View Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CourseCatalog;
