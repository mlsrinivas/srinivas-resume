import { motion } from 'framer-motion'

const cards = [
  { key: 'fe', title: 'Frontend Development', level: 'Expert', tags: ['React','React Native','TypeScript','JavaScript','HTML5','CSS3','Tailwind CSS'] },
  { key: 'be', title: 'Backend Development', level: 'Advanced', tags: ['Node.js','Express.js','REST APIs'], cta: true },
  { key: 'mob', title: 'Mobile Development', level: 'Expert', tags: ['React Native','Expo','iOS Development','Android Development','App Store Deployment', 'play Store Deployment'] },
  { key: 'tools', title: 'Tools & Technologies', level: 'Advanced', tags: ['Git','Azure','AWS','Firebase','Jest','Webpack','Redux'] },
]

export default function Expertise() {
  return (
    <section id="skills" className="section">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-title">Technical Expertise</motion.h2>
      <p className="section-sub">6 years of hands-on experience with modern web and mobile technologies</p>
      <div className="cards">
        {cards.map((card, idx) => (
          <motion.div key={card.key} className={`card ${card.key}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="card-head">
              <h3>{card.title}</h3>
              <span className="badge">{card.level}</span>
            </div>
            <div className="chips">
              {card.tags.map((t) => (
                <motion.span whileHover={{ y: -2 }} className="chip" key={t}>{t}</motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

