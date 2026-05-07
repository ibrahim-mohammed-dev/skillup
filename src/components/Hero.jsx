import { useEffect, useRef } from 'react'
import './Hero.css'

export default function Hero() {
  const titleRef = useRef(null)

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
  }

  // Stagger title words on mount
  useEffect(() => {
    const el = titleRef.current
    if (!el) return
    el.querySelectorAll('.hero__word').forEach((word, i) => {
      word.style.transitionDelay = `${i * 0.07}s`
      word.classList.add('hero__word--in')
    })
  }, [])

  return (
    <section id="hero" className="hero">
      {/* Background layers */}
      <div className="hero__canvas" aria-hidden="true">
        <div className="hero__mesh" />
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
        <div className="hero__grid" />
        <div className="noise-overlay" />
      </div>

      <div className="container hero__inner">

        {/* ── Left: Text content ── */}
        <div className="hero__content">

          {/* Social proof pill */}
          <div className="hero__pill">
            <div className="hero__pill-avatars">
              {['أ','س','م','ن'].map((l,i) => (
                <span key={i} className="hero__mini-avatar" style={{background: ['#2563eb','#7c3aed','#059669','#d97706'][i]}}>
                  {l}
                </span>
              ))}
            </div>
            <span className="hero__pill-text">انضم إلى <strong>+١٠٠٠</strong> طالب يتعلمون الآن</span>
            <span className="hero__pill-dot" aria-label="مباشر" />
          </div>

          {/* Headline */}
          <h1 className="hero__title" ref={titleRef}>
            {['ابدأ', 'رحلتك', 'في', 'تعلم'].map((w,i) => (
              <span key={i} className="hero__word">{w} </span>
            ))}
            <span className="hero__highlight-wrap">
              <span className="hero__word hero__word--accent">المهارات الرقمية</span>
              <svg className="hero__underline-svg" viewBox="0 0 300 12" preserveAspectRatio="none">
                <path d="M2,9 C80,2 200,2 298,9" stroke="url(#u)" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
                <defs>
                  <linearGradient id="u" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#f97316"/>
                    <stop offset="100%" stopColor="#facc15"/>
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="hero__word"> الآن</span>
          </h1>

          <p className="hero__desc">
            منصة SkillUp تقدم لك محتوى تعليميًا عمليًا وشاملًا بأسلوب
            مبسط. طوّر مهاراتك الرقمية وافتح آفاقًا جديدة في مسيرتك المهنية
            من أول درس.
          </p>

          {/* CTA buttons */}
          <div className="hero__actions">
            <button className="btn btn-cta btn-lg hero__cta-main" onClick={() => scrollTo('#pricing')}>
              <span className="hero__cta-icon">🚀</span>
              ابدأ الآن — ٥٠٠ جنيه فقط
            </button>
            <button className="btn btn-ghost hero__cta-sec" onClick={() => scrollTo('#features')}>
              <span className="hero__play-icon">▶</span>
              شاهد كيف يعمل
            </button>
          </div>

          {/* Trust bar */}
          <div className="hero__trust">
            {[
              { icon: '🔒', text: 'دفع آمن 100%' },
              { icon: '↩',  text: 'ضمان استرداد 7 أيام' },
              { icon: '♾',  text: 'وصول مدى الحياة' },
            ].map(t => (
              <span key={t.text} className="hero__trust-item">
                <span>{t.icon}</span> {t.text}
              </span>
            ))}
          </div>
        </div>

        {/* ── Right: Visual ── */}
        <div className="hero__visual" aria-hidden="true">
          {/* Main card */}
          <div className="hero__card hero__card--main">
            <div className="hero__card-header">
              <div className="hero__card-thumb">
                <span className="hero__card-play">▶</span>
              </div>
              <div>
                <div className="hero__card-badge">🔴 مباشر الآن</div>
                <div className="hero__card-title">تطوير الويب من الصفر</div>
                <div className="hero__card-meta">⭐ 4.9 · 12 درس · 38 ساعة</div>
              </div>
            </div>
            <div className="hero__progress-wrap">
              <div className="hero__progress-head">
                <span>إكمالك للكورس</span>
                <span className="hero__progress-num">68%</span>
              </div>
              <div className="hero__progress-track">
                <div className="hero__progress-fill" style={{ width:'68%' }} />
              </div>
            </div>
            <div className="hero__card-lessons">
              {[
                { done: true,  label: 'مقدمة HTML + CSS' },
                { done: true,  label: 'JavaScript الأساسيات' },
                { done: false, label: 'React.js من الصفر', active: true },
                { done: false, label: 'Node.js والـ Backend' },
              ].map((l,i) => (
                <div key={i} className={`hero__lesson ${l.active ? 'hero__lesson--active' : ''}`}>
                  <span className={`hero__lesson-dot ${l.done ? 'hero__lesson-dot--done' : ''} ${l.active ? 'hero__lesson-dot--active' : ''}`} />
                  <span className="hero__lesson-label">{l.label}</span>
                  {l.done && <span className="hero__lesson-check">✓</span>}
                  {l.active && <span className="hero__lesson-now">الآن</span>}
                </div>
              ))}
            </div>
          </div>

          {/* Floating chips */}
          <div className="hero__chip hero__chip--1">
            <span className="hero__chip-icon">🏆</span>
            <div>
              <div className="hero__chip-title">شهادة معتمدة</div>
              <div className="hero__chip-sub">عند إتمام الكورس</div>
            </div>
          </div>
          <div className="hero__chip hero__chip--2">
            <span className="hero__chip-icon">📈</span>
            <div>
              <div className="hero__chip-title">+٨٥٪ من طلابنا</div>
              <div className="hero__chip-sub">حصلوا على وظيفة</div>
            </div>
          </div>
          <div className="hero__chip hero__chip--3">
            <div className="hero__chip-rating">4.9 ⭐</div>
            <div className="hero__chip-sub">تقييم الطلاب</div>
          </div>
        </div>
      </div>

      {/* Stats ribbon */}
      <div className="container">
        <div className="hero__stats">
          {[
            { value: '+١٠٠٠', label: 'طالب مسجّل', icon: '👥' },
            { value: '+٥٠',   label: 'ساعة محتوى',  icon: '🎬' },
            { value: '٤.٩',   label: 'متوسط التقييم', icon: '⭐' },
            { value: '٩٣٪',   label: 'معدل الإكمال', icon: '🏅' },
          ].map((s) => (
            <div key={s.label} className="hero__stat">
              <span className="hero__stat-icon">{s.icon}</span>
              <span className="hero__stat-value">{s.value}</span>
              <span className="hero__stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
