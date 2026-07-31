import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, fadeUpItem, viewportConfig } from '../../utils/motion.js';
import './Process.css';

const steps = [
  {
    num: '01',
    title: 'Visit Our Showroom',
    desc: 'Come see our full range of laminates, veneers, and hardware in person at our Coimbatore or Tiruppur showroom. Touch the materials, feel the quality.',
  },
  {
    num: '02',
    title: 'Material Selection',
    desc: 'Our team helps you pick the right finish, texture, and hardware for your project — matching your style, budget, and functional needs.',
  },
  {
    num: '03',
    title: 'Quotation & Sourcing',
    desc: 'We provide a transparent quote and source your materials with speed. Trade clients get dedicated support and competitive pricing.',
  },
  {
    num: '04',
    title: 'Delivery & Support',
    desc: 'Materials are delivered to your site on time. Our team stays available for technical guidance throughout your project.',
  },
];

function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <motion.div
          className="process__head"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="eyebrow">How It Works</span>
          <h2 className="section-title">Simple, transparent, reliable</h2>
          <p className="section-lead">
            From your first visit to final delivery — we make sourcing premium
            materials effortless for every type of client.
          </p>
        </motion.div>

        <motion.div
          className="process__grid"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {steps.map((step, i) => (
            <motion.div
              className="process__step"
              variants={fadeUpItem}
              key={step.num}
              whileHover={{ y: -6 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <span className="process__num">{step.num}</span>
              <h3 className="process__title">{step.title}</h3>
              <p className="process__desc">{step.desc}</p>
              {i < steps.length - 1 && <span className="process__line" aria-hidden="true" />}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Process;
