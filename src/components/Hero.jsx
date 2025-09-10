import { motion } from 'framer-motion'
import profile from '/mls-image.jpeg'
export default function Hero() {
  return (
    <section id="resume" className="hero">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="title"
      >
        Srinivas ML
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="subtitle"
      >
        Front-End Developer
      </motion.p>
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="avatar"
      >
        <img src={profile} alt="profile" style={{ width: '100%', height: '101%', objectFit: 'fit' }}/>
      </motion.div>
      {/* <a href="#contact" className="cta">Let's Chat!</a> */}
    </section>
  )
}

