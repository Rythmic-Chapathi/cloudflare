'use client'

import { motion } from 'framer-motion'
import ProfileInitials from '@/components/ProfileInitials'
import { Mail, Heart } from 'lucide-react'

export default function Team() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-cream-100/30 to-warm-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-6xl mx-auto"
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mb-6"
            >
              <Heart className="w-12 h-12 text-terracotta-400 fill-terracotta-400/20" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl md:text-6xl font-medium text-warm-800 mb-4"
            >
              Our Team
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-xl text-warm-600 max-w-2xl mx-auto"
            >
              Meet the creative mind behind Peak Designs
            </motion.p>
          </div>

          {/* Team Member Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl mx-auto"
          >
            <div className="bg-white rounded-cozy-xl shadow-cozy-md p-8 md:p-12 border border-warm-200/50 overflow-hidden relative">
              {/* Decorative background element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-terracotta-100/30 to-sage-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                  {/* Profile Image */}
                  <div className="flex-shrink-0">
                    <ProfileInitials size="xl" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-medium text-warm-800 mb-2">
                      Rithwik Kothapalli
                    </h2>
                    <p className="text-xl text-terracotta-600 font-medium mb-6">
                      Founder & Creative Director
                    </p>
                    
                    <p className="text-lg text-warm-600 leading-relaxed mb-6">
                      As the sole operator of Peak Designs, I wear many hats—designer, developer, strategist, and collaborator. My role encompasses everything from initial concept development to final implementation, ensuring a cozy, personalized experience for every client.
                    </p>
                    
                    <p className="text-lg text-warm-600 leading-relaxed mb-6">
                      I specialize in creating warm, inviting designs that feel comfortable and welcoming. My approach is hands-on and thoughtful, with a focus on understanding your unique needs and translating them into digital experiences that feel just right.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-warm-200/50">
                      <a
                        href="mailto:rithwik.kothapalli@gmail.com"
                        className="inline-flex items-center space-x-2 text-terracotta-600 hover:text-terracotta-700 font-medium transition-colors"
                      >
                        <Mail className="w-5 h-5" />
                        <span>rithwik.kothapalli@gmail.com</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 text-center"
          >
            <p className="text-warm-600 italic">
              Peak Designs is a solo-run service, ensuring every project receives personal attention and care.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
