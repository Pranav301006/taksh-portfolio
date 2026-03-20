'use client';
import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Gamepad2, Zap } from 'lucide-react';
import styles from './About.module.css';

const personalityCards = [
  { icon: <GraduationCap size={20} />, title: 'Education', desc: 'BTech in AI – 2nd Year', color: '#7c5cfc' },
  { icon: <MapPin size={20} />, title: 'Location', desc: 'Bhopal • From Punjab', color: '#00d4ff' },
  { icon: <Gamepad2 size={20} />, title: 'Hobbies', desc: 'Online Gaming & Random Plans', color: '#ff6b9d' },
  { icon: <Zap size={20} />, title: 'Passion', desc: 'Building & Designing Cool Stuff', color: '#ffc94d' },
];

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Who Am I</span>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">A little peek into the human behind the code.</p>
        </motion.div>

        <div className={styles.grid}>
          {/* Bio Card */}
          <motion.div
            className={`glass-card ${styles.bioCard}`}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <div className={styles.bioGlow} />
            <h3 className={styles.bioTitle}>
              Hey! I&apos;m <span className="gradient-text">Taksh</span> 👋
            </h3>
            <p className={styles.bioPara}>
              I&apos;m a <strong>2nd year BTech AI student</strong> currently based in Bhopal (originally from Punjab 🌾). 
              I&apos;m passionate about blending technology and design to create experiences that actually feel good to use.
            </p>
            <p className={styles.bioPara}>
              When I&apos;m not pushing pixels or debugging React apps, you&apos;ll catch me deep in an online game or 
              spontaneously planning random trips/adventures with zero notice — it&apos;s kind of my thing. 😄
            </p>
            <p className={styles.bioPara}>
              I believe the best tech is the kind that <em>feels invisible</em> — intuitive, beautiful, and just works.
            </p>

            <div className={styles.bioTags}>
              {['Python', 'React', 'Figma', 'UI/UX', 'Next.js', 'HTML/CSS'].map(t => (
                <span key={t} className={styles.bioTag}>{t}</span>
              ))}
            </div>
          </motion.div>

          {/* Personality Cards */}
          <div className={styles.cards}>
            {personalityCards.map((card, i) => (
              <motion.div
                key={card.title}
                className={`glass-card ${styles.card}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className={styles.cardIcon} style={{ color: card.color, background: `${card.color}18` }}>
                  {card.icon}
                </div>
                <div>
                  <p className={styles.cardTitle}>{card.title}</p>
                  <p className={styles.cardDesc}>{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
