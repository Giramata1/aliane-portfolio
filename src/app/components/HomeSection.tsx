"use client";

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, Download, MapPin, Code2, Mail } from 'lucide-react';

const ProfessionalHeroSection = () => {
  const stats = [
    { number: '4+', label: 'Projects built' },
    { number: 'Year 2', label: 'IT at university' },
    { number: '1', label: 'Certification' }
  ];

  const expertise = ['React & Next.js & Tailwind CSS', 'java & JavaScript', 'Firebase', 'Responsive design'];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800"
    >
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-blue-400/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-blue-400/10 border border-blue-400/30 rounded-full px-4 py-2">
              <Code2 size={16} className="text-blue-400" />
              <span className="text-blue-400 font-medium text-sm">Software developer · Year 2 IT student</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight">
                MUGENI
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                  Giramata Aliane
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-gray-300 font-light">
                I build fast, friendly web apps with React and Next.js.
              </p>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
              Dedicated software developer with hands-on experience in web development and modern
              frontend technologies. I care about clean, efficient code, responsive design and
              interfaces people enjoy using, with practical experience in authentication systems,
              API integration and database management.
            </p>

            <div className="flex flex-wrap gap-3">
              {expertise.map((skill, index) => (
                <span
                  key={skill}
                  className={`px-4 py-2 border rounded-full text-sm ${
                    index % 2 === 0
                      ? 'bg-blue-400/10 border-blue-400/30 text-blue-300'
                      : 'bg-white/5 border-white/10 text-gray-300'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-blue-400" />
                <span>Kacyiru, Kigali, Rwanda</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span>Open to opportunities</span>
              </div>
              <a href="mailto:amugenigiramata@gmail.com" className="flex items-center space-x-2 hover:text-white transition-colors">
                <Mail size={16} className="text-blue-400" />
                <span>amugenigiramata@gmail.com</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#projects"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-blue-400/25 transition-all duration-300"
              >
                View my work
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/Aliane_Giramata_Resume.pdf"
                download="Mugeni_Giramata_Aliane_Resume.pdf"
                className="group inline-flex items-center justify-center px-8 py-4 border-2 border-blue-400/30 text-white font-semibold rounded-xl hover:bg-blue-400/10 hover:border-blue-400/50 transition-all duration-300"
              >
                <Download size={18} className="mr-2 group-hover:translate-y-1 transition-transform" />
                Download resume
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center space-y-8"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl blur-2xl opacity-20 scale-105"></div>
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 p-2 rounded-3xl backdrop-blur-sm border border-blue-400/20">
                <Image
                  src="/images/aliane-portrait.jpg"
                  alt="MUGENI Giramata Aliane, software developer"
                  width={641}
                  height={840}
                  className="rounded-2xl w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center p-4 rounded-xl border bg-white/5 border-white/10">
                  <div className="text-2xl font-bold mb-1 text-white">{stat.number}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="text-center text-sm text-gray-400 bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <span className="font-medium text-white">Rwanda Polytechnic, Musanze College</span>
              <span className="text-blue-400 ml-2">Year 2, Information Technology</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionalHeroSection;
