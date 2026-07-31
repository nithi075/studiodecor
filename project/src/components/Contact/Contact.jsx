import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, viewportConfig } from '../../utils/motion.js';
import './Contact.css';

const enquiryTypes = [
  'Laminates',
  'Veneers',
  'Hardware & Fittings',
  'Décor Accessories',
  'Full Interior Project',
];

function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    type: '',
    message: '',
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSent(true);

    setTimeout(() => {
      setSent(false);
    }, 5000);

    setForm({
      name: '',
      phone: '',
      email: '',
      type: '',
      message: '',
    });
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">

        <motion.div
          className="contact__head"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          <span className="eyebrow">Get In Touch</span>

          <h2 className="section-title">
            Visit our showroom or get a quote
          </h2>

          <p className="contact__lead">
            Whether you're an architect, designer or homeowner,
            Studio Decor is here to help you choose the perfect
            laminates, veneers, hardware and interior solutions.
          </p>
        </motion.div>

        <motion.div
          className="contact__body"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >

          {/* Contact Details */}

          <div className="contact__info">

            <div className="contact__detail">
              <span className="contact__detail-label">
                Showroom
              </span>

              <p>Studio Decor</p>
              <p>Coimbatore, Tamil Nadu</p>
            </div>

            <div className="contact__detail">
              <span className="contact__detail-label">
                Phone
              </span>

              <a
                href="tel:9600664226"
                className="contact__link"
              >
                +91 9600664226
              </a>
            </div>

            <div className="contact__detail">
              <span className="contact__detail-label">
                Instagram
              </span>

              <a
                href="https://www.instagram.com/_studiodecor_"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link"
              >
                @_studiodecor_
              </a>
            </div>

            <div className="contact__detail">
              <span className="contact__detail-label">
                Google Maps
              </span>

              <a
                href="https://maps.app.goo.gl/Jp1nncHnyWLSntXi6"
                target="_blank"
                rel="noopener noreferrer"
                className="contact__link contact__link--map"
              >
                Open in Google Maps →
              </a>
            </div>

          </div>

          {/* Google Map */}

          <div className="contact__map">

            <iframe
              title="Studio Decor Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3914.789772791552!2d77.3249128!3d11.129029!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba90724136094d7%3A0x5e2259fb7fbef632!2sStudio%20Decor!5e0!3m2!1sen!2sin!4v1785513964875!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{
                border: 0,
                display: 'block',
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />

          </div>

          {/* Contact Form */}

          <form
            className="contact__form"
            onSubmit={handleSubmit}
          >

            <AnimatePresence>

              {sent && (

                <motion.div
                  className="contact__success"
                  initial={{
                    opacity: 0,
                    y: -10,
                    height: 0,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    height: 'auto',
                  }}
                  exit={{
                    opacity: 0,
                    y: -10,
                    height: 0,
                  }}
                >
                  Thank you! We'll contact you shortly.
                </motion.div>

              )}

            </AnimatePresence>

            <div className="contact__field">
              <label>Name</label>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label>Phone</label>

              <input
                type="tel"
                name="phone"
                placeholder="9600664226"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__field">
              <label>Email (Optional)</label>

              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="contact__field">
              <label>Enquiry Type</label>

              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select Category
                </option>

                {enquiryTypes.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}

              </select>
            </div>

            <div className="contact__field">
              <label>Message</label>

              <textarea
                rows="4"
                name="message"
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={handleChange}
              />
            </div>

            <motion.button
              className="btn btn-primary btn-block"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
            >
              Send Enquiry
            </motion.button>

            <p className="contact__note">
              Or call us directly on{' '}
              <a
                href="tel:9600664226"
                style={{
                  color: 'var(--color-primary)',
                }}
              >
                +91 9600664226
              </a>
            </p>

          </form>

        </motion.div>

      </div>
    </section>
  );
}

export default Contact;