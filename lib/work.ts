/**
 * Single source of truth for the portfolio.
 * To add a piece: append an entry to `work`. Every page and filter picks it up.
 */

export type DisciplineSlug = 'fashion' | '3d-animation' | 'ar' | 'motion' | 'video'

export interface WorkItem {
  id: string
  title: string
  note: string
  disciplines: DisciplineSlug[]
  /** width / height of the piece */
  ratio: number
  poster: string
  /** short muted loop shown in the grid */
  preview?: string
  /** full local video, played with sound in the viewer */
  video?: string
  youtube?: string
  /** backdrop for transparent stills */
  backdrop?: string
}

const PORTRAIT = 9 / 16
const WIDE = 16 / 9

const local = (
  id: string,
  title: string,
  note: string,
  disciplines: DisciplineSlug[],
  video: string,
  preview: string,
  ratio = PORTRAIT
): WorkItem => ({
  id,
  title,
  note,
  disciplines,
  ratio,
  video,
  poster: `/previews/${preview}.webp`,
  preview: `/previews/${preview}.mp4`,
})

const tube = (
  youtube: string,
  title: string,
  note: string,
  disciplines: DisciplineSlug[],
  ratio = WIDE
): WorkItem => ({
  id: youtube,
  title,
  note,
  disciplines,
  ratio,
  youtube,
  poster: `https://img.youtube.com/vi/${youtube}/maxresdefault.jpg`,
})

const still = (
  id: string,
  title: string,
  note: string,
  disciplines: DisciplineSlug[],
  poster: string,
  ratio: number,
  backdrop?: string
): WorkItem => ({ id, title, note, disciplines, ratio, poster, backdrop })

const render = (n: number) => `/homepage-gallery-images/${n}.webp`

