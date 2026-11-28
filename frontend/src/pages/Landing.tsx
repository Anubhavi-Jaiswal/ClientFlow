import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Sparkles, Activity, Share2, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Header */}
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900">ClientFlow</span>
          </Link>
          <div className="flex items-center gap-4">
            <a
              href="#how-it-works"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 hidden sm:inline"
            >
              How It Works
            </a>
            <Link
              to="/login"
              className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Open Demo App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              Built for Freelancers & Agencies
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 leading-tight">
              Claude plans it.{' '}
              <span className="text-indigo-600">ClientFlow keeps it running.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Turn your Claude conversations into projects your clients can actually track.
              Organize milestones, manage tasks, and share live progress links without the back-and-forth.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
              >
                Open Demo App
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                See How It Works
              </a>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="how-it-works" className="py-20 bg-gray-50 border-t border-gray-100 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 className="text-3xl font-bold text-gray-900">
                Everything you need to deliver on time
              </h2>
              <p className="mt-3 text-gray-600 max-w-xl mx-auto">
                Bridge the gap between AI-assisted project planning and crystal-clear client communication.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5">
                  <Sparkles className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Claude-Powered Creation
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Scope out deliverables, milestones, and timelines in Claude, then structure them into actionable ClientFlow projects in seconds.
                </p>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5">
                  <Activity className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Live Project Tracking
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Track every milestone and task with clear statuses, priorities, and deadlines. Watch completion percentages update automatically.
                </p>
              </div>

              <div className="bg-white p-7 rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center mb-5">
                  <Share2 className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Client Sharing
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Send a clean, read-only progress link to your client. No login required for them—just instant visibility into what is done and what is next.
                </p>
              </div>
            </div>

            {/* Bottom Callout */}
            <div className="mt-16 bg-indigo-600 rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold">Ready to try ClientFlow?</h3>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-indigo-100 text-sm">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Pre-loaded demo projects
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Public share links
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Instant milestone tracking
                  </span>
                </div>
              </div>
              <Link
                to="/login"
                className="flex-shrink-0 px-6 py-3 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors"
              >
                Open Demo App
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-indigo-600" />
            <span className="font-semibold text-gray-900">ClientFlow</span>
            <span>– Project Delivery for Freelancers</span>
          </div>
          <p>&copy; {new Date().getFullYear()} ClientFlow. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
