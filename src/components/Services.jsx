import { site } from "../content/site"
import useReducedMotion from "../hooks/useReducedMotion"

const Services = () => {
  const { services, layoutUsage, motion } = site
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div
        className={`section-inner section-inner--${layoutUsage.services.width} section-inner--gutter-${layoutUsage.services.gutter}`}
      >
        <div className="section-intro">
          <h2 id="services-title">{services.sectionTitle}</h2>
          <p>{services.sectionText}</p>
        </div>
        <div className="services-list">
          {services.items.map((item, index) => (
            <div
              className="service-item reveal"
              key={item.title}
              style={
                prefersReducedMotion
                  ? undefined
                  : {
                      animationDelay: `${index * motion.staggerMs}ms`,
                      animationDuration: `${motion.durationMs}ms`,
                    }
              }
            >
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
