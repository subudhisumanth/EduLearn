import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, CheckCircle, Star, Users, Shield, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      {/* Nav */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md dark:border-slate-900 dark:bg-slate-950/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <BookOpen size={24} />
            </div>
            <span className="ml-3 text-xl font-bold tracking-tight text-slate-900 dark:text-white">EduFlow</span>
          </div>
          <div className="hidden space-x-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Features</a>
            <a href="#roles" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Roles</a>
            <a href="#about" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">About</a>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400">Log in</Link>
            <Link to="/register" className="rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32">
        <div className="absolute top-0 left-1/2 -z-10 h-[1000px] w-[1000px] -translate-x-1/2 rounded-full bg-indigo-50/50 blur-3xl dark:bg-indigo-950/20"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-7xl">
                Empower Your Learning <br />
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">Journey with EduFlow</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
                A modern, comprehensive learning management system designed for students, instructors, and content creators to excel in the digital age.
              </p>
              <div className="mt-10 flex items-center justify-center space-x-4">
                <Link to="/register" className="flex items-center rounded-full bg-indigo-600 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-500/40">
                  Start Learning Now <ArrowRight className="ml-2" size={20} />
                </Link>
                <Link to="/courses" className="rounded-full border border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">
                  Browse Courses
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">Everything you need to succeed</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">Powerful features designed to make learning and teaching seamless.</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Interactive Courses', desc: 'Engage with high-quality video content, interactive quizzes, and downloadable resources.', icon: Zap },
              { title: 'Progress Tracking', desc: 'Monitor your learning journey with detailed analytics and progress visualizations.', icon: Star },
              { title: 'Collaboration Tools', desc: 'Connect with peers and instructors through discussion forums and messaging.', icon: Users },
              { title: 'Role-Based Dashboards', desc: 'Tailored experiences for students, instructors, admins, and content creators.', icon: Shield },
              { title: 'Assignment Management', desc: 'Easy submission and grading workflow with real-time feedback.', icon: CheckCircle },
              { title: 'Mobile Ready', desc: 'Learn on the go with a fully responsive interface that works on any device.', icon: BookOpen },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition-all hover:shadow-xl dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                  <feature.icon size={24} />
                </div>
                <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section id="roles" className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">A role for everyone</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">EduFlow adapts to your needs, whether you are learning, teaching, or managing.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { role: 'Student', desc: 'Enroll in courses, track progress, and earn certifications.' },
              { role: 'Instructor', desc: 'Create courses, manage students, and grade assignments.' },
              { role: 'Admin', desc: 'Manage users, platform settings, and view global analytics.' },
              { role: 'Content Creator', desc: 'Develop high-quality modules and multimedia content.' },
            ].map((r, i) => (
              <div key={i} className="rounded-2xl border border-slate-100 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="mb-2 text-lg font-bold text-indigo-600 dark:text-indigo-400">{r.role}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white py-12 dark:border-slate-900 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <div className="flex items-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <BookOpen size={18} />
              </div>
              <span className="ml-2 text-lg font-bold text-slate-900 dark:text-white">EduFlow</span>
            </div>
            <div className="flex space-x-6 text-sm text-slate-500 dark:text-slate-400">
              <a href="#" className="hover:text-indigo-600">Privacy Policy</a>
              <a href="#" className="hover:text-indigo-600">Terms of Service</a>
              <a href="#" className="hover:text-indigo-600">Contact Us</a>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">© 2024 EduFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
