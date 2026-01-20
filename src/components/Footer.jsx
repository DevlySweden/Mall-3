import { site } from "../content/site"

const Footer = () => {
  const year = new Date().getFullYear()
  const text = site.footer.textTemplate
    .replace("{YEAR}", year)
    .replace("{COMPANY}", site.company.name)

  return (
    <footer className="footer">
      <div
        className={`section-inner section-inner--${site.layoutUsage.footer.width} section-inner--gutter-${site.layoutUsage.footer.gutter}`}
      >
        <p>{text}</p>
      </div>
    </footer>
  )
}

export default Footer
