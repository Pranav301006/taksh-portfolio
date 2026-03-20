'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, Github, Linkedin, MapPin } from 'lucide-react';
import styles from './Contact.module.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate send
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section-subtitle">Have an idea or opportunity? Drop me a message.</p>
        </motion.div>

        <div className={styles.grid}>
          {/* Info */}
          <motion.div
            className={styles.info}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className={`glass-card ${styles.infoCard}`}>
              <h3 className={styles.infoTitle}>Contact Info</h3>

              <div className={styles.infoItems}>
                <div className={styles.infoItem}>
                  <div className={styles.infoIcon} style={{ color: '#7c5cfc', background: 'rgba(124,92,252,0.1)' }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <a href="mailto:takshsood77@gmail.com" className={styles.infoValue}>takshsood77@gmail.com</a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon} style={{ color: '#00d4ff', background: 'rgba(0,212,255,0.1)' }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className={styles.infoLabel}>Phone</p>
                    <a href="tel:+916280948802" className={styles.infoValue}>+91 62809 48802</a>
                  </div>
                </div>

                <div className={styles.infoItem}>
                  <div className={styles.infoIcon} style={{ color: '#ff6b9d', background: 'rgba(255,107,157,0.1)' }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className={styles.infoLabel}>Location</p>
                    <p className={styles.infoValue}>Bhopal, MP • From Punjab</p>
                  </div>
                </div>
              </div>

              <div className={styles.socials}>
                <p className={styles.socialsLabel}>Find me on</p>
                <div className={styles.socialLinks}>
                  <a href="https://github.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                    <Github size={18} />
                    <span>GitHub</span>
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialLink}>
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form className={`glass-card ${styles.form}`} onSubmit={handleSubmit}>
              <h3 className={styles.formTitle}>Send a Message</h3>

              <div className={styles.fields}>
                <div className={styles.field}>
                  <label className={styles.label}>Your Name</label>
                  <input
                    className={styles.input}
                    type="text"
                    placeholder="Ravi Sharma"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Email Address</label>
                  <input
                    className={styles.input}
                    type="email"
                    placeholder="ravi@example.com"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Message</label>
                  <textarea
                    className={`${styles.input} ${styles.textarea}`}
                    placeholder="Hey Taksh, I have an exciting opportunity..."
                    rows={5}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    required
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                className={`btn-primary ${styles.sendBtn}`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {sent ? (
                  <><span>Message Sent! 🎉</span></>
                ) : (
                  <><span>Send Message</span><Send size={16} /></>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        <p>Designed & Built with ♥ by <span className="gradient-text">Taksh Sood</span></p>
      </div>
    </section>
  );
}
