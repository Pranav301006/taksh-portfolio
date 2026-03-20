'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import styles from './Hero.module.css';

const roles = ['AI Student', 'React Developer', 'UI/UX Designer', 'Gamer 🎮', 'Web Developer'];

export default function Hero() {
  const roleRef = useRef(null);
  const rolesIndexRef = useRef(0);

  useEffect(() => {
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    const type = () => {
      const current = roles[rolesIndexRef.current];
      if (!roleRef.current) return;

      if (!isDeleting) {
        roleRef.current.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          isDeleting = true;
          timeout = setTimeout(type, 1800);
          return;
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          rolesIndexRef.current = (rolesIndexRef.current + 1) % roles.length;
        }
      }
      timeout = setTimeout(type, isDeleting ? 60 : 90);
    };

    timeout = setTimeout(type, 400);
    return () => clearTimeout(timeout);
  }, []);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
  };

  return (
    <section className={styles.hero} id="hero">
      {/* Decorative ring */}
      <div className={styles.ring1} />
      <div className={styles.ring2} />

      <div className={`container ${styles.inner}`}>
        {/* Left: Text */}
        <motion.div
          className={styles.left}
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={item} className={styles.badge}>
            <span className={styles.dot} />
            Available for opportunities
          </motion.div>

          <motion.h1 variants={item} className={styles.name}>
            Hi, I&apos;m{' '}
            <span className="gradient-text">Taksh<br />Sood</span>
          </motion.h1>

          <motion.p variants={item} className={styles.role}>
            <span ref={roleRef} className={styles.typewriter}></span>
            <span className={styles.cursor}>|</span>
          </motion.p>

          <motion.p variants={item} className={styles.bio}>
            BTech AI student (2nd year) from Bhopal who loves building aesthetic, 
            functional web experiences — and randomly planning epic adventures. 🎮
          </motion.p>

          <motion.div variants={item} className={styles.ctas}>
            <a href="#projects" className="btn-primary">
              <span>View Projects</span>
              <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn-outline">
              <span>Get In Touch</span>
              <Mail size={16} />
            </a>
          </motion.div>

          <motion.div variants={item} className={styles.socials}>
            <a href="mailto:takshsood77@gmail.com" className={styles.socialIcon} aria-label="Email">
              <Mail size={18} />
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Avatar Card */}
        <motion.div
          className={styles.right}
          initial={{ opacity: 0, scale: 0.85, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className={styles.avatarCard}>
            <div className={styles.avatarGlow} />
            <div className={styles.avatar}>
              <span className={styles.avatarInitials}>TS</span>
            </div>
            <div className={styles.avatarInfo}>
              <p className={styles.avatarName}>Taksh Sood</p>
              <p className={styles.avatarTitle}>AI Developer & Designer</p>
            </div>
            <div className={styles.avatarTags}>
              <span className={styles.tag}>📍 Bhopal</span>
              <span className={styles.tag}>🎓 BTech AI</span>
              <span className={styles.tag}>🎮 Gamer</span>
            </div>
            {/* Stats */}
            <div className={styles.stats}>
              <div className={styles.stat}>
                <strong>3+</strong>
                <span>Projects</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <strong>5+</strong>
                <span>Skills</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <strong>1</strong>
                <span>Internship</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        className={styles.scrollDown}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
