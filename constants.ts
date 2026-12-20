import type { Localized, Project, ProjectCategory } from './types';
import appDemo from './assets/cidade.mp4';
import appPoster from './assets/cidade-preview.jpg';

export const whatsapp = 'https://wa.me/5564999232217';

export const services: Record<ProjectCategory, { name: Localized; price: Localized }> = {
  landing: { name: { pt: 'Landing page', en: 'Landing page' }, price: { pt: 'R$ 1.500 a R$ 3.000', en: '$400 to $800' } },
  institutional: { name: { pt: 'Site institucional', en: 'Company website' }, price: { pt: 'R$ 3.000 a R$ 6.000', en: '$800 to $1,500' } },
  ecommerce: { name: { pt: 'Loja virtual', en: 'Online store' }, price: { pt: 'R$ 8.000 a R$ 15.000', en: '$2,000 to $4,000' } },
  app: { name: { pt: 'Aplicativo', en: 'Mobile app' }, price: { pt: 'A partir de R$ 12.000', en: 'From $3,000' } },
  system: { name: { pt: 'Sistema web', en: 'Web application' }, price: { pt: 'A partir de R$ 10.000', en: 'From $2,500' } },
  other: { name: { pt: 'Outro projeto', en: 'Other project' }, price: { pt: 'Sob consulta', en: 'By request' } },
};

export const projects: Project[] = [
  {
    title: 'Setland',
    category: 'institutional',
    description: {
      pt: 'O passeio pelo parque temático começa no site. Um mapa interativo apresenta as atrações e o visitante pode comprar o ingresso antes de sair de casa.',
      en: 'The theme park visit starts online. Visitors can explore attractions on an interactive map and buy tickets before leaving home.',
    },
    tags: ['HTML', 'CSS', 'Spline 3D', 'Supabase'],
    image: '/images/setland.webp',
    size: [1326, 825],
    small: '/images/setland-small.webp',
    link: 'https://sitesetland.vercel.app/',
  },
  {
    title: 'Ollivander Café',
    category: 'institutional',
    description: {
      pt: 'O salão do bistrô ganha profundidade conforme a página desliza. Um pomo de ouro em 3D acompanha a visita pelo cardápio e pelo mapa do café.',
      en: 'Scrolling adds depth to the dining hall. An interactive 3D Golden Snitch brings the café’s menu and custom map to life.',
    },
    tags: ['React', 'Spline 3D', 'Tailwind CSS', 'Framer Motion'],
    image: '/images/ollivander.webp',
    size: [1440, 900],
    small: '/images/ollivander-small.webp',
    link: 'https://ollivandercafe.vercel.app/',
  },
  {
    title: 'Mestre das Pizzas',
    category: 'ecommerce',
    description: {
      pt: 'O cliente escolhe os sabores, revisa o carrinho e envia o pedido completo pelo WhatsApp da pizzaria.',
      en: 'Customers choose their pizzas, check the cart and send the complete order to the pizzeria on WhatsApp.',
    },
    tags: ['HTML', 'CSS', 'JavaScript', 'Framer Motion'],
    image: '/images/Mestre-das-Pizzas-hero.webp',
    size: [1581, 764],
    small: '/images/Mestre-das-Pizzas-hero-small.webp',
    link: 'https://mestredaspizzas.vercel.app/',
  },
  {
    title: 'Cidade Inteligente',
    category: 'landing',
    description: {
      pt: 'Página de lançamento de um loteamento em Santo Antônio do Descoberto, Goiás. A localização e as condições de compra ficam a poucos toques de uma conversa com a equipe de vendas.',
      en: 'A launch page for a housing development in Goiás, Brazil. Prospective buyers can review the location and payment terms before contacting the sales team.',
    },
    tags: ['HTML', 'CSS', 'Framer Motion', 'SEO'],
    image: '/images/cidade.webp',
    size: [1326, 825],
    small: '/images/cidade-small.webp',
    link: 'https://cidadeinteligentelanding.vercel.app/',
  },
  {
    title: 'Cidade Inteligente App',
    category: 'app',
    description: {
      pt: 'No celular, moradores consultam horários de ônibus, encontram o comércio do bairro e reservam quadras esportivas.',
      en: 'Residents can check bus schedules, browse local shops and book sports courts from their phones.',
    },
    tags: ['React Native', 'Expo', 'Maps API', 'Supabase'],
    image: appPoster,
    size: [500, 1082],
    small: '/images/app-small.webp',
    video: appDemo,
  },
];
