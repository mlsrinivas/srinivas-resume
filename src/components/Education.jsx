import { motion } from 'framer-motion'

const schools = [
  {
    institute: 'JNTUK, Kakinada',
    degree: 'Computer Science and Engineering',
    period: '2014 - 2017',
    note: 'Percentage: 71%'
  },
  {
    institute: 'VKR & VNB Polytechnic College, Gudivada',
    degree: 'Diploma in Computer Engineering',
    period: '2011 - 2013',
    note: 'Percentage: 76.7%'
  },
  {
    institute: 'Sharon High School, Machilipatnam`',
    degree: 'Secondary School Certificate',
    period: '2001 - 2010',
    note: 'Percentage: 60.4%'
  }
]

export default function Education() {
  return (
    <section id="education" className="section">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-title">Education</motion.h2>
      <div className="edu-grid">
        {schools.map((s, i) => (
          <motion.div key={s.institute} className="edu-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="edu-accent" />
            <h3 className="edu-title">{s.institute}</h3>
            <div className="edu-degree">{s.degree}</div>
            <div className="edu-period">{s.period}</div>
            <div className="edu-note">{s.note}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

