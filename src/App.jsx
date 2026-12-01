import { useEffect, useRef, useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

const REVIEWS = [
  {
    initial: 'S',
    name: 'Swathi R.',
    service: 'Pregnancy Care',
    text: 'Dr. Devi guided me through a high-risk pregnancy with so much patience. Every question was answered clearly and I always felt safe.',
  },
  {
    initial: 'P',
    name: 'Priya K.',
    service: 'Fertility & IVF',
    text: 'After years of trying, her calm, step-by-step fertility plan finally worked for us. We are forever grateful.',
  },
  {
    initial: 'L',
    name: 'Lakshmi M.',
    service: 'Laparoscopic Surgery',
    text: 'My laparoscopic surgery went smoothly and I was back home the next day. Very little pain and excellent follow-up.',
  },
  {
    initial: 'A',
    name: 'Anusha T.',
    service: 'PCOS & Hormones',
    text: 'She explained my PCOS in a way no one had before. The lifestyle and treatment plan has made a real difference.',
  },
  {
    initial: 'R',
    name: 'Radha V.',
    service: 'General Consultation',
    text: 'Warm, respectful and never rushed. The clinic staff are friendly and appointments run on time.',
  },
  {
    initial: 'M',
    name: 'Madhavi S.',
    service: 'Menopause Clinic',
    text: 'The menopause clinic helped me feel like myself again. Practical advice and genuine care at every visit.',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [reviewIndex, setReviewIndex] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const revTrackRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToReview = (index) => {
    const clamped = (index + REVIEWS.length) % REVIEWS.length
    setReviewIndex(clamped)
    const track = revTrackRef.current
    if (track && track.children[clamped]) {
      track.children[clamped].scrollIntoView({
        behavior: 'smooth',
        inline: 'start',
        block: 'nearest',
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <div
        className="progress"
        id="progress"
        aria-hidden="true"
        style={{ width: `${scrollProgress}%` }}
      />

      <header id="siteHeader">
        <nav className="container">
          <a href="#home" className="logo">
            Dr. Devi Giduthuri <span>OBSTETRICIAN &amp; GYNACOLOGIST</span>
          </a>
          <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
            <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
            <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
            <li><a href="#approach" onClick={() => setMenuOpen(false)}>Approach</a></li>
            <li><a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a></li>
            <li><a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a></li>
            <li><a href="#appointment" onClick={() => setMenuOpen(false)}>Contact</a></li>
          </ul>
          <a href="#appointment" className="btn btn-primary nav-cta">
            Book Appointment
          </a>
          <button
            type="button"
            className="menu-btn"
            id="menuBtn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="reveal is-visible">
            <span className="eyebrow">Consultant Obstetrician &amp; Gynaecologist</span>
            <h1 id="heroTitle" aria-label="Compassionate care for every stage of womanhood.">
              Compassionate care for{' '}
              <span className="tw" aria-hidden="true">
                <em id="tw">every stage of womanhood.</em>
                <span className="tw-cursor" />
              </span>
            </h1>
            <p>
              From adolescence to pregnancy, fertility and menopause — evidence-based gynaecology
              delivered with warmth, privacy and respect.
            </p>
            <div className="hero-actions">
              <a href="#appointment" className="btn btn-primary">
                Book a Consultation →
              </a>
              <a href="#services" className="btn btn-ghost">
                Explore Services
              </a>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <b data-count="15">15+</b>
                <small>Years of practice</small>
              </div>
              <div className="stat">
                <b data-count="5000">5,000+</b>
                <small>Safe deliveries</small>
              </div>
              <div className="stat">
                <b data-count="2000">2,000+</b>
                <small>Laparoscopic surgeries</small>
              </div>
            </div>
          </div>

          <div className="reveal is-visible portrait-wrap" id="portraitWrap">
            <div className="halo" aria-hidden="true" />
            <div className="portrait" id="portrait">
              <img
                id="doctorPhoto"
                alt="Dr. Devi Giduthuri"
                src={
                  heroImg ||
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1000'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0' stop-color='%23eaf3ff'/%3E%3Cstop offset='1' stop-color='%23c9defa'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='1000' fill='url(%23g)'/%3E%3Ccircle cx='400' cy='390' r='150' fill='%239cc4f7'/%3E%3Cpath d='M130 1000c0-190 120-330 270-330s270 140 270 330z' fill='%239cc4f7'/%3E%3Ctext x='400' y='930' text-anchor='middle' font-family='Arial,sans-serif' font-size='44' fill='%230f4c9c'%3EDoctor Photo%3C/text%3E%3C/svg%3E"
                }
              />
            </div>
            <div className="badge b1">
              <i>★</i>
              <div>
                <b>FRCOG, MS</b>
                <br />
                <small>Board certified</small>
              </div>
            </div>
            <div className="badge b2">
              <i>♥</i>
              <div>
                <b>Mon – Sat</b>
                <br />
                <small>10 AM – 7 PM</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="container about-grid">
          <div className="reveal is-visible">
            <span className="eyebrow">About the Doctor</span>
            <h2 className="section-title">A trusted partner in women&apos;s health.</h2>
            <p>
              Dr. Devi Giduthuri is a consultant obstetrician and gynaecologist with over 15 years of
              experience in high-risk pregnancy, infertility and advanced laparoscopic surgery.
            </p>
            <p>
              She believes every woman deserves to be heard. Her practice combines the latest clinical
              guidelines with unhurried consultations, clear explanations and a care plan built around
              each patient&apos;s life and goals.
            </p>
            <a href="#appointment" className="btn btn-ghost" style={{ marginTop: '10px' }}>
              Meet Dr. Devi
            </a>
          </div>
          <div className="quals reveal is-visible">
            <div className="qual">
              <div className="yr">2008</div>
              <div>
                <h4>MBBS</h4>
                <span>Government Medical College</span>
              </div>
            </div>
            <div className="qual">
              <div className="yr">2012</div>
              <div>
                <h4>MS — Obstetrics &amp; Gynaecology</h4>
                <span>Postgraduate Institute of Medical Sciences</span>
              </div>
            </div>
            <div className="qual">
              <div className="yr">2015</div>
              <div>
                <h4>Fellowship in Reproductive Medicine</h4>
                <span>Advanced fertility &amp; IVF training</span>
              </div>
            </div>
            <div className="qual">
              <div className="yr">2019</div>
              <div>
                <h4>FRCOG</h4>
                <span>Royal College of Obstetricians &amp; Gynaecologists</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="container">
          <div className="services-head reveal is-visible">
            <div>
              <span className="eyebrow">Specialities</span>
              <h2 className="section-title">Comprehensive women&apos;s care</h2>
            </div>
            <p className="lead">
              Personalised treatment across every phase of life, delivered in a safe and supportive
              setting.
            </p>
          </div>
          <div className="cards">
            <div className="card reveal is-visible">
              <div className="ico">🤰</div>
              <h3>Pregnancy Care</h3>
              <p>
                Antenatal check-ups, high-risk pregnancy management, normal &amp; caesarean delivery
                and postnatal support.
              </p>
            </div>
            <div className="card reveal is-visible">
              <div className="ico">🌱</div>
              <h3>Fertility &amp; IVF</h3>
              <p>
                Infertility evaluation, ovulation induction, IUI and IVF guidance with a sensitive,
                step-by-step approach.
              </p>
            </div>
            <div className="card reveal is-visible">
              <div className="ico">🔬</div>
              <h3>Laparoscopic Surgery</h3>
              <p>
                Minimally invasive hysterectomy, fibroid &amp; cyst removal and endometriosis surgery
                with faster recovery.
              </p>
            </div>
            <div className="card reveal is-visible">
              <div className="ico">💧</div>
              <h3>PCOS &amp; Hormones</h3>
              <p>
                Diagnosis and long-term management of PCOS, thyroid-related and menstrual
                irregularities.
              </p>
            </div>
            <div className="card reveal is-visible">
              <div className="ico">🍂</div>
              <h3>Menopause Clinic</h3>
              <p>
                Symptom relief, hormone therapy counselling, bone health and wellbeing for midlife
                women.
              </p>
            </div>
            <div className="card reveal is-visible">
              <div className="ico">🛡️</div>
              <h3>Screening &amp; Prevention</h3>
              <p>
                Pap smear, HPV vaccination, breast examination and annual well-woman health checks.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="container">
          <div className="reveal is-visible">
            <span className="eyebrow">Patient Journey</span>
            <h2 className="section-title">How your care works</h2>
            <p className="lead">
              A clear, respectful process — so you always know what comes next.
            </p>
          </div>
          <div className="steps">
            <div className="step reveal is-visible">
              <div className="n">01</div>
              <h4>Consultation</h4>
              <p>An unhurried conversation about your history, concerns and goals.</p>
            </div>
            <div className="step reveal is-visible">
              <div className="n">02</div>
              <h4>Diagnosis</h4>
              <p>Targeted tests and scans — only what&apos;s needed, explained clearly.</p>
            </div>
            <div className="step reveal is-visible">
              <div className="n">03</div>
              <h4>Care Plan</h4>
              <p>Treatment options discussed together, so decisions are shared.</p>
            </div>
            <div className="step reveal is-visible">
              <div className="n">04</div>
              <h4>Follow-up</h4>
              <p>Ongoing support and easy access whenever you need guidance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="awards">
        <div className="container">
          <div className="reveal is-visible" style={{ textAlign: 'center' }}>
            <span className="eyebrow">Recognition</span>
            <h2 className="section-title">Memberships &amp; Affiliations</h2>
          </div>
          <div className="awards-list">
            <div className="award reveal is-visible">
              🏅<b>FOGSI</b>
              <small>Life Member</small>
            </div>
            <div className="award reveal is-visible">
              🎓<b>RCOG</b>
              <small>Fellow</small>
            </div>
            <div className="award reveal is-visible">
              🏥<b>City Women&apos;s Hospital</b>
              <small>Senior Consultant</small>
            </div>
            <div className="award reveal is-visible">
              📚<b>Published Researcher</b>
              <small>Peer-reviewed journals</small>
            </div>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="container faq-wrap">
          <div className="reveal is-visible">
            <span className="eyebrow">FAQ</span>
            <h2 className="section-title">Questions patients often ask</h2>
            <p className="lead">
              Can&apos;t find your answer? Reach out and our team will be glad to help.
            </p>
          </div>
          <div className="reveal is-visible">
            <details>
              <summary>When should I have my first gynaecology visit?</summary>
              <p>
                A first visit is recommended between ages 13–15, or earlier if there are concerns
                about periods, pain or development.
              </p>
            </details>
            <details>
              <summary>How often should I get a Pap smear?</summary>
              <p>
                Generally every 3 years from age 21, or every 5 years with HPV co-testing after 30 —
                your doctor will advise based on your history.
              </p>
            </details>
            <details>
              <summary>What should I bring to my first appointment?</summary>
              <p>
                Previous reports, scans, a list of current medications and the date of your last
                menstrual period.
              </p>
            </details>
            <details>
              <summary>Do you offer online consultations?</summary>
              <p>
                Yes, video consultations are available for follow-ups, report reviews and initial
                guidance.
              </p>
            </details>
            <details>
              <summary>Is laparoscopic surgery safe?</summary>
              <p>
                It is a well-established technique with smaller incisions, less pain and quicker
                recovery. Suitability is assessed individually.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* REVIEWS (sample text — replace with real patient reviews before going live) */}
      <section className="reviews" id="reviews">
        <div className="container">
          <div className="reviews-head reveal is-visible">
            <div>
              <span className="eyebrow">Patient Reviews</span>
              <h2 className="section-title">What our patients say</h2>
            </div>
            <div className="slider-nav">
              <button
                type="button"
                className="slider-btn"
                id="revPrev"
                aria-label="Previous review"
                onClick={() => scrollToReview(reviewIndex - 1)}
              >
                ←
              </button>
              <button
                type="button"
                className="slider-btn"
                id="revNext"
                aria-label="Next review"
                onClick={() => scrollToReview(reviewIndex + 1)}
              >
                →
              </button>
            </div>
          </div>
          <div
            className="slider-track reveal is-visible"
            id="revTrack"
            ref={revTrackRef}
            tabIndex={0}
            aria-label="Patient reviews"
          >
            {REVIEWS.map((item) => (
              <article className="review" key={item.name}>
                <div className="stars">★★★★★</div>
                <p>{item.text}</p>
                <div className="review-author">
                  <div className="avatar">{item.initial}</div>
                  <div>
                    <b>{item.name}</b>
                    <small>{item.service}</small>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="slider-dots" id="revDots" role="tablist" aria-label="Choose review">
            {REVIEWS.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                role="tab"
                aria-selected={reviewIndex === idx}
                aria-label={`Review ${idx + 1} by ${item.name}`}
                className={`slider-dot${reviewIndex === idx ? ' active' : ''}`}
                onClick={() => scrollToReview(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="appointment">
        <div className="container">
          <div className="appt-grid reveal is-visible">
            <div>
              <span className="eyebrow">Book an Appointment</span>
              <h2 className="section-title">We&apos;re here for you.</h2>
              <p className="lead">
                Fill in the form and our clinic will confirm your slot within a few hours.
              </p>
              <div className="info-item">
                <i>📍</i>
                <div>
                  <b>Clinic Address</b>
                  <span>
                    Sumana Multi-Speciality Clinic, Netaji Colony, 1st Floor, KMY GOUD Complex, Above
                    Sreeja Home Foods, Beside Indian Oil Petrol Pump, Puppalaguda-Manikonda Main
                    Road, Hyderabad, Telangana - 500089
                  </span>
                </div>
              </div>
              <div className="info-item">
                <i>📞</i>
                <div>
                  <b>Phone</b>
                  <span>+91 94416 54965</span>
                </div>
              </div>
              <div className="info-item">
                <i>✉️</i>
                <div>
                  <b>Email</b>
                  <span>appointments@yourclinic.com</span>
                </div>
              </div>
              <div className="info-item">
                <i>🕒</i>
                <div>
                  <b>Hours</b>
                  <span>Mon – Sat: 10:00 AM – 7:00 PM</span>
                </div>
              </div>
              <div className="emergency">
                <b>Emergency?</b> For labour or urgent bleeding, call the hospital emergency line
                immediately.
              </div>
            </div>

            <form id="apptForm" onSubmit={handleSubmit}>
              <div>
                <label>Full Name</label>
                <input type="text" required placeholder="Your name" />
              </div>
              <div>
                <label>Phone</label>
                <input type="tel" required placeholder="+91" />
              </div>
              <div>
                <label>Email</label>
                <input type="email" placeholder="you@email.com" />
              </div>
              <div>
                <label>Preferred Date</label>
                <input type="date" required />
              </div>
              <div className="full">
                <label>Service</label>
                <select required defaultValue="">
                  <option value="">Select a service</option>
                  <option>Pregnancy Care</option>
                  <option>Fertility &amp; IVF</option>
                  <option>Laparoscopic Surgery</option>
                  <option>PCOS &amp; Hormones</option>
                  <option>Menopause Clinic</option>
                  <option>Screening &amp; Prevention</option>
                  <option>General Consultation</option>
                </select>
              </div>
              <div className="full">
                <label>Message (optional)</label>
                <textarea placeholder="Briefly describe your concern" />
              </div>
              <div className="full">
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Request Appointment
                </button>
              </div>
              {submitted && (
                <p className="form-msg visible" id="formMsg">
                  ✓ Thank you! We&apos;ll contact you shortly to confirm your appointment.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <div className="foot-grid">
            <div>
              <a href="#home" className="logo">
                Dr. Devi Giduthuri
              </a>
              <p style={{ marginTop: '12px', maxWidth: '340px', fontSize: '.92rem' }}>
                Consultant Obstetrician &amp; Gynaecologist dedicated to safe, respectful and
                personalised women&apos;s healthcare.
              </p>
            </div>
            <div>
              <h5>Hospital Address</h5>
              <address>
                <b>Bhoomi Hospitals</b>
                <br />
                Plot No: 44, 46 and 48, LIC Colony, Near Tapovan Park
                <br />
                Beside Cornerstone Apartments
                <br />
                Puppalaguda-Manikonda Main Road
                <br />
                Hyderabad, Telangana - 500089
                <br />
                📞 +91 91007 77823
              </address>
              <a
                className="map-link"
                href="https://www.bing.com/maps?q=Bhoomi+Hospitals&ss=ypid.YNF36581453348FDD7&name=Bhoomi+Hospitals&cp=17.39976692199707~78.37153625488281&lvl=15&ppois=17.39976692199707_78.37153625488281_Bhoomi+Hospitals&style=r&trfc=&FORM=MPSRPL&mepi=0~~Embedded~LargeMapLink"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps →
              </a>
            </div>
            <div>
              <h5>Clinic Address</h5>
              <address>
                <b>Sumana Multi-Speciality Clinic</b>
                <br />
                Netaji Colony, 1st Floor, KMY GOUD Complex
                <br />
                Above Sreeja Home Foods, Beside Indian Oil Petrol Pump
                <br />
                Puppalaguda-Manikonda Main Road
                <br />
                Hyderabad, Telangana - 500089
                <br />
                📞 +91 94416 54965
              </address>
              <a
                className="map-link"
                href="https://www.bing.com/maps?q=Sumana+Multi-Speciality+Clinic+Puppalaguda-Manikonda+Main+Road+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
              >
                View on Google Maps →
              </a>
            </div>
            <div>
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#faq">FAQ</a></li>
                <li><a href="#appointment">Book Appointment</a></li>
              </ul>
            </div>
            <div>
              <h5>Connect</h5>
              <ul>
                <li>
                  <a
                    href="https://www.instagram.com/dr_devi_giduturi/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li><a href="#appointment">LinkedIn</a></li>
                <li><a href="#appointment">YouTube</a></li>
                <li><a href="#reviews">Google Reviews</a></li>
              </ul>
            </div>
          </div>
          <p className="copy">
            © <span id="yr">{new Date().getFullYear()}</span> Dr. Devi Giduthuri. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}

export default App
