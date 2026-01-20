import { site } from "../content/site"

const Hero = () => {
  const { hero, layoutUsage } = site

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div
        className="hero__media"
        style={{ backgroundImage: `url(${hero.imagePath})` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div
        className={`section-inner section-inner--${layoutUsage.hero.width} section-inner--gutter-${layoutUsage.hero.gutter}`}
      >
        <div className="hero__content">
          {hero.badge ? <p className="hero__badge">{hero.badge}</p> : null}
          <h1 id="hero-title">{hero.headline}</h1>
          <p className="hero__subtext">{hero.subtext}</p>
          {hero.secondaryAction?.label ? (
            <a className="hero__link" href={`#${hero.secondaryAction.target}`}>
              {hero.secondaryAction.label}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default Hero
