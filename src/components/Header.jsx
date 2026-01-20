import { site } from "../content/site"
import useScrollPosition from "../hooks/useScrollPosition"

const Header = () => {
  const scrollY = useScrollPosition()
  const isScrolled = scrollY > 40
  const { layoutUsage, branding, company, hero } = site

  return (
    <header className={`header ${isScrolled ? "header--scrolled" : ""}`}>
      <div
        className={`section-inner section-inner--${layoutUsage.header.width} section-inner--gutter-${layoutUsage.header.gutter}`}
      >
        <a className="logo" href="#top" aria-label={company.name}>
          <img src={branding.logoPath} alt={`${company.name} logotyp`} />
          <span>{company.name}</span>
        </a>
        {hero.secondaryAction?.label ? (
          <a className="header-cta" href={`#${hero.secondaryAction.target}`}>
            {hero.secondaryAction.label}
          </a>
        ) : null}
      </div>
    </header>
  )
}

export default Header
