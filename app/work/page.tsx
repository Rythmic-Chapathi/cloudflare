'use client'

import { motion } from 'framer-motion'
import { Image as ImageIcon, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const placeholderProjects = [
  {
    id: 1,
    title: 'Project Coming Soon',
    category: 'Web Design',
    description: 'An exciting new project is in the works. Check back soon to see the results!',
  },
  {
    id: 2,
    title: 'Project Coming Soon',
    category: 'Branding',
    description: 'A fresh brand identity project that will showcase thoughtful design.',
  },
  {
    id: 3,
    title: 'Project Coming Soon',
    category: 'UI/UX',
    description: 'A cozy user experience design that prioritizes comfort and ease.',
  },
  {
    id: 4,
    title: 'Project Coming Soon',
    category: 'Web Development',
    description: 'A warm, inviting website built with care and attention to detail.',
  },
  {
    id: 5,
    title: 'Project Coming Soon',
    category: 'Design System',
    description: 'A thoughtful design system ensuring consistency and warmth.',
  },
  {
    id: 6,
    title: 'Project Coming Soon',
    category: 'Full Stack',
    description: 'A complete digital solution crafted from concept to completion.',
  },
]

export default function Work() {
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
            Our Work
          </h1>
          <p className="text-xl text-warm-600 max-w-2xl mx-auto leading-relaxed">
            Showcasing our portfolio of thoughtfully crafted projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {placeholderProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white rounded-cozy-lg border border-warm-200/50 shadow-cozy hover:shadow-cozy-md transition-all duration-300 overflow-hidden group"
            >
              {/* Placeholder Image */}
              <div className="relative h-64 bg-gradient-to-br from-cream-200 via-terracotta-100 to-sage-100 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-terracotta-400/10 to-sage-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <ImageIcon className="w-16 h-16 text-warm-300 relative z-10" />
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-terracotta-50 text-terracotta-700 text-sm font-medium rounded-cozy mb-3">
                  {project.category}
                </span>
                <h3 className="text-2xl font-medium text-warm-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-warm-600 leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex items-center text-terracotta-600 font-medium text-sm group-hover:gap-2 transition-all">
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="bg-white rounded-cozy-xl p-12 border border-warm-200/50 shadow-cozy-md max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-medium text-warm-800 mb-4">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-warm-600 mb-8 leading-relaxed">
              Let's work together to create something lovely
            </p>
            <Link
              href="/start-project"
              className="inline-flex items-center space-x-2 bg-terracotta-500 hover:bg-terracotta-600 text-white px-8 py-4 rounded-cozy-lg font-medium text-lg shadow-cozy-md hover:shadow-cozy-lg transform hover:scale-[1.02] transition-all duration-300"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
