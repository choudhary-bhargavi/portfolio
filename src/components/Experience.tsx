import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin, FiTrendingUp, FiCode, FiUsers } from 'react-icons/fi';

const Experience: React.FC = () => {
  const experiences = [
    {
      title: 'Intern',
      company: 'IIT Roorkee',
      period: 'Jun 2024 – Aug 2024',
      location: 'Roorkee, India',
      achievements: [
        'Fine-tuned transformer-based AI models for text-to-audio and audio-to-video synthesis',
        'Improved media generation quality by 15% through advanced model optimization',
        'Built scalable backend pipeline in TypeScript & Node.js',
        'Successfully handled 1,000+ API calls/day with robust architecture',
      ],
      icon: FiTrendingUp,
      color: '#FF6B6B',
    },
    {
      title: 'Web Developer Intern',
      company: 'Microsoft',
      period: 'Feb 2023 – Apr 2023',
      location: 'Remote',
      achievements: [
        'Built and optimized 5+ React & TypeScript components',
        'Developed internal analytics dashboard for enhanced data visualization',
        'Reduced page load time by 20% through performance optimization',
        'Improved UX for 500+ internal users with responsive design',
      ],
      icon: FiCode,
      color: '#4ECDC4',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section id="experience" className="py-20 bg-white dark:bg-gray-900 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-blue-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-accent via-blue-500 to-accent opacity-30"></div>

          <motion.div
            className="space-y-12"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-accent rounded-full border-4 border-white dark:border-gray-900 z-10"></div>

                {/* Content card */}
                <div className={`w-full md:w-5/12 ml-20 md:ml-0 ${index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                  <motion.div
                    className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-transparent hover:border-accent/20"
                    whileHover={{ y: -5, scale: 1.02 }}
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <div 
                        className="w-12 h-12 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${exp.color}20` }}
                      >
                        <exp.icon size={24} style={{ color: exp.color }} />
                      </div>
                      <div>
                        <h3 className="font-orbitron text-xl font-semibold text-gray-800 dark:text-white">
                          {exp.title}
                        </h3>
                        <p className="text-accent font-medium">{exp.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-1">
                        <FiCalendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <FiMapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>

                    <ul className="space-y-3">
                      {exp.achievements.map((achievement, achievementIndex) => (
                        <motion.li
                          key={achievementIndex}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: achievementIndex * 0.1 }}
                          viewport={{ once: true }}
                          className="flex items-start space-x-2 text-gray-600 dark:text-gray-300"
                        >
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-sm leading-relaxed">{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Education Section */}
        <motion.div
          className="mt-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="font-orbitron text-2xl font-semibold text-center text-gray-800 dark:text-white mb-8">
            Education
          </h3>
          <div className="bg-gradient-to-r from-accent/10 via-blue-500/10 to-accent/10 rounded-2xl p-8 text-center">
            <div className="max-w-3xl mx-auto">
              <h4 className="font-orbitron text-xl font-semibold text-gray-800 dark:text-white mb-2">
                B.Tech in Computer Science & Engineering
              </h4>
              <p className="text-accent font-medium mb-4">College of Engineering Roorkee</p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Expected Graduation: June 2026</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['AI', 'Machine Learning', 'Data Structures & Algorithms', 'Web Development'].map((course) => (
                  <span
                    key={course}
                    className="bg-accent/20 text-accent px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;