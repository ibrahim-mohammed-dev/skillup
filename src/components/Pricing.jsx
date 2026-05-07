import { useScrollReveal } from '../hooks/useScrollReveal'
import { pricingPlan } from '../data/mockData'
import './Pricing.css'

export default function Pricing() {
  const ref = useScrollReveal({ threshold: 0.1 })

  const handleSubscribe = () =>
    alert('🎉 تم اختيار الخطة بنجاح!\nسيتم التواصل معك قريبًا.')

  return (
    <section id="pricing" className="pricing">
      <div className="pricing__bg" aria-hidden="true">
        <div className="pricing__orb pricing__orb--1" />
        <div className="pricing__orb pricing__orb--2" />
        <div className="noise-overlay" />
      </div>

      <div className="container">
        <div className="section-header" style={{position:'relative',zIndex:1}}>
          <span className="section-badge pricing__badge-pill">💎 الأسعار</span>
          <h2 className="section-title" style={{color:'white'}}>استثمار يستحق كل قرش</h2>
          <p className="section-subtitle" style={{color:'rgba(255,255,255,0.6)'}}>
            سعر واحد · وصول مدى الحياة · نتائج حقيقية تُغيّر مسيرتك المهنية
          </p>
        </div>

        <div className="pricing__layout reveal" ref={ref}>
          {/* ── Main card ── */}
          <div className="pcard">
            {/* Animated border */}
            <div className="pcard__border-glow" aria-hidden="true" />

            <div className="pcard__inner">
              {/* Header */}
              <div className="pcard__head">
                <div className="pcard__badge">{pricingPlan.badge}</div>
                <h3 className="pcard__name">{pricingPlan.name}</h3>
              </div>

              {/* Price display */}
              <div className="pcard__price-block">
                <div className="pcard__old-price">
                  <s>١٢٠٠ جنيه</s>
                  <span className="pcard__saving">وفّر ٥٨٪</span>
                </div>
                <div className="pcard__price-row">
                  <span className="pcard__amount">٥٠٠</span>
                  <div className="pcard__price-info">
                    <span className="pcard__currency">جنيه</span>
                    <span className="pcard__period">مرة واحدة فقط</span>
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="pcard__divider" />

              {/* Features */}
              <ul className="pcard__features">
                {pricingPlan.features.map((f, i) => (
                  <li key={i} className="pcard__feature">
                    <span className="pcard__check">✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button className="btn btn-cta btn-lg pcard__cta" onClick={handleSubscribe}>
                <span>🚀</span> اشترك الآن وابدأ فورًا
              </button>
              <p className="pcard__trust">🔒 دفع آمن · ضمان استرداد ٧ أيام · بدون رسوم خفية</p>
            </div>
          </div>

          {/* ── Side benefits ── */}
          <div className="pricing__benefits">
            {[
              { icon:'⚡', t:'وصول فوري',       d:'ابدأ التعلم مباشرة بعد الدفع' },
              { icon:'📱', t:'جميع الأجهزة',     d:'موبايل، تابلت، لابتوب' },
              { icon:'🔄', t:'تحديثات مجانية',   d:'محتوى جديد بشكل دوري' },
              { icon:'💬', t:'مجتمع حصري',       d:'Discord مع +١٠٠٠ طالب' },
              { icon:'🎯', t:'متابعة شخصية',     d:'جلسة Q&A أسبوعية مع المدرب' },
              { icon:'🏆', t:'شهادة احترافية',   d:'معترف بها في سوق العمل' },
            ].map((b,i) => (
              <div key={i} className="benefit-item">
                <div className="benefit-item__icon">{b.icon}</div>
                <div>
                  <div className="benefit-item__title">{b.t}</div>
                  <div className="benefit-item__desc">{b.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Urgency strip */}
        <div className="pricing__urgency">
          <span className="pricing__urgency-dot" />
          <span>العرض محدود — السعر سيرتفع إلى ٨٠٠ جنيه بعد ٣٠ مقعد</span>
        </div>
      </div>
    </section>
  )
}
