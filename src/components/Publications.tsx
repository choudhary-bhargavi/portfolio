import React from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiUsers, FiCalendar, FiExternalLink } from 'react-icons/fi';

const Publications: React.FC = () => {
  const publications = [
    {
      title: 'Predictive Modeling for Breast Cancer Diagnosis and Prognosis',
      conference: 'IC3SE 2024 - International Conference on Computer Science and Software Engineering',
      authors: 'Bhargavi Choudhary, Co-authors',
      year: '2024',
      description: 'Advanced machine learning approaches for early detection and prognosis prediction in breast cancer using deep learning and statistical modeling techniques.',
      tags: ['Machine Learning', 'Healthcare', 'Deep Learning', 'Medical AI'],
      status: 'Published',
      link: '#', // Replace with actual publication link
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="publications" className="py-20 bg-gray-50 dark:bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Research <span className="gradient-text">Publications</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
            Contributing to the advancement of AI and machine learning through research publications
          </p>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {publications.map((publication, index) => (
            <motion.div
              key={publication.title}
              variants={cardVariants}
              className="group mb-8"
            >
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-200 dark:border-gray-700 hover:border-accent/30 relative overflow-hidden">
                
                {/* Status badge */}
                <div className="flex justify-between items-start mb-6">
                  <span className="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400 px-3 py-1 rounded-full text-xs font-medium">
                    {publication.status}
                  </span>
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-br from-accent to-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                  >
                    <FiFileText className="text-white" size={24} />
                  </motion.div>
                </div>

                {/* Publication title */}
                <h3 className="font-orbitron text-xl md:text-2xl font-semibold text-gray-800 dark:text-white mb-4 group-hover:text-accent transition-colors duration-300 leading-tight">
                  {publication.title}
                </h3>

                {/* Conference */}
                <p className="text-accent font-medium mb-4">
                  {publication.conference}
                </p>

                {/* Authors and year */}
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-2">
                    <FiUsers size={16} />
                    <span>{publication.authors}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FiCalendar size={16} />
                    <span>{publication.year}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  {publication.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {publication.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action button */}
                <motion.a
                  href={publication.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 bg-accent hover:bg-accent/80 text-primary font-semibold px-6 py-3 rounded-full transition-all duration-300"
                  whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 255, 255, 0.5)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiExternalLink size={16} />
                  <span>View Publication</span>
                </motion.a>

                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-accent/5 to-blue-500/5 rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700" />
                
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r from-accent/20 to-blue-500/20" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Research interests section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-accent/10 via-blue-500/10 to-accent/10 rounded-2xl p-8 text-center">
            <h3 className="font-orbitron text-2xl font-semibold text-gray-800 dark:text-white mb-6">
              Research Interests
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {[
                'Machine Learning',
                'Deep Learning', 
                'Computer Vision',
                'Natural Language Processing',
                'Healthcare AI',
                'Predictive Modeling',
                'Neural Networks',
                'Data Analytics'
              ].map((interest) => (
                <motion.span
                  key={interest}
                  className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700 hover:border-accent/30"
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Interested in collaborating on research projects?
          </p>
          <motion.button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-accent hover:bg-accent/80 text-primary font-semibold px-8 py-4 rounded-full transition-all duration-300"
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0, 255, 255, 0.5)' }}
            whileTap={{ scale: 0.95 }}
          >
            Let's Collaborate
          </motion.button>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-24 h-24 border-2 border-accent/10 rounded-lg"
            style={{
              left: `${5 + (i * 15)}%`,
              top: `${10 + (i % 4) * 25}%`,
              transform: `rotate(${i * 15}deg)`,
            }}
            animate={{
              rotate: [i * 15, i * 15 + 360],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </section>
  );
};

export default Publications;