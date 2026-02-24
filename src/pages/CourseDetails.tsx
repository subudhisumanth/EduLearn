import React from 'react';
import { 
  BookOpen, 
  Users, 
  Star, 
  Clock, 
  CheckCircle, 
  PlayCircle, 
  FileText, 
  Lock,
  ChevronRight,
  MessageSquare
} from 'lucide-react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_COURSES } from '../data/mock';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const CourseDetails = () => {
  const { id } = useParams();
  const course = MOCK_COURSES.find(c => c.id === id) || MOCK_COURSES[0];

  return (
    <div className="space-y-8">
      {/* Breadcrumbs */}
      <nav className="flex text-sm text-slate-500">
        <Link to="/courses" className="hover:text-indigo-600">Courses</Link>
        <ChevronRight size={16} className="mx-2" />
        <span className="font-medium text-slate-900 dark:text-white">{course.title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">{course.title}</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">{course.description}</p>
            
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center text-amber-500">
                <Star size={16} className="mr-1 fill-current" />
                <span className="font-bold">{course.rating}</span>
                <span className="ml-1 text-slate-500">(1,250 reviews)</span>
              </div>
              <div className="flex items-center text-slate-500">
                <Users size={16} className="mr-1" />
                <span>{course.enrolledCount} students enrolled</span>
              </div>
              <div className="flex items-center text-slate-500">
                <BookOpen size={16} className="mr-1" />
                <span>{course.category}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <img src="https://i.pravatar.cc/150?u=2" alt="" className="h-10 w-10 rounded-full" />
              <div>
                <p className="text-xs text-slate-500">Created by</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{course.instructorName}</p>
              </div>
            </div>
          </div>

          {/* Curriculum */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Course Curriculum</h2>
            <div className="space-y-4">
              {course.modules.length > 0 ? course.modules.map((module, i) => (
                <div key={module.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-center justify-between bg-slate-50 px-6 py-4 dark:bg-slate-800/50">
                    <h3 className="font-bold text-slate-900 dark:text-white">Module {i + 1}: {module.title}</h3>
                    <span className="text-xs text-slate-500">{module.lessons.length} lessons</span>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {module.lessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <div className="flex items-center">
                          {lesson.type === 'Video' ? <PlayCircle size={18} className="mr-3 text-indigo-600" /> : <FileText size={18} className="mr-3 text-slate-400" />}
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{lesson.title}</span>
                        </div>
                        <div className="flex items-center text-xs text-slate-500">
                          {lesson.duration && <span className="mr-3">{lesson.duration}</span>}
                          <Lock size={14} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )) : (
                <div className="rounded-2xl border border-dashed border-slate-300 p-12 text-center dark:border-slate-700">
                  <BookOpen className="mx-auto mb-4 text-slate-300" size={48} />
                  <p className="text-slate-500">Curriculum is being updated. Check back soon!</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Card */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="aspect-video relative">
              <img src={course.thumbnail} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <button className="rounded-full bg-white/20 p-4 backdrop-blur-md transition-transform hover:scale-110">
                  <PlayCircle size={40} className="text-white" />
                </button>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-6 flex items-baseline space-x-2">
                <span className="text-3xl font-extrabold text-slate-900 dark:text-white">${course.price}</span>
                <span className="text-sm text-slate-500 line-through">$129.99</span>
                <span className="text-sm font-bold text-emerald-500">30% OFF</span>
              </div>
              
              <div className="space-y-3">
                <button className="w-full rounded-xl bg-indigo-600 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30">
                  Enroll Now
                </button>
                <button className="w-full rounded-xl border border-slate-200 py-4 text-lg font-bold text-slate-900 transition-all hover:bg-slate-50 dark:border-slate-800 dark:text-white dark:hover:bg-slate-800">
                  Add to Wishlist
                </button>
              </div>

              <div className="mt-8 space-y-4">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">This course includes:</h4>
                <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                  <li className="flex items-center"><Clock size={16} className="mr-3 text-indigo-600" /> {course.duration} on-demand video</li>
                  <li className="flex items-center"><FileText size={16} className="mr-3 text-indigo-600" /> 12 downloadable resources</li>
                  <li className="flex items-center"><MessageSquare size={16} className="mr-3 text-indigo-600" /> Full lifetime access</li>
                  <li className="flex items-center"><CheckCircle size={16} className="mr-3 text-indigo-600" /> Certificate of completion</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
