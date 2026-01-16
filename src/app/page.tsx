import Link from 'next/link';
import { Button } from '@/components/ui';
import { Activity, Users, Zap, Shield } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 rounded-full mb-8">
            <Activity className="h-4 w-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
              Real-time Status Updates
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            Know Your Team's Status
            <br />
            <span className="text-primary-600">In Real-Time</span>
          </h1>

          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
            A simple, beautiful way to share your availability with your team.
            Set your status, add a custom message, and stay connected.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Everything you need to stay connected
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Real-Time Updates
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Status changes are instantly visible to your entire team without refreshing.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Team Overview
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                See everyone's status at a glance with our beautiful card-based team view.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Secure & Private
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Your data is protected with enterprise-grade security and authentication.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Status Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Express Yourself
          </h2>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              { emoji: '🟢', label: 'Online', color: 'bg-green-500' },
              { emoji: '🔴', label: 'Busy', color: 'bg-red-500' },
              { emoji: '🟡', label: 'In a Meeting', color: 'bg-yellow-500' },
              { emoji: '🔵', label: 'Remote', color: 'bg-blue-500' },
              { emoji: '⛔', label: 'Do Not Disturb', color: 'bg-red-700' },
            ].map((status) => (
              <div
                key={status.label}
                className="flex items-center gap-3 px-5 py-3 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700"
              >
                <div className={`w-3 h-3 rounded-full ${status.color}`} />
                <span className="text-lg">{status.emoji}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {status.label}
                </span>
              </div>
            ))}
          </div>

          <p className="mt-8 text-gray-600 dark:text-gray-300">
            Plus custom messages like "Lunch until 2 PM" or "Deep work - back at 4"
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 dark:text-gray-400">
            Built with Next.js, Supabase, and Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}
