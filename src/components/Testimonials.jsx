import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { testimonials } from '../data/mockData'
import './Testimonials.css'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal({ threshold: 0.06 })

  const go = (dir) =>
    setActive((a) => (a + dir + testimonials.length) % testimonials.length)

  return (
    <section id="testimonials" className="testi">
      {/* Decorative quote mark */}
      <div className="testi__deco-quote" aria-hidden="true">"</div>

      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-badge">💬 آراء العملاء</span>
          <h2 className="section-title">يثق بنا أكثر من ١٠٠٠ طالب</h2>
          <p className="section-subtitle">
            نتائج حقيقية من أشخاص حقيقيين — قصص نجاح يومية من مجتمع SkillUp.
          </p>
        </div>

        {/* Cards */}
        <div className="testi__grid stagger-children" ref={gridRef}>
          {testimonials.map((t, i) => (
            <div
              key={t.id}
              className={`tcard ${i === active ? 'tcard--active' : ''}`}
              onClick={() => setActive(i)}
              role="button" tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setActive(i)}
            >
              {/* Stars */}
              <div className="tcard__stars" aria-label={`${t.rating} من 5 نجوم`}>
                {Array.from({length:5},(_,s)=>(
                  <span key={s} className={`tcard__star ${s < t.rating ? 'tcard__star--on':''}`}>★</span>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="tcard__quote">"{t.comment}"</blockquote>

              {/* Author */}
              <div className="tcard__author">
                <div className="tcard__avatar" style={{background:t.avatarColor}}>
                  {t.avatar}
                </div>
                <div>
                  <div className="tcard__name">{t.name}</div>
                  <div className="tcard__role">{t.role}</div>
                </div>
                {i === active && (
                  <div className="tcard__active-badge">✓ مختار</div>
                )}
              </div>

              {/* Card background quote */}
              <div className="tcard__bg-quote" aria-hidden="true">"</div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="testi__nav">
          <button className="testi__arrow" onClick={() => go(-1)} aria-label="السابق">
            <span>→</span>
          </button>
          <div className="testi__dots">
            {testimonials.map((_,i) => (
              <button
                key={i}
                className={`testi__dot ${i===active?'testi__dot--on':''}`}
                onClick={() => setActive(i)}
                aria-label={`التقييم ${i+1}`}
              />
            ))}
          </div>
          <button className="testi__arrow" onClick={() => go(1)} aria-label="التالي">
            <span>←</span>
          </button>
        </div>

        {/* Bottom trust bar */}
        <div className="testi__trust">
          {[
            { n: '+١٠٠٠', t: 'طالب سعيد' },
            { n: '٤.٩/٥', t: 'متوسط التقييم' },
            { n: '٩٣٪',  t: 'معدل التوصية' },
          ].map(item => (
            <div key={item.t} className="testi__trust-item">
              <span className="testi__trust-n">{item.n}</span>
              <span className="testi__trust-t">{item.t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
