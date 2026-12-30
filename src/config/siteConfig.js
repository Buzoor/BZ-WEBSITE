export const siteConfig = {
  businessName: 'BZ Concept',
  whatsappNumber: '2347068170263',
  email: 'EMAIL_PLACEHOLDER',
  instagram: 'https://instagram.com/PLACEHOLDER',
  linkedin: 'https://linkedin.com/company/PLACEHOLDER',
  youtube: 'https://youtube.com/@PLACEHOLDER',
  websiteUrl: 'https://example.com',
  whatsappMessage: 'Hello BZ Concept, I came across your website and would like to book a discovery call to discuss a project or business idea.',
}

export function getWhatsAppUrl(message = siteConfig.whatsappMessage) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}
