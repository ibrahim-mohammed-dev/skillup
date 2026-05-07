import { useEffect, useRef } from 'react'

/**
 * useScrollReveal
 * Adds the class `is-visible` to the returned ref element when it enters
 * the viewport. CSS handles the actual animation via that class.
 *
 * @param {object} options
 * @param {number} options.threshold  – 0-1, how much of the element must be visible (default 0.12)
 * @param {string} options.rootMargin – IntersectionObserver rootMargin  (default '0px')
 */
export function useScrollReveal({ threshold = 0.12, rootMargin = '0px' } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('is-visible')
          observer.unobserve(el) // fire once
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return ref
}
