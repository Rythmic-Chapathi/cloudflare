'use client'

import { motion } from 'framer-motion'
import ProfileInitials from '@/components/ProfileInitials'
import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-cream-100/30 to-warm-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl font-medium text-warm-800 mb-6"
            >
              About Me
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center mb-8"
            >
              <ProfileInitials size="xl" />
            </motion.div>
          </div>

          {/* Content */}
          <div className="bg-white rounded-cozy-xl shadow-cozy-md p-8 md:p-12 border border-warm-200/50">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-3xl font-medium text-warm-800 mb-4">
                  Rithwik Kothapalli
                </h2>
                <p className="text-lg text-warm-600 leading-relaxed">
                  Welcome to Peak Designs! I'm Rithwik Kothapalli, the creative mind and sole operator behind this design and development service. Peak Designs represents my passion for creating warm, inviting digital experiences that feel just right.
                </p>
              </div>

              <div className="pt-6 border-t border-warm-200/50">
                <h3 className="text-2xl font-medium text-warm-800 mb-4">
                  What Peak Designs Represents
                </h3>
                <p className="text-lg text-warm-600 leading-relaxed mb-4">
                  Peak Designs is more than just a service—it's a commitment to thoughtful, personal work. As a solo-run operation, I bring a cozy, personal touch to every project, ensuring that your vision is crafted with care and attention. Every design decision, every line of code, and every interaction is thoughtfully considered to create something that feels warm and inviting.
                </p>
                <p className="text-lg text-warm-600 leading-relaxed">
                  I believe in the power of simple, clean design that feels comfortable and welcoming. My approach combines a warm aesthetic with technical care, resulting in digital experiences that are both beautiful and feel like home.
                </p>
              </div>

              <div className="pt-6 border-t border-warm-200/50">
                <h3 className="text-2xl font-medium text-warm-800 mb-4">
                  My Philosophy
                </h3>
                <p className="text-lg text-warm-600 leading-relaxed">
                  Design should feel cozy and inviting. Development should be clean and simple. The final product should make you feel at home. Whether you're a startup looking to establish your brand or an established business seeking a fresh, warm perspective, I'm here to help bring your vision to life with care and attention.
                </p>
              </div>

              <div className="pt-6 border-t border-warm-200/50">
                <p className="text-lg text-warm-600 leading-relaxed">
                  Ready to work together? Let's create something lovely. <Link href="/start-project" className="text-terracotta-600 hover:text-terracotta-700 font-medium underline decoration-2 underline-offset-2 transition-colors">Start your project</Link> and let's begin the journey.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
