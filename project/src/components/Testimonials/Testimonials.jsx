import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, viewportConfig } from '../../utils/motion.js';
import './Testimonials.css';

const reviews = [
  {
    text: 'Studio Decor is the only place I go for laminates and veneers. The quality is exceptional and the team always helps me find exactly the right finish for my projects.',
    name: 'Arjun Krishnaswamy',
    project: 'Interior Designer, Coimbatore',
    year: 2024,
  },
  {
    text: "As an architect I&apos;ve worked with many suppliers. Studio Decor stands out for their range, their reliability, and the quality of the hardware brands they stock.",
    name: 'Kavitha Rajan',
    project: 'Architect, Tiruppur',
    year: 2024,
  },
  {
    text: 'Renovated our entire home using laminates and hardware from Studio Decor. The showroom team was incredibly helpful and the materials look stunning.',
    name: 'Suresh & Lakshmi Murugan',
    project: 'Homeowners, Coimbatore',
    year: 2023,
  },
];

function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setIndex((i) => (i + 1) % reviews.length), []);
  const prev = useCallback(() => setIndex((i) => (i - 1 + reviews.length) % reviews.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <section className="reviews section" id="reviews">
      <div className="container">
        <motion.div
          className="reviews__head"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="eyebrow eyebrow--center">Client Words</span>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Trusted by those who build beautiful spaces</h2>
        </motion.div>

        <motion.div
          className="reviews__viewport"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <div className="reviews__track">
            <AnimatePresence mode="wait">
              <motion.article
                className="review"
                key={index}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="review__mark" aria-hidden="true">&ldquo;</span>
                <p className="review__text">{reviews[index].text}</p>
                <div className="review__author">
                  <span className="review__line" />
                  <div>
                    <p className="review__name">{reviews[index].name}</p>
                    <p className="review__meta">{reviews[index].project} &middot; {reviews[index].year}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          <button className="reviews__nav reviews__nav--prev" onClick={prev} aria-label="Previous review">&#8249;</button>
          <button className="reviews__nav reviews__nav--next" onClick={next} aria-label="Next review">&#8250;</button>
        </motion.div>

        <div className="reviews__dots">
          {reviews.map((_, i) => (
            <button
              key={i}
              className={`reviews__dot ${i === index ? 'reviews__dot--active' : ''}`}
              onClick={() => setIndex(i)}
              aria-label={`Review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
