'use client'

import { motion } from 'framer-motion'
import { Palette, Code, Smartphone, Brush, Layers, Coffee } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    icon: Palette,
    title: 'Web Design',
    description: 'Warm, inviting web designs that reflect your unique personality. From concept to beautiful mockups.',
    color: 'from-terracotta-400 to-terracotta-500',
  },
  {
    icon: Code,
    title: 'Web Development',
    description: 'Clean, simple websites built with care. Fast, reliable, and thoughtfully crafted.',
    color: 'from-sage-400 to-sage-500',
  },
  {
    icon: Smartphone,
    title: 'UI/UX Design',
    description: 'Cozy, intuitive interfaces that feel natural and welcoming. Designed with your users in mind.',
    color: 'from-terracotta-400 to-sage-400',
  },
  {
    icon: Brush,
    title: 'Branding',
    description: 'Complete brand identity that feels authentic and warm. Logos, colors, and guidelines that tell your story.',
    color: 'from-cream-500 to-terracotta-400',
  },
  {
    icon: Layers,
    title: 'Design Systems',
    description: 'Thoughtful design systems that ensure consistency and feel cohesive across all touchpoints.',
    color: 'from-sage-500 to-sage-600',
  },
  {
    icon: Coffee,
    title: 'Consultation',
    description: 'Friendly guidance to help you make thoughtful decisions about your digital presence.',
    color: 'from-cream-600 to-warm-500',
  },
]

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-cream-100/30 to-warm-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-medium text-warm-800 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-warm-600 max-w-2xl mx-auto leading-relaxed">
            Simple, thoughtful services tailored just for you
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="bg-white p-8 rounded-cozy-lg border border-warm-200/50 shadow-cozy hover:shadow-cozy-md transition-all duration-300 relative overflow-hidden group"
              >
                {/* Decorative gradient on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-cozy-lg`} />
                
                <div className="relative z-10">
                  <div className={`w-16 h-16 rounded-cozy bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-cozy`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-medium text-warm-800 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-warm-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-br from-terracotta-500 to-terracotta-600 rounded-cozy-xl p-12 text-white max-w-4xl mx-auto shadow-cozy-lg">
            <h2 className="text-3xl md:text-4xl font-medium mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-terracotta-50 mb-8 leading-relaxed">
              Let's discuss how we can bring your vision to life
            </p>
            <Link
              href="/start-project"
              className="inline-flex items-center space-x-2 bg-white text-terracotta-600 px-8 py-4 rounded-cozy-lg font-medium text-lg shadow-cozy-lg hover:shadow-cozy-lg transform hover:scale-[1.02] transition-all duration-300"
            >
              <span>Start Your Project</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