export const work: WorkItem[] = [
  // 3D fashion
  local('princesa', 'Princesa del Cosmos', 'Fashion film with sound design for the Princesa del Cosmos collection.', ['fashion', '3d-animation'], '/product-animation/Colecci%C3%B3n%20Princesa%20del%20Cosmos%201%20WITH%20SFX.mp4', 'princesa'),
  tube('_BE3mULdawo', 'Funtasia digital runway', 'Presented by Cosmic Factory at Costa Rica Fashion Week 2024, the first digital runway in the country.', ['fashion']),
  tube('IUqh41Bs-nw', 'Fruitopia market', 'A Cosmic Factory collection, staged in a supermarket.', ['fashion'], PORTRAIT),
  local('bloke', 'Bloke jersey', '3D garment animation for Cosmic Factory.', ['fashion'], '/homepage-videos/blokecambionumeros.mp4', 'bloke', WIDE),
  still('look-crimson', 'Crimson desert look', 'Digital garment render.', ['fashion'], render(6), 1.38),
  still('look-hydrangea', 'Flower hat and green dress', 'Digital garment render from the Funtasia world.', ['fashion'], render(7), 1.38),
  still('look-lettuce', 'Lechuga dress', 'Digital garment render.', ['fashion'], render(16), 1),
  still('look-wings', 'Winged look', 'Digital garment render.', ['fashion'], render(1), 1.38),
  still('look-jackets', 'Puffer jackets', 'Digital garment render, front and back.', ['fashion'], render(12), 1.36),
  still('look-field', 'Bloke in the field', 'Digital garment render.', ['fashion'], render(2), 1.38),

  // 3D animation
  local('cosmic-casino', 'Cosmic Casino', 'A slot machine that pays out in garments, for Cosmic Factory.', ['3d-animation', 'fashion'], '/product-animation/COSMIC%20CASINO%20ANIMATION.mp4', 'cosmic-casino'),
  local('bodega-lamp', 'Bodega lamp', '3D product animation for a design lamp.', ['3d-animation'], '/homepage-videos/bodegalamp.mp4', 'bodega-lamp'),
  local('chess', 'The winning move', 'Glass chess set animated for a social campaign.', ['3d-animation'], '/motiongraphics/ajedrez.mp4', 'chess'),
  { ...tube('4pYLd2lOsE4', 'Cosmic Factory logo loop', 'Logo loop made for Costa Rica Fashion Week.', ['3d-animation']), poster: '/previews/cosmic-logo.webp', preview: '/previews/cosmic-logo.mp4' },
  { ...tube('yuEgmFrA1GU', 'Jaseth Hernandez logo', 'Logo animation for the designer Jaseth Hernandez.', ['3d-animation']), poster: '/previews/jaseth.webp', preview: '/previews/jaseth.mp4' },
  tube('gca7KZo1OyU', 'Little Shop of Horrors × Cosmic Factory', 'Promotes the collaboration with Oak Productions.', ['3d-animation'], PORTRAIT),
  tube('j2g3txq_xGk', 'Brite Boy logo', 'Animated logo for Brite Boy Thrift Shop.', ['3d-animation'], PORTRAIT),
  tube('rLwHgVjrT8w', 'Olivia advent calendar', 'Short 3D piece for an advent calendar campaign.', ['3d-animation'], 4 / 5),
  still('rmi-logo', 'RMI logo', 'Logo animation frame for The Regenerative Medicine Institute.', ['3d-animation'], '/3d-fashion-design-media/0069-1024x576.png', WIDE, '#0e0e12'),
  still('grupo-rs-logo', 'Grupo R&S logo', 'Logo animation frame.', ['3d-animation'], '/3d-fashion-design-media/0212-1024x722.png', 1024 / 722, '#f3e3d8'),

  // Augmented reality
  tube('wTJ4O6G6pkU', 'Cosmic dress at Rohrmoser', 'A garment standing next to an apartment tower.', ['ar', 'fashion'], PORTRAIT),
  tube('0LFeKu6IvNk', 'Pixel collection in AR', 'Presents the Pixel collection by Cosmic Factory.', ['ar', 'fashion'], PORTRAIT),
  tube('MFDj1mmzcb4', 'Funtasia garment in AR', 'Revisits a piece from the Funtasia collection.', ['ar', 'fashion'], PORTRAIT),
  { ...tube('1ND2z40c3sE', 'Fruitopia pre-launch', 'Announces the launch of the Fruitopia collection.', ['ar', '3d-animation']), poster: '/previews/fruitopia.webp', preview: '/previews/fruitopia.mp4' },

  // Motion graphics
  still('mounjaro', 'Mounjaro opening', 'Opening animation for a 20 × 3 metre panoramic LED screen.', ['motion'], '/previews/mounjaro.webp', 20 / 3),
  local('ambulance-planet', 'Ambulance planet', 'A tiny Costa Rica turns under an Emergencias Médicas ambulance.', ['motion'], '/motiongraphics/planeta-ambulancia.mp4', 'ambulance-planet'),
  local('revo-360', 'Revo 360 teaser', 'Paper, ink and halftone portraits for a fitness challenge.', ['motion'], '/motiongraphics/video-revo-360.mp4', 'revo-360'),
  local('funtasia-available', 'Funtasia, now available', 'Cut-out runway looks for Cosmic Factory.', ['motion', 'fashion'], '/motiongraphics/video-pngs.mp4', 'funtasia-available'),
  local('creepy-carnival', 'Creepy Carnival', 'Halloween 2025 event reel for Secrets.', ['motion'], '/motiongraphics/reel-animacion-secrets-halloween-2025.mp4', 'creepy-carnival'),
  local('pcma', 'PCMA Convening Latam', 'Case study reel covering the campaign, web and app.', ['motion'], '/motiongraphics/caso-pcma.mp4', 'pcma'),
  local('jungle-vibes', 'Jungle Vibes', 'Event reel for Secrets.', ['motion'], '/motiongraphics/general-fixed.mp4', 'jungle-vibes'),
  local('siku', 'Siku', 'Brand animation for clinic management software.', ['motion'], '/motiongraphics/siku-anim-cuts-1.mp4', 'siku'),
  local('euphoria', 'Euphoria, 2nd anniversary', 'Neon event reel for Secrets.', ['motion'], '/motiongraphics/reel-euphoria-fade-out.mp4', 'euphoria'),
  local('amanda-lineup', 'Amanda outfits, line-up', 'One model, a whole wardrobe walking past.', ['motion', 'fashion'], '/motiongraphics/video-outfits-amanda-2.mp4', 'amanda-lineup'),
  local('equifax', 'Equifax: decisions', 'Icon and line animation timed to audio.', ['motion'], '/motiongraphics/equifax-anim-con-audio.mp4', 'equifax'),
  local('equifax-fathers-day', "Equifax: Father's Day", "Line-drawn campaign piece for Father's Day.", ['motion'], '/motiongraphics/animacion-dia-del-padre.mp4', 'equifax-fathers-day'),
  local('amanda-desk', 'Amanda outfits, at the desk', 'Outfit changes cut to a fixed frame.', ['motion', 'fashion'], '/motiongraphics/amanda-outfits.mp4', 'amanda-desk'),
  local('halloween-edition', 'Halloween Edition', 'Event promo for Secrets × Dancehall Club.', ['motion'], '/motiongraphics/animacion-promo-halloween-v1.mp4', 'halloween-edition'),
  local('marketing', 'El marketing no falla', 'Talking-head reel with kinetic captions.', ['motion'], '/motiongraphics/marketing-no-falla.mp4', 'marketing'),
  local('visibility', 'Visibility is not a brand', 'Talking-head reel with animated graphics.', ['motion'], '/motiongraphics/marcas.mp4', 'visibility'),
  local('emergencias-affiliation', 'Emergencias Médicas plan', 'Explains the family affiliation plan.', ['motion'], '/motiongraphics/animacion-afiliacion.mp4', 'emergencias-affiliation'),
  local('revo-breakdown', 'Revo 360 breakdown', 'The After Effects and Premiere layers behind the teaser.', ['motion'], '/motiongraphics/breakdown-revo-360-teaser.mp4', 'revo-breakdown'),

  // Video production
  tube('d2mENSP-ZEc', 'Gosve Sessions EP.07', 'Live music session on the beach.', ['video']),
  tube('I8PnM0DvWss', 'Cosmic Factory opening', 'Invitation reel for the 2025 showroom opening.', ['video', 'fashion'], PORTRAIT),
  tube('v9jbOChtcw0', 'How to wear a cosmic outfit', 'Quick styling reel.', ['video', 'fashion'], PORTRAIT),
  tube('1WKcMlsob7E', 'Maxi skirt cosmic review', 'Product review reel for Cosmic Factory.', ['video', 'fashion'], PORTRAIT),
  tube('1AtGj4UEkK4', 'Cosmic picnic', 'Event reel.', ['video'], PORTRAIT),
  tube('Img-6ak6FPI', 'How I built my own brand', 'Podcast conversation with Ximena Atem.at and Enovavintage.', ['video']),
  tube('1RKadV-nlAw', 'Emergency medical services', 'Corporate film.', ['video']),
  tube('SAXRr3px_Ok', 'RMI: cartilage without surgery', 'Medical explainer for RMI.', ['video']),
  tube('_IYH7tZiymY', 'RMI: Liam Harrison', 'Patient testimonial.', ['video'], PORTRAIT),
  tube('RgvoMzEnHng', 'Every minute counts in every clinic', 'Corporate video.', ['video']),
  tube('J_X2a7AtM0I', 'RMI: Harmony treatment', 'Treatment overview for RMI.', ['video']),
  tube('Uo8NAKzIXEA', 'Grupo R&S', 'Corporate profile.', ['video']),
]

