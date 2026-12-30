export default function PageHero({ eyebrow, title, description, className = '', image, imagePosition = 'center', children }) {
  return <section className={`page-hero ${image ? 'page-hero-has-image' : ''} ${className}`}>
    {image && <><img className="page-hero-image" src={image} alt="" aria-hidden="true" fetchPriority="high" style={{ objectPosition: imagePosition }}/><div className="page-hero-overlay" aria-hidden="true"/></>}
    <div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></div><div className="page-hero-aside"><p>{description}</p>{children}</div>
  </section>
}
