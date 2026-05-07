import { useScrollReveal } from '../hooks/useScrollReveal'
import { features } from '../data/mockData'
import './Features.css'

export default function Features() {
  const headerRef = useScrollReveal()
  const gridRef   = useScrollReveal({ threshold: 0.06 })

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header reveal" ref={headerRef}>
          <span className="section-badge">✦ لماذا SkillUp؟</span>
          <h2 className="section-title">كل ما تحتاجه في مكان واحد</h2>
          <p className="section-subtitle">
            صممنا كل تفصيلة في المنصة لتضمن لك أفضل تجربة تعلم
            وأسرع وصول إلى سوق العمل.
          </p>
        </div>

        <div className="features__grid stagger-children" ref={gridRef}>
          {features.map((f, i) => (
            <article key={f.id} className="fcard" data-index={i}>
              <div className="fcard__icon-ring">
                <div className="fcard__icon-bg">
                  <span className="fcard__icon" role="img" aria-label={f.title}>{f.icon}</span>
                </div>
              </div>
              <h3 className="fcard__title">{f.title}</h3>
              <p className="fcard__desc">{f.description}</p>
              <div className="fcard__footer">
                <span className="fcard__link">اكتشف المزيد ←</span>
              </div>
              <div className="fcard__glow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