export interface Discipline {
  slug: DisciplineSlug
  href: string
  name: string
  short: string
  intro: string
  field: string
  cover: string
  contact: { title: string; description: string }
}

export const disciplines: Discipline[] = [
  {
    slug: 'fashion',
    href: '/specializations/fashion',
    name: '3D fashion',
    short: 'Fashion',
    intro: 'Digital garments for collections, runways and campaigns, from pattern to animated film.',
    field: '#ffa8d0',
    cover: 'princesa',
    contact: { title: 'Dress something digital', description: 'Tell me about the collection, the runway or the campaign you have in mind.' },
  },
  {
    slug: '3d-animation',
    href: '/specializations/3d-animation',
    name: '3D animation',
    short: 'Animation',
    intro: 'Products, logos and short films with weight, light and texture.',
    field: '#ffd42e',
    cover: 'bodega-lamp',
    contact: { title: 'Animate your product', description: 'Share the product, logo or campaign you want to see moving.' },
  },
  {
    slug: 'motion',
    href: '/motion-graphics',
    name: 'Motion graphics',
    short: 'Motion',
    intro: 'Campaign reels, event promos and brand animation, mostly vertical and made to be watched on a phone.',
    field: '#6cc5f2',
    cover: 'ambulance-planet',
    contact: { title: 'Start a motion project', description: 'Tell me the brand, the format and when you need it.' },
  },
  {
    slug: 'ar',
    href: '/specializations/augmented-reality',
    name: 'Augmented reality',
    short: 'AR',
    intro: 'Garments and objects composited into real places.',
    field: '#c9b4ff',
    cover: 'wTJ4O6G6pkU',
    contact: { title: 'Put it in the real world', description: 'Tell me what should appear, and where.' },
  },
  {
    slug: 'video',
    href: '/video',
    name: 'Video production',
    short: 'Video',
    intro: 'Reels, corporate films, podcasts and live sessions, shot and edited.',
    field: '#ff8a5c',
    cover: '1WKcMlsob7E',
    contact: { title: 'Plan a video', description: 'From concept to delivery. Tell me what you need to film.' },
  },
]

export const workById = (id: string) => work.find(item => item.id === id)
export const workIn = (slug: DisciplineSlug) => work.filter(item => item.disciplines.includes(slug))

/** Pieces shown on the home page, in order. */
export const featured = [
  'princesa', '_BE3mULdawo', 'ambulance-planet', 'cosmic-casino',
  'bodega-lamp', 'chess', 'bloke', 'revo-360',
  'mounjaro',
].map(id => workById(id)!)
