import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Placeholder from '../../assets/Placeholder.jsx';
import { fadeInUp, staggerContainer, fadeUpItem, viewportConfig, scaleIn } from '../../utils/motion.js';
import './Portfolio.css';
import video1 from '../../assets/video1.mp4';
import video2 from '../../assets/video2.mp4';
import video3 from '../../assets/video3.mp4';
import video4 from '../../assets/video4.mp4';
import video5 from '../../assets/video5.mp4';
import video6 from '../../assets/video6.mp4';
import video7 from '../../assets/video7.mp4';
import video8 from '../../assets/video8.mp4';
import video9 from '../../assets/video9.mp4';
import video10 from '../../assets/video10.mp4';
import video11 from '../../assets/video11.mp4';
import video12 from '../../assets/video12.mp4';

const categories = ['All', 'Laminates', 'Veneers', 'Hardware', 'Full Interiors'];

const projects = [
  {
    title: 'Walnut Veneer Study',
    cat: 'Veneers',
    loc: 'Coimbatore',
    year: 2024,
    video: video1,
  },
  {
    title: 'High Gloss Kitchen',
    cat: 'Laminates',
    loc: 'Tiruppur',
    year: 2024,
    video: video2,
  },
  {
    title: 'Luxury TV Unit',
    cat: 'Full Interiors',
    loc: 'Coimbatore',
    year: 2024,
    video: video3,
  },
  {
    title: 'Brass Hardware',
    cat: 'Hardware',
    loc: 'Coimbatore',
    year: 2024,
    video: video4,
  },
  {
    title: 'Modern Wardrobe',
    cat: 'Laminates',
    loc: 'Tiruppur',
    year: 2023,
    video: video5,
  },
  {
    title: 'Office Interior',
    cat: 'Full Interiors',
    loc: 'Coimbatore',
    year: 2024,
    video: video6,
  },
  {
    title: 'Natural Veneer',
    cat: 'Veneers',
    loc: 'Coimbatore',
    year: 2023,
    video: video7,
  },
  {
    title: 'Kitchen Hardware',
    cat: 'Hardware',
    loc: 'Tiruppur',
    year: 2024,
    video: video8,
  },
  {
    title: 'Luxury Bedroom',
    cat: 'Full Interiors',
    loc: 'Coimbatore',
    year: 2024,
    video: video9,
  },
  {
    title: 'Designer Wall Panel',
    cat: 'Laminates',
    loc: 'Coimbatore',
    year: 2023,
    video: video10,
  },
  {
    title: 'Premium Cabinet',
    cat: 'Hardware',
    loc: 'Tiruppur',
    year: 2024,
    video: video11,
  },
  {
    title: 'Luxury Living Room',
    cat: 'Full Interiors',
    loc: 'Coimbatore',
    year: 2025,
    video: video12,
  },
];

function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState(null);

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.cat === filter);

  const closeLightbox = useCallback(() => setLightbox(null), []);
  const nextItem = useCallback(() => {
    setLightbox((idx) => (idx === null ? null : (idx + 1) % filtered.length));
  }, [filtered.length]);
  const prevItem = useCallback(() => {
    setLightbox((idx) => (idx === null ? null : (idx - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextItem();
      if (e.key === 'ArrowLeft') prevItem();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, closeLightbox, nextItem, prevItem]);

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container">
        <motion.div
          className="portfolio__head"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div>
            <span className="eyebrow">Our Work</span>
            <h2 className="section-title">Surfaces, hardware &amp; finished spaces</h2>
          </div>
          <div className="portfolio__filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`portfolio__filter ${filter === c ? 'portfolio__filter--active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="portfolio__grid"
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          key={filter}
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.article
                className={`portfolio__item portfolio__item--${(i % 3) + 1}`}
                variants={fadeUpItem}
                key={p.title}
                layout
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                onClick={() => setLightbox(i)}
              >
                <div className="portfolio__media">
<video
  className="portfolio__video"
  src={p.video}
  autoPlay
  muted
  loop
  playsInline
/>                </div>
                <div className="portfolio__overlay">
                  <div className="portfolio__info">
                    <span className="portfolio__cat">{p.cat}</span>
                    <h3 className="portfolio__title">{p.title}</h3>
                    <p className="portfolio__loc">{p.loc} &middot; {p.year}</p>
                  </div>
                  <span className="portfolio__view">View &rarr;</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="lightbox"
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button className="lightbox__close" onClick={closeLightbox} aria-label="Close">&times;</button>
            <button className="lightbox__nav lightbox__nav--prev" onClick={(e) => { e.stopPropagation(); prevItem(); }} aria-label="Previous">&#8249;</button>
            <motion.div
              className="lightbox__content"
              onClick={(e) => e.stopPropagation()}
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              exit="hidden"
              key={lightbox}
            >
              <div className="lightbox__media">
<video
  className="lightbox__video"
  src={filtered[lightbox].video}
  autoPlay
  muted
  loop
  playsInline
  controls
/>              </div>
              <div className="lightbox__caption">
                <span className="lightbox__cat">{filtered[lightbox].cat}</span>
                <h3 className="lightbox__title">{filtered[lightbox].title}</h3>
                <p className="lightbox__loc">{filtered[lightbox].loc} &middot; {filtered[lightbox].year}</p>
              </div>
            </motion.div>
            <button className="lightbox__nav lightbox__nav--next" onClick={(e) => { e.stopPropagation(); nextItem(); }} aria-label="Next">&#8250;</button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Portfolio;
