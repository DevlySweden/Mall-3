import { site } from "../content/site"

const Contact = () => {
  const { contactSection, contact, company, layoutUsage } = site

  const handleSubmit = (event) => {
    if (contactSection.form?.submitBehavior === "mock") {
      event.preventDefault()
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div
        className={`section-inner section-inner--${layoutUsage.contact.width} section-inner--gutter-${layoutUsage.contact.gutter}`}
      >
        <div className="section-intro">
          <h2 id="contact-title">{contactSection.sectionTitle}</h2>
          <p>{contactSection.sectionText}</p>
        </div>
        <div className="contact-grid">
          <div className="contact-details">
            <h3>{company.name}</h3>
            <p>{company.description}</p>
            <div className="contact-list">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s+/g, "")}`}>
                {contact.phone}
              </a>
              <p>{company.location}</p>
              <a href={`https://${company.domain}`}>{company.domain}</a>
            </div>
          </div>
          {contactSection.form?.enabled ? (
            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                <span>{contactSection.form.fields.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  placeholder={contactSection.form.fields.namePlaceholder}
                />
              </label>
              <label>
                <span>{contactSection.form.fields.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  placeholder={contactSection.form.fields.emailPlaceholder}
                />
              </label>
              <label>
                <span>{contactSection.form.fields.messageLabel}</span>
                <textarea
                  name="message"
                  rows="5"
                  placeholder={contactSection.form.fields.messagePlaceholder}
                />
              </label>
              <button type="submit">{contactSection.form.fields.submitText}</button>
              <p className="contact-form__disclaimer">
                {contactSection.form.disclaimerText}
              </p>
            </form>
          ) : null}
        </div>
      </div>
    </section>
  )
}

export default Contact
