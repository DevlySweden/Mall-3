import { useEffect, useMemo, useRef, useState } from "react"
import { gallery } from "../content/gallery"
import { site } from "../content/site"
import useReducedMotion from "../hooks/useReducedMotion"

const Gallery = () => {
  const { layoutUsage } = site
  const prefersReducedMotion = useReducedMotion()
  const railRef = useRef(null)
  const firstCardRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  const arrowBehavior = useMemo(() => {
    if (prefersReducedMotion) {
      return "auto"
    }
    return "smooth"
  }, [prefersReducedMotion])

  useEffect(() => {
    const rail = railRef.current
    if (!rail) {
      return
    }

    let ticking = false
    const update = () => {
      const maxScroll = rail.scrollWidth - rail.clientWidth
      setCanScrollLeft(rail.scrollLeft > 1)
      setCanScrollRight(rail.scrollLeft < maxScroll - 1)
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        ticking = true
        window.requestAnimationFrame(update)
      }
    }

    update()
    rail.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", update)

    let resizeObserver
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(update)
      resizeObserver.observe(rail)
    }

    return () => {
      rail.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", update)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
    }
  }, [])

  const handleArrowClick = (direction) => {
    const rail = railRef.current
    if (!rail) {
      return
    }

    const cardWidth = firstCardRef.current?.offsetWidth || 0
    const step = cardWidth + gallery.behavior.gapPx

    rail.scrollBy({
      left: direction * step,
      behavior: arrowBehavior,
    })
  }

  const showArrowsDesktop = gallery.behavior.showArrowsDesktop
  const hideScrollbar = gallery.behavior.hideScrollbar

  return (
    <section
      className={`section gallery ${showArrowsDesktop ? "" : "gallery--arrows-off"} ${hideScrollbar ? "gallery--hide-scrollbar" : ""} ${canScrollLeft ? "gallery--can-left" : "gallery--at-start"} ${canScrollRight ? "gallery--can-right" : "gallery--at-end"}`}
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div
        className={`section-inner section-inner--${layoutUsage.gallery.width} section-inner--gutter-${layoutUsage.gallery.gutter}`}
      >
        <div className="section-intro reveal">
          <h2 id="gallery-title">{gallery.sectionTitle}</h2>
          <p>{gallery.sectionText}</p>
        </div>
        <div className="gallery__rail-wrap">
          <button
            className="gallery__arrow gallery__arrow--left"
            type="button"
            onClick={() => handleArrowClick(-1)}
            aria-label="Scrolla åt vänster"
            disabled={!canScrollLeft}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M15.5 5.5L8.5 12l7 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <div className="gallery__rail">
          <div
            className="gallery__scroller"
            tabIndex={0}
            aria-label={gallery.sectionTitle}
            ref={railRef}
            style={{
              "--gallery-aspect": gallery.behavior.aspectRatio,
              "--g-cols": gallery.behavior.desktopColumns,
              "--g-gap": `${gallery.behavior.gapPx}px`,
              "--g-edge": `${gallery.behavior.edgePaddingPx}px`,
              scrollBehavior: gallery.behavior.scrollBehavior,
            }}
          >
            {gallery.images.map((image, index) => (
              <div
                className="gallery__card"
                key={image.src}
                ref={index === 0 ? firstCardRef : null}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  style={{ objectFit: gallery.behavior.imageFit }}
                />
              </div>
            ))}
          </div>
          <span className="gallery__fade gallery__fade--left" aria-hidden="true" />
          <span className="gallery__fade gallery__fade--right" aria-hidden="true" />
          </div>
          <button
            className="gallery__arrow gallery__arrow--right"
            type="button"
            onClick={() => handleArrowClick(1)}
            aria-label="Scrolla åt höger"
            disabled={!canScrollRight}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path
                d="M8.5 5.5l7 6.5-7 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Gallery
