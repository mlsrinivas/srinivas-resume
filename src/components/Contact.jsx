import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <section id="contact" className="section section-contact">
      <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-title">Let's Connect</motion.h2>
      <p className="section-sub">Ready to discuss your next project or opportunity? I'd love to hear from you.</p>
      <div className="contact-grid">
        <motion.div className="contact-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="divider" />
          <div className="info-row"><span>Email</span><strong>mlsrinivas70@gmail.com</strong></div>
          <div className="info-row"><span>Phone</span><strong>+91 7095199006</strong></div>
          <div className="info-row"><span>Location</span><strong>Hyderabad/Bangalore, India</strong></div>
        </motion.div>
        <motion.div className="contact-card" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <div className="divider" />
          <div className="links">
            <a href="https://www.linkedin.com/in/srinivas-ml-09310a131" target="_blank" rel="noreferrer">
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2" xmlns="http://www.w3.org/2000/svg"><path d="M20.451 20.452h-3.554v-5.569c0-1.329-.023-3.037-1.852-3.037-1.853 0-2.136 1.447-2.136 2.943v5.663H9.355V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.266 2.37 4.266 5.455v6.288zM5.337 7.433a2.063 2.063 0 11.001-4.127 2.063 2.063 0 01-.001 4.127zM7.116 20.452H3.558V9h3.558v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              LinkedIn
            </a>
            <a href="mailto:mlsrinivas70@gmail.com?subject=Let%27s%20work%20together&body=Hi%20Srinivas,">✉️  Send Email</a>
            <a href="tel:+917095199006">📞  Call Now</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

