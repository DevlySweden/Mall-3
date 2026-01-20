import { projects } from "../content/projects"
import { site } from "../content/site"

const Projects = () => {
  const { layoutUsage } = site
  const items = projects.items.slice(0, projects.maxItems)

  return (
    <section className="section projects" id="projects" aria-labelledby="projects-title">
      <div
        className={`section-inner section-inner--${layoutUsage.projects.width} section-inner--gutter-${layoutUsage.projects.gutter}`}
      >
        <div className="section-intro">
          <h2 id="projects-title">{projects.sectionTitle}</h2>
          <p>{projects.sectionText}</p>
        </div>
        <div className="projects-stack">
          {items.map((item, index) => {
            const width = projects.widthPattern[index % projects.widthPattern.length]
            const isReversed = index % 2 !== 0
            const isOffset = index === 1

            return (
              <article
                className={`project project--${width} ${isReversed ? "project--reversed" : ""} ${isOffset ? "project--offset" : ""}`}
                key={item.title}
              >
                <div className="project__media">
                  <img src={item.imagePath} alt={item.title} loading="lazy" />
                </div>
                <div className="project__content">
                  <p className="project__meta">{item.meta}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects
