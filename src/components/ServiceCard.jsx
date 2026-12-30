import { Link } from 'react-router-dom'
import WhatsAppButton from './WhatsAppButton'
export default function ServiceCard({ service, featured = false }) {
  return <article className={`service-card ${featured ? 'service-card-featured' : ''}`}>
    <div className="service-card__image-wrapper">
      <img className="service-card__image" src={service.image} alt={service.imageAlt} loading="lazy" />
    </div>
    <div className="service-card-top"><span className="mono">{service.number}</span><span className="service-label">{service.label}</span></div>
    <h3>{service.name}</h3>
    <p>{service.short}</p>
    <div className="service-card-bottom"><Link className="text-link" to={`/services#${service.slug}`}>Explore service</Link><WhatsAppButton className="service-enquire" message={`Hello BZ Concept, I'm interested in your ${service.name} services. I'd like to discuss a potential project.`}>Enquire</WhatsAppButton></div>
  </article>
}
