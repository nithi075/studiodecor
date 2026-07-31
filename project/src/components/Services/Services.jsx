import { motion } from 'framer-motion';
import Placeholder from '../../assets/Placeholder.jsx';
import { fadeInUp, staggerContainer, fadeUpItem, viewportConfig } from '../../utils/motion.js';
import './Services.css';

const services = [
  {
    num: '01',
    title: 'Plywood',
    short: 'PW',
    desc: 'Premium commercial, BWR, BWP and Marine plywood for residential and commercial interiors.',
    tags: ['Commercial', 'Marine', 'BWR', 'BWP'],
  },
  {
    num: '02',
    title: 'Laminates',
    short: 'LM',
    desc: 'Premium laminates available in matte, gloss, textured and wood finishes.',
    tags: ['Matte', 'Gloss', 'Texture', 'Wood'],
  },
  {
    num: '03',
    title: 'Decorative',
    short: 'DC',
    desc: 'Decorative panels, mouldings and designer finishes for modern interiors.',
    tags: ['Panels', '3D', 'PVC', 'Designer'],
  },
  {
    num: '04',
    title: 'Veneer',
    short: 'VN',
    desc: 'Natural and engineered veneers that bring warmth and luxury to interiors.',
    tags: ['Natural', 'Engineered', 'Flexi', 'Wood'],
  },
  {
    num: '05',
    title: 'Hardware',
    short: 'HW',
    desc: 'Premium handles, hinges, drawer systems and wardrobe accessories.',
    tags: ['Handles', 'Hinges', 'Drawers', 'Sliding'],
  },
  {
    num: '06',
    title: 'Facades',
    short: 'FD',
    desc: 'Modern façade and exterior cladding solutions for commercial buildings.',
    tags: ['ACP', 'HPL', 'Exterior', 'Elevation'],
  },
  {
    num: '07',
    title: 'Wallpaper',
    short: 'WP',
    desc: 'Luxury wallpapers with designer, floral, textured and premium collections.',
    tags: ['Luxury', '3D', 'Designer', 'Textured'],
  },
];

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <motion.div
          className="services__head"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="eyebrow">What We Offer</span>
          <h2 className="section-title">Premium materials for every interior</h2>
          <p className="section-lead">
            From the surface of a cabinet to the grain of a wall panel — we
            supply the finest finishes trusted by professionals and homeowners alike.
          </p>
        </motion.div>

        <motion.div
          className="services__list"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {services.map((s) => (
            <motion.article
              className="service-row"
              variants={fadeUpItem}
              key={s.num}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <span className="service-row__num">{s.num}</span>
            <div className="service-row__media">
  <div className="service-row__card">
    <span className="service-row__initial">
      {s.short}
    </span>

    <span className="service-row__label">
      {s.title}
    </span>
  </div>
</div>
              <div className="service-row__body">
                <h3 className="service-row__title">{s.title}</h3>
                <p className="service-row__desc">{s.desc}</p>
                <div className="service-row__tags">
                  {s.tags.map((t) => (
                    <span className="service-row__tag" key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <a href="#contact" className="service-row__link" aria-label={`Enquire about ${s.title}`}>
                <span>&rarr;</span>
              </a>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Services;
