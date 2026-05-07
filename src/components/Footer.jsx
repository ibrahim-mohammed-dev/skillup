import { footerLinks } from '../data/mockData'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  const scrollTo = (e, href) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="container footer__grid">

          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-mark">S</div>
              <span className="footer__logo-text">Skill<span>Up</span></span>
            </div>
            <p className="footer__tagline">
              تعلّم. طوّر. ارتقِ. منصة تعليمية رقمية متخصصة تمكّن الشباب
              العربي من الوصول لفرص عمل حقيقية.
            </p>
            <div className="footer__socials">
              {[
                { s: '𝕏', l: 'تويتر' },
                { s: 'in', l: 'لينكدإن' },
                { s: 'f', l: 'فيسبوك' },
                { s: '▶', l: 'يوتيوب' },
              ].map(s => (
                <button key={s.l} className="footer__social" aria-label={s.l}>{s.s}</button>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="footer__col">
            <h4 className="footer__col-title">روابط سريعة</h4>
            <ul>
              {footerLinks.map(l => (
                <li key={l.href}>
                  <a href={l.href} className="footer__link" onClick={(e) => scrollTo(e, l.href)}>
                    <span className="footer__link-arrow">←</span> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__col-title">تواصل معنا</h4>
            <ul className="footer__contact-list">
              <li>📧 hello@skillup.com</li>
              <li>💬 +20 100 000 0000</li>
              <li>📍 القاهرة، مصر</li>
              <li>⏰ السبت – الخميس</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__col">
            <h4 className="footer__col-title">النشرة البريدية</h4>
            <p className="footer__newsletter-desc">نصائح ومحتوى مجاني كل أسبوع مباشرة لبريدك.</p>
            <div className="footer__newsletter">
              <input
                type="email"
                placeholder="بريدك@مثال.com"
                className="footer__email"
                aria-label="البريد الإلكتروني"
                dir="ltr"
              />
              <button
                className="footer__subscribe"
                onClick={() => alert('شكرًا! تم تسجيل بريدك.')}
                aria-label="اشتراك"
              >←</button>
            </div>
            <p className="footer__newsletter-note">بدون إزعاج · يمكنك إلغاء الاشتراك في أي وقت</p>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copy">© {year} SkillUp. جميع الحقوق محفوظة.</p>
          <div className="footer__legal">
            <a href="#" className="footer__legal-link">سياسة الخصوصية</a>
            <span>·</span>
            <a href="#" className="footer__legal-link">الشروط والأحكام</a>
            <span>·</span>
            <a href="#" className="footer__legal-link">خريطة الموقع</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
