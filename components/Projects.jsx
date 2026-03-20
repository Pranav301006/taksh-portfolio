'use client';
import { motion } from 'framer-motion';
import { ExternalLink, Github, BookOpen, Users, ShoppingBag } from 'lucide-react';
import styles from './Projects.module.css';

const projects = [
  {
    id: 'esmart',
    icon: <BookOpen size={22} />,
    iconColor: '#7c5cfc',
    title: 'E-Smart Learning',
    tagline: 'Learn Anything, Anytime',
    description:
      'A smart learning platform for students who miss classes. Aggregates videos from YouTube, W3Schools, and more via APIs. Features progress tracking, quizzes, and exams — all in one place.',
    tech: ['React', 'Node.js', 'YouTube API', 'Python', 'CSS'],
    gradient: 'linear-gradient(135deg, #7c5cfc, #00d4ff)',
    featured: true,
  },
  {
    id: 'classsync',
    icon: <Users size={22} />,
    iconColor: '#00d4ff',
    title: 'ClassSync',
    tagline: 'Sync Your Classroom',
    description:
      'A class management and collaboration tool that helps students and teachers stay in sync — schedules, assignments, and real-time updates all at once.',
    tech: ['React', 'Firebase', 'JavaScript', 'CSS'],
    gradient: 'linear-gradient(135deg, #00d4ff, #7c5cfc)',
    featured: false,
  },
  {
    id: 'ecommerce',
    icon: <ShoppingBag size={22} />,
    iconColor: '#ff6b9d',
    title: 'Ecommerce Site',
    tagline: 'Full-Stack Shopping',
    description:
      'A fully functional ecommerce website with product listings, cart, user authentication, and a responsive design — built from scratch.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma'],
    gradient: 'linear-gradient(135deg, #ff6b9d, #ffc94d)',
    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">Things I&apos;ve built that I&apos;m proud of.</p>
        </motion.div>

        <div className={styles.grid}>
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              className={`${styles.card} ${project.featured ? styles.cardFeatured : ''}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
            >
              {/* Gradient top bar */}
              <div className={styles.cardBar} style={{ background: project.gradient }} />

              {/* Glow on featured */}
              {project.featured && (
                <div className={styles.featuredGlow} style={{ background: project.gradient }} />
              )}

              <div className={styles.cardBody}>
                {/* Header */}
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrap} style={{ background: `${project.iconColor}18`, color: project.iconColor }}>
                    {project.icon}
                  </div>
                  {project.featured && (
                    <span className={styles.featuredBadge}>⭐ Featured</span>
                  )}
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.tagline}>{project.tagline}</p>
                <p className={styles.desc}>{project.description}</p>

                {/* Tech stack */}
                <div className={styles.tech}>
                  {project.tech.map(t => (
                    <span key={t} className={styles.techTag}>{t}</span>
                  ))}
                </div>

                {/* Actions */}
                <div className={styles.actions}>
                  <a href="#" className={`btn-outline ${styles.actionBtn}`}>
                    <Github size={15} />
                    <span>Code</span>
                  </a>
                  <a href="#" className={`btn-primary ${styles.actionBtn}`}>
                    <span>Live Demo</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
