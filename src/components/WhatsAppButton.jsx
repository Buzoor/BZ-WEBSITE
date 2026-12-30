import { getWhatsAppUrl } from '../config/siteConfig'

export default function WhatsAppButton({ children = 'Book a discovery call', message, className = '' }) {
  return <a className={`button button-dark ${className}`} href={getWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer">{children}</a>
}
