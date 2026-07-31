import { motion } from 'framer-motion';
import heroVideo from '../../assets/hero-video.mp4'; // video path
import './Hero.css';

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Hero() {
  return (
    <section className="hero" id="home">

      {/* Background Video */}
      <motion.div
        className="hero__bg hero__bg--loaded"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <video
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      <div className="hero__overlay" />

      <div className="hero__content">
        <motion.div
          className="hero__inner hero__inner--loaded"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.span className="hero__eyebrow" variants={item}>
            Premium Laminates, Veneers & Hardware · Coimbatore | Tiruppur
          </motion.span>

          <motion.h1 className="hero__title" variants={item}>
            Surfaces that <em>elevate</em><br />
            every space
          </motion.h1>

          <motion.p className="hero__desc" variants={item}>
            Studio Decor brings you the finest laminates, veneers,
            hardware & décor — trusted by architects, designers &
            homeowners across Coimbatore and Tiruppur.
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
            <motion.a
              href="#portfolio"
              className="btn btn-primary"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              View Our Work
            </motion.a>

            <a href="#contact" className="link-underline hero__link">
              Get a Quote →
            </a>
          </motion.div>
        </motion.div>
      </div>

    </section>
  );
}

export default Hero;