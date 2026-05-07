import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'
import './Contact.css'

const INIT = { name: '', email: '', message: '' }

const validate = {
  name:    v => !v.trim() ? 'الاسم مطلوب' : v.trim().length < 3 ? 'يجب أن يكون الاسم ٣ أحرف على الأقل' : '',
  email:   v => !v.trim() ? 'البريد الإلكتروني مطلوب' : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'صيغة البريد غير صحيحة' : '',
  message: v => !v.trim() ? 'الرسالة مطلوبة' : v.trim().length < 10 ? 'يجب أن تكون الرسالة ١٠ أحرف على الأقل' : '',
}

export default function Contact() {
  const [form,     setForm]     = useState(INIT)
  const [errors,   setErrors]   = useState(INIT)
  const [touched,  setTouched]  = useState(INIT)
  const [loading,  setLoading]  = useState(false)
  const [success,  setSuccess]  = useState(false)
  const leftRef  = useScrollReveal()
  const rightRef = useScrollReveal({ threshold: 0.08 })

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (touched[name]) setErrors(er => ({ ...er, [name]: validate[name](value) }))
  }
  const onBlur = (e) => {
    const { name, value } = e.target
    setTouched(t => ({ ...t, [name]: true }))
    setErrors(er => ({ ...er, [name]: validate[name](value) }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const newErrors = { name: validate.name(form.name), email: validate.email(form.email), message: validate.message(form.message) }
    setErrors(newErrors)
    setTouched({ name: true, email: true, message: true })
    if (Object.values(newErrors).some(Boolean)) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSuccess(true)
      setForm(INIT)
      setTouched(INIT)
      setErrors(INIT)
      setTimeout(() => setSuccess(false), 4000)
    }, 1000)
  }

  return (
    <section id="contact" className="contact">
      <div className="container contact__inner">

        {/* ── Info side ── */}
        <div className="contact__info reveal-right" ref={leftRef}>
          <span className="section-badge">📬 تواصل معنا</span>
          <h2 className="section-title" style={{textAlign:'right', marginBottom:'16px'}}>
            هل لديك سؤال؟<br />
            <span style={{color:'var(--primary)'}}>نحن هنا لك</span>
          </h2>
          <p className="contact__desc">
            سواء كان لديك استفسار عن الكورس أو تريد معرفة المزيد، فريقنا جاهز
            للرد عليك خلال ٢٤ ساعة.
          </p>

          <div className="contact__channels">
            {[
              { icon:'📧', label:'البريد الإلكتروني', value:'hello@skillup.com', color:'#eff6ff' },
              { icon:'💬', label:'واتساب',            value:'+20 100 000 0000',   color:'#f0fdf4' },
              { icon:'⏰', label:'ساعات الدعم',       value:'السبت – الخميس، ٩ص – ٩م', color:'#fff7ed' },
            ].map(c => (
              <div key={c.label} className="contact__channel" style={{'--ch-bg': c.color}}>
                <div className="contact__channel-icon">{c.icon}</div>
                <div>
                  <div className="contact__channel-label">{c.label}</div>
                  <div className="contact__channel-value">{c.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Form side ── */}
        <div className="contact__form-wrap reveal-left" ref={rightRef}>
          {success && (
            <div className="contact__success">
              <span className="contact__success-icon">✅</span>
              <div>
                <strong>تم الإرسال بنجاح!</strong>
                <p>سنرد عليك في أقرب وقت ممكن.</p>
              </div>
            </div>
          )}

          <form className="cform" onSubmit={onSubmit} noValidate>
            <h3 className="cform__title">أرسل لنا رسالة</h3>

            {/* Name */}
            <div className={`cfield ${errors.name && touched.name ? 'cfield--error' : ''} ${!errors.name && touched.name ? 'cfield--ok' : ''}`}>
              <label className="cfield__label" htmlFor="name">
                الاسم الكامل <span className="cfield__req">*</span>
              </label>
              <div className="cfield__input-wrap">
                <input
                  id="name" name="name" type="text"
                  className="cfield__input"
                  placeholder="أدخل اسمك الكامل"
                  value={form.name}
                  onChange={onChange}
                  onBlur={onBlur}
                />
                {!errors.name && touched.name && <span className="cfield__ok-icon">✓</span>}
              </div>
              {errors.name && touched.name && (
                <span className="cfield__error" role="alert">⚠ {errors.name}</span>
              )}
            </div>

            {/* Email */}
            <div className={`cfield ${errors.email && touched.email ? 'cfield--error' : ''} ${!errors.email && touched.email ? 'cfield--ok' : ''}`}>
              <label className="cfield__label" htmlFor="email">
                البريد الإلكتروني <span className="cfield__req">*</span>
              </label>
              <div className="cfield__input-wrap">
                <input
                  id="email" name="email" type="email"
                  className="cfield__input"
                  placeholder="example@email.com"
                  value={form.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  dir="ltr"
                />
                {!errors.email && touched.email && <span className="cfield__ok-icon">✓</span>}
              </div>
              {errors.email && touched.email && (
                <span className="cfield__error" role="alert">⚠ {errors.email}</span>
              )}
            </div>

            {/* Message */}
            <div className={`cfield ${errors.message && touched.message ? 'cfield--error' : ''} ${!errors.message && touched.message ? 'cfield--ok' : ''}`}>
              <label className="cfield__label" htmlFor="message">
                رسالتك <span className="cfield__req">*</span>
              </label>
              <div className="cfield__input-wrap">
                <textarea
                  id="message" name="message"
                  className="cfield__input cfield__textarea"
                  placeholder="اكتب رسالتك هنا..."
                  value={form.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  rows={5}
                />
              </div>
              {errors.message && touched.message && (
                <span className="cfield__error" role="alert">⚠ {errors.message}</span>
              )}
              <span className="cfield__counter">{form.message.length} / ٥٠٠</span>
            </div>

            <button
              type="submit"
              className={`btn btn-primary btn-lg cform__submit ${loading ? 'cform__submit--loading' : ''}`}
              disabled={loading}
            >
              {loading
                ? <><span className="cform__spinner" />جارٍ الإرسال...</>
                : <>إرسال الرسالة <span>📨</span></>
              }
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
