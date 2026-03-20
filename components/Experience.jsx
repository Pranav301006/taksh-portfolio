'use client';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import styles from './Experience.module.css';

const achievements = [
  'Built responsive websites using HTML, CSS, and JavaScript, Figma, React',
  'Learned real-world debugging and client requirement management',
  'Improved UI/UX of existing pages — making them cleaner and more intuitive',
  'Collaborated with team members on small cross-functional projects',
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Journey</span>
          <h2 className="section-title">
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-subtitle">My professional journey so far.</p>
        </motion.div>

        <div className={styles.timeline}>
          {/* Timeline line */}
          <div className={styles.line}>
            <motion.div
              className={styles.lineProgress}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />
          </div>

          {/* Experience Card */}
          <motion.div
            className={styles.item}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.dot}>
              <Briefcase size={14} />
            </div>

            <div className={`glass-card ${styles.card}`}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.role}>Web Development Intern</h3>
                  <p className={styles.company}>Internship Experience</p>
                </div>
                <div className={styles.badge}>
                  <Calendar size={12} />
                  <span>Internship</span>
                </div>
              </div>

              <div className={styles.achievements}>
                {achievements.map((a, i) => (
                  <motion.div
                    key={i}
                    className={styles.achievement}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <CheckCircle2 size={15} className={styles.checkIcon} />
                    <span>{a}</span>
                  </motion.div>
                ))}
              </div>

              <div className={styles.tags}>
                {['HTML', 'CSS', 'JavaScript', 'React', 'Figma', 'UI/UX'].map(t => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education item */}
          <motion.div
            className={styles.item}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={`${styles.dot} ${styles.dotEdu}`}>
              🎓
            </div>
            <div className={`glass-card ${styles.card}`}>
              <div className={styles.cardTop}>
                <div>
                  <h3 className={styles.role}>B.Tech – Artificial Intelligence</h3>
                  <p className={styles.company}>2nd Year • Currently Pursuing</p>
                </div>
                <div className={`${styles.badge} ${styles.badgeEdu}`}>
                  <span>2023 – Present</span>
                </div>
              </div>
              <p className={styles.eduDesc}>
                Studying core AI concepts, machine learning, data structures, and building projects that 
                bridge the gap between AI and real-world web applications.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
