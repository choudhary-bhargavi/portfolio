import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiDatabase, FiTrendingUp } from 'react-icons/fi';
import { FaBrain } from 'react-icons/fa';

const About: React.FC = () => {
  const highlights = [
    { icon: FiCode, title: 'Full-Stack Development', desc: 'React, TypeScript, Node.js expertise' },
    { icon: FaBrain, title: 'AI/ML Engineering', desc: 'TensorFlow, Neural Networks, Deep Learning' },
    { icon: FiDatabase, title: 'Data Science', desc: 'Python, Pandas, Scikit-learn, Analytics' },
    { icon: FiTrendingUp, title: 'Performance Optimization', desc: '20% faster load times, 99% accuracy' },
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

  const itemVariants = {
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
    <section id="about" className="py-20 bg-white dark:bg-gray-900 relative">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-br from-accent/20 to-blue-500/20 rounded-2xl mx-auto relative overflow-hidden">
                <div className="absolute inset-4 bg-gradient-to-br from-accent/10 to-blue-500/10 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-accent to-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="font-orbitron text-white text-2xl font-bold">BC</span>
                    </div>
                    <p className="font-orbitron text-accent font-semibold">AI Innovator</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              I'm a passionate <span className="text-accent font-semibold">Computer Science Engineering</span> student 
              at College of Engineering Roorkee, specializing in AI-driven innovation and scalable web solutions.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              With hands-on experience at <span className="text-accent font-semibold">IIT Roorkee</span> and 
              <span className="text-accent font-semibold"> Microsoft</span>, I've fine-tuned transformer-based models, 
              built scalable backend systems, and optimized React applications for enhanced user experiences.
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              My expertise spans from achieving <span className="text-accent font-semibold">99% accuracy</span> in 
              AI models to reducing page load times by <span className="text-accent font-semibold">20%</span>, 
              always focusing on practical, impactful solutions.
            </p>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {highlights.map(({ icon: Icon, title, desc }, index) => (
            <motion.div
              key={title}
              variants={itemVariants}
              className="group p-6 bg-gray-50 dark:bg-gray-800 rounded-xl hover:bg-accent/5 dark:hover:bg-accent/5 transition-all duration-300 border border-transparent hover:border-accent/20"
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-blue-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Icon className="text-white" size={24} />
              </div>
              <h3 className="font-orbitron font-semibold text-gray-800 dark:text-white mb-2">{title}</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;