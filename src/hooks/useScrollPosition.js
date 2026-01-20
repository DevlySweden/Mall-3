import { useEffect, useState } from "react"

const getScrollY = () => (typeof window === "undefined" ? 0 : window.scrollY)

const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(getScrollY())

  useEffect(() => {
    let ticking = false

    const update = () => {
      setScrollY(getScrollY())
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return scrollY
}

export default useScrollPosition
