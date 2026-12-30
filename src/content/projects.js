// Replace these clearly marked sample entries with approved project content and media.
export const projects = [
  { slug: 'project-placeholder-01', title: 'Project placeholder 01', client: 'Client / brand placeholder', category: 'Brand strategy + identity', type: 'featured', featured: true, description: 'A future case study will live here: the question, the thinking and the work that moved it forward.', challenge: 'Project challenge placeholder — replace with the real brief.', insight: 'Strategic insight placeholder — replace with the real learning.', approach: 'Creative approach placeholder — replace with the real approach.', execution: 'Execution placeholder — replace with the real deliverables.', outcome: 'Outcome placeholder — add only when documented.', cover: '/assets/images/portfolio/project-placeholder-01-cover.svg', images: [], detailLink: '/work/project-placeholder-01' },
  { slug: 'project-placeholder-02', title: 'Project placeholder 02', client: 'Client / brand placeholder', category: 'Film + storytelling', type: 'video', description: 'A future story about an idea becoming an experience.', challenge: 'Project challenge placeholder — replace with the real brief.', insight: 'Strategic insight placeholder — replace with the real learning.', approach: 'Creative approach placeholder — replace with the real approach.', execution: 'Execution placeholder — replace with the real deliverables.', outcome: 'Outcome placeholder — add only when documented.', cover: '/assets/images/portfolio/project-placeholder-02-cover.svg', images: [], videoUrl: '', detailLink: '/work/project-placeholder-02' },
  { slug: 'project-placeholder-03', title: 'Project placeholder 03', client: 'Client / brand placeholder', category: 'Creative technology', type: 'graphic', description: 'A future case study exploring new tools, new forms and new possibilities.', challenge: 'Project challenge placeholder — replace with the real brief.', insight: 'Strategic insight placeholder — replace with the real learning.', approach: 'Creative approach placeholder — replace with the real approach.', execution: 'Execution placeholder — replace with the real deliverables.', outcome: 'Outcome placeholder — add only when documented.', cover: '/assets/images/portfolio/project-placeholder-03-cover.svg', images: [], detailLink: '/work/project-placeholder-03' },
  { slug: 'storytelling-filmmaking', title: 'Storytelling & Filmmaking', client: 'The Short Film Verse', category: 'Film & storytelling', type: 'video', description: 'A film-led project bringing stories and audiences together through thoughtful visual storytelling.', challenge: 'Project challenge placeholder — replace with the real brief.', insight: 'Strategic insight placeholder — replace with the real learning.', approach: 'Creative approach placeholder — replace with the real approach.', execution: 'Film and storytelling work.', outcome: 'Outcome placeholder — add only when documented.', cover: '/assets/images/portfolio/designs/short-film-verse-showcase.jpg', images: [], videoUrl: '', detailLink: '/work/storytelling-filmmaking' },
  { slug: 'creative-campaign', title: 'Creative Campaign', client: 'Ochel Foods', category: 'Creative campaigns', type: 'graphic', description: 'A bold campaign concept designed to make a product launch stand out and invite people in.', challenge: 'Project challenge placeholder — replace with the real brief.', insight: 'Strategic insight placeholder — replace with the real learning.', approach: 'Creative approach placeholder — replace with the real approach.', execution: 'Campaign concept and visual design.', outcome: 'Outcome placeholder — add only when documented.', cover: '/assets/images/portfolio/designs/ochel-foods-pizza-promo.png', images: [], detailLink: '/work/creative-campaign' },
]

export const featuredProject = projects.find(project => project.featured)

export const designSlides = [
  ['cabinetmaker-engagement-campaign.png', 'Cabinetmaker Profit System', 'Engagement campaign', 'brand'],
  ['adeola-stitches-independence-day.png', 'Adeola Stitches', 'Independence Day campaign', 'brand'],
  ['ochel-foods-pizza-promo.png', 'Ochel Foods', 'Pizza promotion', 'brand'],
  ['opilums-food-pastry-brand.jpg', 'Opilums', 'Food and pastry campaign', 'brand'],
  ['ochel-foods-pizza-social.jpg', 'Ochel Foods', 'Pizza social campaign', 'brand'],
  ['sa-collectionz-black-friday.jpg', 'SA Collectionz', 'Black Friday campaign', 'brand'],
  ['sa-collectionz-promo-sale.jpg', 'SA Collectionz', 'Promotional campaign', 'brand'],
  ['tiknet-wifi-launch-campaign.jpg', 'Tiknet Africa', 'Wi-Fi launch campaign', 'campaigns'],
  ['thrivewell-parents-to-be-conference.jpg', 'ThriveWell Life Network', 'Parents to Be conference', 'campaigns'],
  ['rockstar-growth-lab-game-night.jpg', 'Rockstar Growth Lab', 'Game night campaign', 'campaigns'],
  ['tiknet-wifi-network-campaign.jpg', 'Tiknet Africa', 'Network campaign', 'campaigns'],
  ['tiknet-level-up-campaign.jpg', 'Tiknet Africa', 'Level Up campaign', 'campaigns'],
  ['tiknet-connectivity-campaign.jpg', 'Tiknet Africa', 'Connectivity campaign', 'campaigns'],
  ['tiknet-family-shield-campaign.jpg', 'Tiknet Africa', 'Family Shield campaign', 'campaigns'],
  ['rockstar-growth-lab-virtual-sprint.jpg', 'Rockstar Growth Lab', 'Virtual Sprint campaign', 'campaigns'],
  ['short-film-verse-showcase.jpg', 'The Short Film Verse', 'Showcase campaign', 'film'],
  ['short-film-verse-cast.jpg', 'The Short Film Verse', 'Cast campaign', 'film'],
  ['ai-in-business-website-design.jpg', 'AI in Business', 'Website design', 'ai'],
  ['ai-in-business-graphic-design.jpg', 'AI in Business', 'Graphic design', 'ai'],
  ['ai-in-business-creative-campaign.jpg', 'AI in Business', 'Creative campaign', 'ai'],
].map(([file, client, category, group], index) => ({
  slug: `design-${index + 1}`,
  title: `${client} — ${category}`,
  client,
  category,
  group,
  type: 'graphic',
  description: `${category} design for ${client}.`,
  cover: `/assets/images/portfolio/designs/${file}`,
  videoUrl: '',
}))

export const graphicProjects = [...projects.filter(project => project.type === 'graphic'), ...designSlides]
export const videoProjects = projects.filter(project => project.type === 'video')
