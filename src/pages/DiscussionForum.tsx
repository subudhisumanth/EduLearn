import React from 'react';
import { 
  MessageSquare, 
  Search, 
  Plus, 
  ThumbsUp, 
  MessageCircle, 
  Clock,
  Filter,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const DiscussionForum = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Discussion Forum</h1>
          <p className="text-slate-500">Connect with other students and instructors.</p>
        </div>
        <button className="flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30">
          <Plus size={18} className="mr-2" /> New Discussion
        </button>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Sidebar Filters */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Categories</h3>
            <div className="space-y-2">
              {['General', 'Development', 'Design', 'Business', 'Showcase'].map((cat) => (
                <button key={cat} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800">
                  {cat}
                  <span className="text-[10px] font-bold text-slate-400">12</span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-4 font-bold text-slate-900 dark:text-white">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'UI/UX', 'NodeJS', 'Career', 'Help'].map((tag) => (
                <span key={tag} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400 cursor-pointer hover:bg-indigo-50 hover:text-indigo-600">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:space-x-4 sm:space-y-0">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search discussions..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              />
            </div>
            <div className="flex space-x-2">
              <button className="flex h-11 items-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                <Filter size={16} className="mr-2" /> Latest
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { title: 'How to handle complex state in React?', author: 'John Doe', replies: 15, likes: 32, time: '2h ago', tags: ['React', 'Help'] },
              { title: 'Best resources for learning Figma in 2024', author: 'Sarah Chen', replies: 8, likes: 24, time: '5h ago', tags: ['Design', 'UI/UX'] },
              { title: 'Showcase: My first fullstack application!', author: 'Mike Ross', replies: 42, likes: 128, time: '1d ago', tags: ['Showcase', 'NodeJS'] },
              { title: 'Anyone else struggling with Module 4 assignment?', author: 'Alex Rivera', replies: 21, likes: 12, time: '2d ago', tags: ['Help'] },
            ].map((post, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all hover:border-indigo-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-900"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      {post.tags.map(tag => (
                        <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{tag}</span>
                      ))}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400">
                      {post.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-xs text-slate-500">
                      <span className="flex items-center"><Clock size={12} className="mr-1" /> {post.time}</span>
                      <span>by <span className="font-bold text-slate-700 dark:text-slate-300">{post.author}</span></span>
                    </div>
                  </div>
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{post.likes}</p>
                      <p className="text-[10px] uppercase text-slate-500">Likes</p>
                    </div>
                    <div className="text-center">
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{post.replies}</p>
                      <p className="text-[10px] uppercase text-slate-500">Replies</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-50 pt-4 dark:border-slate-800/50">
                  <div className="flex space-x-3">
                    <button className="flex items-center text-xs font-bold text-slate-500 hover:text-indigo-600">
                      <ThumbsUp size={14} className="mr-1" /> Like
                    </button>
                    <button className="flex items-center text-xs font-bold text-slate-500 hover:text-indigo-600">
                      <MessageCircle size={14} className="mr-1" /> Reply
                    </button>
                  </div>
                  <button className="text-slate-400 hover:text-indigo-600">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionForum;
