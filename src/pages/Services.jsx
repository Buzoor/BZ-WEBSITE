import { useState } from 'react'
import { services } from '../content/services'
import SectionHeading from '../components/SectionHeading'
import WhatsAppButton from '../components/WhatsAppButton'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'

export default function Services() {
  const [active, setActive] = useState(0)
  const service = services[active]

  return <>
    <PageHero
      className="services-hero"
      eyebrow="Capabilities / 05 divisions"
      title={<>What can we help<br/><em>you bring to life?</em></>}
      description="From strategy to execution, explore the creative capabilities that move ideas forward."
      image="/assets/images/hero/services-hero-creative-studio.png"
      imagePosition="65% center"
    />
    <section className="service-explorer section-pad">
      <div className="service-tabs">
        {services.map((item, index) => <button
          key={item.slug}
          className={index === active ? 'active' : ''}
          onClick={() => setActive(index)}
          aria-pressed={index === active}
        >
          <span className="mono">{item.number}</span>{item.name}
        </button>)}
      </div>
      <div className="service-detail">
        <div className="service-detail__image-wrapper">
          <img
            key={service.slug}
            className="service-detail__image"
            src={service.image}
            alt={service.imageAlt}
            loading="lazy"
          />
        </div>
        <span className="eyebrow">{service.label}</span>
        <h2>{service.name}</h2>
        <p>{service.short}</p>
        <div className="scope">
          <span className="mono">WHAT'S INSIDE</span>
          {service.scope.map(item => <span key={item}>{item}</span>)}
        </div>
        <WhatsAppButton message={`Hello BZ Concept, I'm interested in your ${service.name} services. I'd like to discuss a potential project.`}>Discuss this service</WhatsAppButton>
      </div>
    </section>
    <section className="approach section-pad dark">
      <Reveal><SectionHeading light eyebrow="How we work" title="A clear process. A flexible mind."/></Reveal>
      <div className="approach-grid">
        {['Listen closely.', 'Find the signal.', 'Make it matter.', 'Keep it moving.'].map((step, index) => <Reveal key={step}>
          <article><span className="mono">0{index + 1}</span><h3>{step}</h3><p>We bring the right questions, tools and collaborators to the moment.</p></article>
        </Reveal>)}
      </div>
    </section>
    <section className="simple-cta">
      <h2>Have a project<br/><em>in mind?</em></h2>
      <WhatsAppButton/>
    </section>
  </>
}
