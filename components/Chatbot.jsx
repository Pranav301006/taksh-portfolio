'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import styles from './Chatbot.module.css';

const PROFILE = {
  name: 'Taksh Sood',
  location: 'Bhopal (from Punjab)',
  education: 'BTech in Artificial Intelligence, 2nd year',
  email: 'takshsood77@gmail.com',
  phone: '+91 6280948802',
  skills: 'Python, JavaScript, React, Next.js, HTML, CSS, Figma, UI/UX design',
  projects: 'E-Smart Learning, ClassSync, Ecommerce Site',
  experience: 'Internship – built responsive websites, improved UI/UX, real-world debugging, team collaboration',
  hobbies: 'Online gaming and planning random adventures',
  bio: 'BTech AI student who loves building beautiful web apps and randomly planning epic trips.',
};

const RESPONSES = [
  {
    pattern: /skill|know|tech|stack|language/i,
    reply: `Taksh is skilled in **${PROFILE.skills}** — a versatile mix of coding and design! 🛠️`,
  },
  {
    pattern: /project|built|work|portfolio/i,
    reply: `Taksh has worked on **${PROFILE.projects}**. The most impressive is E-Smart Learning — a video aggregation + quiz platform! 🚀`,
  },
  {
    pattern: /contact|email|phone|reach|hire/i,
    reply: `You can reach Taksh at 📧 **${PROFILE.email}** or 📞 **${PROFILE.phone}**. Scroll to the Contact section too!`,
  },
  {
    pattern: /experience|intern|job|work/i,
    reply: `Taksh has internship experience — **${PROFILE.experience}**. Growing fast! 💼`,
  },
  {
    pattern: /education|study|college|btech|degree/i,
    reply: `Currently pursuing **${PROFILE.education}** — diving deep into AI & development! 🎓`,
  },
  {
    pattern: /location|where|city|live|from/i,
    reply: `Taksh is based in **${PROFILE.location}** 📍`,
  },
  {
    pattern: /hobby|game|fun|free time|interest/i,
    reply: `When not coding, Taksh loves **${PROFILE.hobbies}** 🎮 — a true planner by nature!`,
  },
  {
    pattern: /who|about|introduce|tell me|bio/i,
    reply: `Hey! I'm TakshBot 🤖 — ${PROFILE.bio} Ask me about skills, projects, contact, or anything about Taksh!`,
  },
  {
    pattern: /hello|hi|hey|sup|yo/i,
    reply: `Hey there! 👋 I'm **TakshBot**, your guide to everything about Taksh Sood. What would you like to know?`,
  },
  {
    pattern: /figma|design|ux|ui/i,
    reply: `Taksh is proficient in **Figma** and UI/UX design — loves making interfaces that feel premium and intuitive ✨`,
  },
  {
    pattern: /python/i,
    reply: `Yes, Taksh codes in **Python** 🐍 — especially relevant for his BTech AI learning and projects!`,
  },
  {
    pattern: /react|next/i,
    reply: `Taksh builds frontends with **React & Next.js** ⚛️ — this very portfolio is built in Next.js!`,
  },
];

const FALLBACK = [
  "Hmm, I'm not sure about that! Try asking about Taksh's skills, projects, experience, or contact. 😊",
  "Good question! I don't have that info yet. Try: *skills*, *projects*, or *contact* 🤔",
  "I'm still learning! Ask me about Taksh's skills, work, or education. 🤖",
];

function getBotReply(message) {
  for (const r of RESPONSES) {
    if (r.pattern.test(message)) return r.reply;
  }
  return FALLBACK[Math.floor(Math.random() * FALLBACK.length)];
}

function formatText(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>');
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Hi! I'm **TakshBot** 🤖 Your AI guide to Taksh Sood's portfolio. Ask me anything — skills, projects, contact, hobbies!" },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), from: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = getBotReply(trimmed);
      setTyping(false);
      setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: reply }]);
    }, 900 + Math.random() * 600);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating button */}
      <motion.button
        className={styles.fab}
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.93 }}
        aria-label="Open chatbot"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && <span className={styles.fabPing} />}
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, scale: 0.85, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          >
            {/* Header */}
            <div className={styles.header}>
              <div className={styles.botAvatar}>
                <Bot size={18} />
              </div>
              <div>
                <p className={styles.botName}>TakshBot</p>
                <p className={styles.botStatus}><span className={styles.statusDot} />Online</p>
              </div>
              <button className={styles.closeBtn} onClick={() => setOpen(false)}>
                <X size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className={styles.messages}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`${styles.msg} ${msg.from === 'user' ? styles.msgUser : styles.msgBot}`}
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {msg.from === 'bot' && (
                    <div className={styles.msgAvatar}><Bot size={12} /></div>
                  )}
                  <div
                    className={styles.msgBubble}
                    dangerouslySetInnerHTML={{ __html: formatText(msg.text) }}
                  />
                </motion.div>
              ))}

              {typing && (
                <motion.div
                  className={`${styles.msg} ${styles.msgBot}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className={styles.msgAvatar}><Bot size={12} /></div>
                  <div className={`${styles.msgBubble} ${styles.typingBubble}`}>
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                    <span className={styles.dot} />
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className={styles.inputRow}>
              <input
                className={styles.input}
                placeholder="Ask me anything..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
              />
              <button className={styles.sendBtn} onClick={sendMessage} disabled={!input.trim()}>
                <Send size={16} />
              </button>
            </div>

            {/* Suggestions */}
            <div className={styles.suggestions}>
              {['Skills', 'Projects', 'Contact', 'Hobbies'].map(s => (
                <button key={s} className={styles.chip} onClick={() => { setInput(s); }}>
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
