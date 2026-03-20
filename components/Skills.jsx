'use client';
import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const skillGroups = [
  {
    label: 'Languages',
    color: '#7c5cfc',
    skills: [
      { name: 'Python', emoji: '🐍' },
      { name: 'JavaScript', emoji: '⚡' },
    ],
  },
  {
    label: 'Frontend',
    color: '#00d4ff',
    skills: [
      { name: 'React', emoji: '⚛️' },
      { name: 'Next.js', emoji: '▲' },
      { name: 'HTML5', emoji: '🌐' },
      { name: 'CSS3', emoji: '🎨' },
    ],
  },
  {
    label: 'Design',
    color: '#ff6b9d',
    skills: [
      { name: 'Figma', emoji: '✏️' },
      { name: 'UI/UX', emoji: '🖌️' },
      { name: 'Prototyping', emoji: '📐' },
    ],
  },
  {
    label: 'Tools & More',
    color: '#ffc94d',
    skills: [
      { name: 'Web Development', emoji: '🚀' },
      { name: 'Responsive Design', emoji: '📱' },
      { name: 'Git', emoji: '🔧' },
      { name: 'Debugging', emoji: '🐛' },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.section}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">What I Know</span>
          <h2 className="section-title">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">Technologies and tools I work with.</p>
        </motion.div>

        <div className={styles.groups}>
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              className={styles.group}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
            >
              <div className={styles.groupHeader}>
                <div className={styles.groupDot} style={{ background: group.color }} />
                <span className={styles.groupLabel} style={{ color: group.color }}>{group.label}</span>
              </div>
              <div className={styles.pills}>
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    className={styles.pill}
                    style={{ '--pill-color': group.color }}
                    whileHover={{ scale: 1.06, y: -3 }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: gi * 0.1 + si * 0.06 }}
                  >
                    <span className={styles.pillEmoji}>{skill.emoji}</span>
                    <span className={styles.pillName}>{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
