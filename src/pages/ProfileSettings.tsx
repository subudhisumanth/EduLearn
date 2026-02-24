import React from 'react';
import { 
  User, 
  Mail, 
  Shield, 
  Bell, 
  Lock, 
  CreditCard, 
  ChevronRight,
  Camera
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const ProfileSettings = () => {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Profile & Settings</h1>
        <p className="text-slate-500">Manage your account information and preferences.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Sidebar Nav */}
        <div className="space-y-2">
          {[
            { label: 'General Info', icon: User, active: true },
            { label: 'Security', icon: Lock },
            { label: 'Notifications', icon: Bell },
            { label: 'Billing', icon: CreditCard },
          ].map((item) => (
            <button
              key={item.label}
              className={cn(
                "flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold transition-all",
                item.active 
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30" 
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              )}
            >
              <div className="flex items-center">
                <item.icon size={18} className="mr-3" />
                {item.label}
              </div>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>

        {/* Form Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-8 flex items-center space-x-6">
              <div className="relative">
                <img src={user?.avatar} alt="" className="h-24 w-24 rounded-full object-cover ring-4 ring-indigo-50 dark:ring-indigo-900/20" />
                <button className="absolute bottom-0 right-0 rounded-full bg-indigo-600 p-2 text-white shadow-lg hover:bg-indigo-700">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h3>
                <p className="text-sm text-slate-500">{user?.role} • Member since Oct 2023</p>
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      defaultValue={user?.name}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      defaultValue={user?.email}
                      className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Bio</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about yourself..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm outline-none focus:border-indigo-500 dark:border-slate-800 dark:bg-slate-800 dark:text-white"
                ></textarea>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button type="button" className="rounded-xl px-6 py-2.5 text-sm font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
                  Cancel
                </button>
                <button type="submit" className="rounded-xl bg-indigo-600 px-8 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700">
                  Save Changes
                </button>
              </div>
            </form>
          </div>

          <div className="rounded-3xl border border-red-100 bg-red-50/30 p-8 dark:border-red-900/20 dark:bg-red-900/10">
            <h3 className="text-lg font-bold text-red-600 dark:text-red-400">Danger Zone</h3>
            <p className="mt-1 text-sm text-red-500/80">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="mt-4 rounded-xl bg-red-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-red-700">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
