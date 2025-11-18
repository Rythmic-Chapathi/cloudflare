'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, Palette, Code, Coffee } from 'lucide-react'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

const highlightCards = [
  {
    icon: Palette,
    title: 'Thoughtful Design',
    description: 'Warm, inviting designs that feel like home',
    color: 'from-terracotta-400 to-terracotta-500',
  },
  {
    icon: Code,
    title: 'Clean & Simple',
    description: 'Beautiful code that works beautifully',
    color: 'from-sage-400 to-sage-500',
  },
  {
    icon: Coffee,
    title: 'Personal Touch',
    description: 'Every project crafted with care and attention',
    color: 'from-cream-500 to-cream-600',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-50 via-cream-100/50 to-warm-100 pt-24 pb-32">
        {/* Decorative Elements - soft and warm */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-200/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-sage-200/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div variants={itemVariants} className="mb-8">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'easeInOut',
                }}
                className="inline-block"
              >
                <Heart className="w-12 h-12 text-terracotta-400 fill-terracotta-400/20" />
              </motion.div>
            </motion.div>
            
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-medium text-warm-800 mb-6 text-balance leading-tight"
            >
              The Peak of{' '}
              <span className="text-terracotta-600">Web Designs</span>
            </motion.h1>
            
            <motion.p
              variants={itemVariants}
              className="text-xl md:text-2xl text-warm-600 mb-12 max-w-2xl mx-auto text-balance leading-relaxed"
            >
              Cozy, inviting digital spaces crafted with care.
              Simple, warm, and thoughtfully made.
            </motion.p>
            
            <motion.div variants={itemVariants}>
              <Link
                href="/start-project"
                className="inline-flex items-center space-x-2 bg-terracotta-500 hover:bg-terracotta-600 text-white px-8 py-4 rounded-cozy-lg font-medium text-lg shadow-cozy-md hover:shadow-cozy-lg transform hover:scale-[1.02] transition-all duration-300"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-cream-50/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-medium text-warm-800 mb-4">
              What I Offer
            </h2>
            <p className="text-xl text-warm-600 max-w-2xl mx-auto leading-relaxed">
              Simple, thoughtful services tailored just for you
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {highlightCards.map((card, index) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="bg-white p-8 rounded-cozy-lg border border-warm-200/50 shadow-cozy hover:shadow-cozy-md transition-all duration-300"
                >
                  <div className={`w-14 h-14 rounded-cozy bg-gradient-to-br ${card.color} flex items-center justify-center mb-6 shadow-cozy`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-medium text-warm-800 mb-3">
                    {card.title}
                  </h3>
                  <p className="text-warm-600 leading-relaxed">
                    {card.description}
                  </p>
                </motion.div>
              )
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 text-terracotta-600 hover:text-terracotta-700 font-medium text-lg transition-colors"
            >
              <span>View All Services</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-terracotta-500 to-terracotta-600">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center text-white"
          >
            <h2 className="text-4xl md:text-5xl font-medium mb-6">
              Ready to create something lovely?
            </h2>
            <p className="text-xl mb-8 text-terracotta-50 leading-relaxed">
              Let's work together and bring your vision to life with care and attention.
            </p>
            <Link
              href="/start-project"
              className="inline-flex items-center space-x-2 bg-white text-terracotta-600 px-8 py-4 rounded-cozy-lg font-medium text-lg shadow-cozy-lg hover:shadow-cozy-lg transform hover:scale-[1.02] transition-all duration-300"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
