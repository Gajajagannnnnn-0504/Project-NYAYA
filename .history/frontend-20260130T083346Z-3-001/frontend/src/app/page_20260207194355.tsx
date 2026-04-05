'use client';

import Link from 'next/link';
import { Shield, Brain, Users, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col gap-20 py-12 bg-gradient-to-b from-slate-50 via-white to-slate-100">

      {/* Hero Section */}
      <section className="text-center flex flex-col items-center gap-8 mt-10 perspective-1000">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-sm
          bg-white/70 backdrop-blur-md border border-slate-200
          shadow-lg hover:shadow-xl transition transform hover:-translate-y-1">
          <Sparkles size={16} className="text-amber-500" />
          <span className="text-slate-600">Powered by</span>
          <span className="font-semibold bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-amber-500">
            Gemini AI 1.5
          </span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight px-4
          bg-clip-text text-transparent bg-gradient-to-r
          from-indigo-800 via-indigo-600 to-slate-900
          drop-shadow-[0_15px_40px_rgba(79,70,229,0.35)]">
          Legal Assistance <br className="hidden sm:block" /> Reimagined.
        </h1>

        {/* Subheading */}
        <p className="text-base md:text-lg text-slate-600 max-w-2xl leading-relaxed px-4">
          The secure, AI-powered platform bridging the gap between clients and legal professionals.
          Get instant guidance, manage cases, and predict outcomes with precision.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold
              bg-gradient-to-br from-indigo-700 to-indigo-900 text-white
              shadow-[0_20px_50px_rgba(79,70,229,0.45)]
              hover:shadow-[0_30px_80px_rgba(79,70,229,0.6)]
              transform transition hover:-translate-y-1"
          >
            Get Started
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/login"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold
              border border-slate-300 bg-white text-slate-700
              hover:bg-slate-100 hover:shadow-xl
              transform transition hover:-translate-y-1"
          >
            Sign In
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-slate-600">
          {['End-to-End Encrypted', 'Role-Based Access', 'AI-Powered Insights'].map(text => (
            <div
              key={text}
              className="flex items-center gap-2 px-4 py-2 rounded-xl
                bg-white shadow-md hover:shadow-lg
                transform transition hover:-translate-y-1"
            >
              <CheckCircle size={16} className="text-emerald-600" />
              <span>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 perspective-1000">
        <FeatureCard
          icon={<Brain size={32} className="text-indigo-700" />}
          title="AI Case Prediction"
          desc="Upload case documents and let our Gemini-powered engine analyze facts to predict win probability with detailed advisory opinions."
        />
        <FeatureCard
          icon={<Shield size={32} className="text-slate-800" />}
          title="Secure Client-Lawyer Linking"
          desc="Establish a private, encrypted connection between Client and Lawyer. Your data is strictly isolated and protected."
        />
        <FeatureCard
          icon={<Users size={32} className="text-indigo-600" />}
          title="Role-Based Portals"
          desc="Dedicated dashboards for Clients to seek help and Lawyers to manage their caseload efficiently with intelligent tools."
        />
      </section>

      {/* How It Works */}
      <section className="p-8 md:p-12 rounded-3xl
        bg-white/70 backdrop-blur-xl border border-slate-200
        shadow-[0_30px_90px_rgba(0,0,0,0.12)]
        transform transition hover:shadow-[0_40px_120px_rgba(0,0,0,0.18)]">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10
          bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-amber-500">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StepCard number="1" title="Sign Up" description="Register as a client or lawyer with secure credentials" />
          <StepCard number="2" title="Connect" description="Clients can browse and connect with verified lawyers" />
          <StepCard number="3" title="Collaborate" description="Share case details, documents, and communicate securely" />
          <StepCard number="4" title="Predict" description="Get AI-powered case outcome predictions based on uploaded documents" />
        </div>
      </section>

      {/* Footer CTA */}
      <section className="text-center py-12">
        <h3 className="text-2xl md:text-3xl font-bold mb-4 text-slate-900">
          Ready to get started?
        </h3>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto">
          Join LegalAI today and experience the future of legal assistance.
        </p>
        <Link
          href="/register"
          className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-semibold
            bg-gradient-to-br from-slate-900 to-slate-800 text-white
            shadow-[0_20px_60px_rgba(15,23,42,0.45)]
            hover:shadow-[0_30px_90px_rgba(15,23,42,0.65)]
            transform transition hover:-translate-y-1"
        >
          Create Free Account
          <ArrowRight size={20} />
        </Link>
      </section>
    </div>
  );
}

/* ---------------- Cards ---------------- */

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="card group transform-gpu transition duration-500
      hover:-translate-y-3 hover:rotate-x-6 hover:rotate-y-3
      hover:shadow-[0_40px_100px_rgba(0,0,0,0.18)]">
      <div className="bg-slate-100 w-fit p-4 rounded-xl border border-slate-200 mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{desc}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex flex-col items-center text-center transform transition hover:-translate-y-2 hover:scale-105">
      <div className="w-12 h-12 rounded-full
        bg-gradient-to-br from-indigo-700 to-amber-500
        text-white font-bold text-xl mb-4
        shadow-[0_10px_30px_rgba(79,70,229,0.45)]">
        {number}
      </div>
      <h4 className="font-bold text-lg mb-2 text-slate-900">{title}</h4>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
