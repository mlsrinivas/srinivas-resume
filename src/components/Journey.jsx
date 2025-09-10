import { motion } from 'framer-motion'

const data = [
  {
    company: 'Slickbit Technologies',
    role: 'Senior software engineer',
    period: 'March 2021 - PRESENT',
    place: 'Hyderabad',
    projects: [
      {
        name: 'Flow.AI (Inventory)',
        period: 'Jan 2024 - Present',
        links: [
          { label: 'Android', url: 'https://play.google.com/store/apps/details?id=com.flow_inventory_mobile_app&hl=en_IN' },
          { label: 'iOS', url: 'https://apps.apple.com/us/app/flow-aild/6741154764' },
          { label: 'Web', url: 'https://flow.slickbit.com' },
        ],
        details: 'Played a key role in developing an AI-based inventory ERP solution (Merchant Portal + Mobile app).',
        client: 'Slickbit',
        teamSize: 20,
        responsibilities: [
          'Designed and developed features based on user stories and functional specs',
          'Collaborated with UX team to align business needs',
          // 'Fixed production bugs and improved stability',
          'Deployed .apk and .ipa builds to stores',
        ],
        tech: ['OpenAI','NodeJS','ExpressJS','MySQL','ReactJS','React Native','Redux','HTML','CSS','Material UI','Git','Jira']
      },
      {
        name: 'Moneris Go Appétit (MGA)',
        period: 'March 2021 - Dec 2023',
        details: 'Versatile ERP for the food tech industry with Android/iOS apps, KDS, and merchant portal for order execution and financial transactions.',
        client: 'Moneris (Canada)',
        teamSize: 36,
        responsibilities: [
          'Implemented features from user stories and specifications',
          // 'Provided technical guidance to the client',
          'Collaborated across teams to define, design, and ship features',
          'Resolved production issues and optimized performance',
          // 'Maintained CI/CD and code versioning in a cloud setup',
        ],
        tech: ['NodeJS','ExpressJS','MySQL','ReactJS','React Native','Redux','HTML','CSS','Material UI','Git','Jira']
      }
    ]
  },
  {
    company: 'Hexaware Technologies',
    role: 'Software engineer',
    period: 'March 2020 - August 2020',
    place: 'Hyderabad',
    projects: [
      {
        name: 'ICICI Bank(iMobile App)',
        period: 'March 2020 - August 2020',
        details: 'Contributed to web development within enterprise environment, collaborating with cross‑functional teams.',
        responsibilities: [
          'Developed features and participated in regular status meetings',
          'Integrated APIs and ensured UI/UX consistency',
        ],
        tech: ['React','JavaScript','Redux','HTML','CSS','Git']
      }
    ]
  },
  {
    company: 'Norm Software',
    role: 'Software engineer',
    period: 'April 2019 - February 2020',
    place: 'Hyderabad',
    projects: [
      {
        name: 'Double Critical BGG',
        period: 'April 2019 - February 2020',
        details: "BoardGameGeek is a board‑gaming resource/community with a large live user base; built integrations and features for the platform.",
        client: 'Jay Pennywhale (USA)',
        teamSize: 7,
        responsibilities: [
          'Developed integrations and API fetching; participated in client meetings',
          'Coordinated with UI/UX to enhance user experience',
          // 'Delivered iOS (.ipa) and Android (.apk) builds to stores',
        ],
        tech: ['React Native','Python','JavaScript','Redux','HTML','CSS','GitHub']
      }
    ]
  }
]

export default function Journey() {
  return (
    <section id="journey" className="section">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-title">Professional Journey</motion.h2>
      <p className="section-sub">6 years of progressive growth in the IT industry</p>
      <div className="timeline">
        {data.map((company, idx) => (
          <motion.div key={company.company} className="timeline-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15 }}
            viewport={{ once: true }}
          >
            <div className="timeline-meta">
              <span>{company.period}</span>
              <span>{company.place}</span>
            </div>
            <h3>{company.company} <span className="role">/ {company.role}</span></h3>
            {company.projects.map((proj) => (
              <div className="project" key={proj.name}>
                <h4>{proj.name} <span className="project-period">({proj.period})</span></h4>
                {proj.links && (
                  <div className="project-links">
                    {proj.links.map((l) => (
                      <a key={l.label} href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
                    ))}
                  </div>
                )}
                {proj.details && <p className="project-details">{proj.details}</p>}
                <div className="meta-row">
                  {proj.client && <span><strong>Client:</strong> {proj.client}</span>}
                  {proj.teamSize && <span><strong>Team size:</strong> {proj.teamSize}</span>}
                </div>
                {proj.responsibilities && (
                  <div className="list">
                    {proj.responsibilities.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </div>
                )}
                {proj.tech && (
                  <div className="chips">
                    {proj.tech.map((t) => (
                      <span className="chip" key={t}>{t}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </motion.div>
        ))}
      </div>
    </section>
  )
}

