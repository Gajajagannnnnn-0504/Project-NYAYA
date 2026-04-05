'use client';

import Link from 'next/link';
import { Shield, Brain, Users, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-24 py-14 bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Hero Section */}
      <section className="text-center flex flex-col items-center gap-8 mt-10">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-slate-200 bg-white shadow-sm text-sm animate-fade-in-up">
          <Sparkles size={16} className="text-amber-500" />
          <span className="text-slate-600">Powered by</span>
          <span className="font-semibold text-slate-900">
            Gemini AI 1.5
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight px-4">
          Legal Assistance <br className="hidden sm:block" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 via-indigo-600 to-slate-800">
            Reimagined
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed px-4">
          A secure, AI-powered legal platform connecting clients and professionals.
          Get guidance, manage cases, and predict outcomes with confidence.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-700 hover:bg-indigo-800 text-white font-semibold px-8 py-4 transition shadow-lg"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 font-semibold px-8 py-4 transition"
          >
            Sign In
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-sm text-slate-600">
          {[
            'End-to-End Encrypted',
            'Role-Based Access',
            'AI-Powered Insights',
          ].map((text) => (
            <div key={text} className="flex items-center gap-2">
              <CheckCircle size={16} className="text-emerald-600" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-2">
        <FeatureCard
          icon={<Brain size={30} className="text-indigo-700" />}
          title="AI Case Prediction"
          desc="Upload case documents and let our AI analyze facts to estimate outcomes with structured legal reasoning."
        />
        <FeatureCard
          icon={<Shield size={30} className="text-slate-800" />}
          title="Secure Client–Lawyer Linking"
          desc="Private, encrypted connections ensure confidentiality and strict data isolation at every stage."
        />
        <FeatureCard
          icon={<Users size={30} className="text-indigo-600" />}
          title="Role-Based Portals"
          desc="Purpose-built dashboards for clients and lawyers to collaborate efficiently and securely."
        />
      </section>

      {/* How It Works */}
      <section className="rounded-3xl border border-slate-200 bg-white px-8 md:px-14 py-14 shadow-sm">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-slate-900">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <StepCard number="1" title="Sign Up" description="Create a secure client or lawyer account" />
          <StepCard number="2" title="Connect" description="Find and connect with verified legal professionals" />
          <StepCard number="3" title="Collaborate" description="Share documents and communicate securely" />
          <StepCard number="4" title="Predict" description="Receive AI-powered outcome analysis" />
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center py-16">
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
          Ready to get started?
        </h3>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
          Join NYAYA and experience a smarter, more secure approach to legal assistance.
        </p>

        <Link
          href="/register"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold px-10 py-4 transition shadow-lg"
        >
          Create Free Account
          <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}

/* ---------------- Components ---------------- */

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-md transition">
      <div className="w-fit p-4 rounded-xl bg-slate-100 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-full bg-indigo-700 text-white flex items-center justify-center font-bold text-lg mb-4">
        {number}
      </div>
      <h4 className="font-semibold text-lg mb-2 text-slate-900">{title}</h4>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
