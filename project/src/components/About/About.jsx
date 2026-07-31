import { motion } from 'framer-motion';
import aboutVideo from '../../assets/about.mp4'; // அல்லது about-video.mp4
import { fadeInLeft, fadeInUp, viewportConfig } from '../../utils/motion.js';
import './About.css';

const credentials = [
  { label: 'Specialty', value: 'Premium Laminates, Veneers & Hardware' },
  { label: 'Clients', value: 'Architects, Designers & Homeowners' },
  { label: 'Locations', value: 'Coimbatore & Tiruppur' },
];

function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__inner">

        <motion.div
          className="about__media"
          variants={fadeInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div className="about__media-frame">

            <video
              className="about__video"
              src={aboutVideo}
              autoPlay
              muted
              loop
              playsInline
            />

          </div>

          <div className="about__signature">
            <span className="about__signature-name">
              Studio Decor
            </span>

            <span className="about__signature-role">
              Premium Décor Supplier · Est. Coimbatore
            </span>
          </div>
        </motion.div>

        <motion.div
          className="about__content"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="eyebrow">Who We Are</span>

          <h2 className="section-title">
            Your trusted partner for premium surfaces &amp; hardware
          </h2>

          <p className="about__lead">
            Studio Decor is Coimbatore and Tiruppur's go-to destination for
            premium laminates, veneers, hardware &amp; décor. Trusted by
            architects, designers, and homeowners who refuse to settle.
          </p>

          <p className="about__text">
            We stock an extensive range of surface finishes — from
            high-gloss laminates to natural wood veneers — along with
            hardware and décor accessories that complete every interior.
            Whether you're a professional specifying for a large project
            or a homeowner renovating a single room, we have the right
            material and the right guidance for you.
          </p>

          <div className="about__credentials">
            {credentials.map((c) => (
              <div className="about__cred" key={c.label}>
                <span className="about__cred-label">{c.label}</span>
                <span className="about__cred-value">{c.value}</span>
              </div>
            ))}
          </div>

          <a href="#contact" className="link-underline">
            Visit Our Showroom →
          </a>

        </motion.div>

      </div>
    </section>
  );
}

export default About;