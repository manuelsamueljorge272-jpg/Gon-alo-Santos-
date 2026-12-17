export interface BarbershopService {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
}

export interface OpeningHourEntry {
  days: string;
  hours: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: 'cortes' | 'espaco' | 'identidade';
  featured?: boolean;
}

export interface BarbershopConfig {
  brandName: string;
  shortName: string;
  logoUrl: string;
  heroImageUrl: string;
  contact: {
    /**
     * Número oficial do WhatsApp com indicativo do país, apenas dígitos.
     * Exemplo: "351912345678"
     * Deixar vazio ("") enquanto não estiver confirmado.
     */
    whatsappNumber: string;
    /** Número de telefone para chamada (opcional, se diferente ou igual ao WhatsApp). */
    phone: string;
    /** Morada completa confirmada pelo proprietário. */
    address: string;
    /** Link oficial do perfil no Google Maps (preservado). */
    googleMapsUrl: string;
    /** Query ou URL para o mapa incorporado do Google Maps. */
    googleMapsEmbedQuery: string;
  };
  hours: OpeningHourEntry[];
  socials: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  services: BarbershopService[];
  timeSlots: string[];
  gallery: GalleryItem[];
}

export const DEFAULT_BARBERSHOP_CONFIG: BarbershopConfig = {
  brandName: 'Gonçalo Santos Barber Shop',
  shortName: 'Gonçalo Santos',
  logoUrl: '/assets/aistudio/Screenshot_20261217-130623_1362f046.jpg',
  heroImageUrl: '/assets/aistudio/Screenshot_20261217-123325_90d17020.jpg',
  contact: {
    whatsappNumber: '',
    phone: '',
    address: '',
    googleMapsUrl: 'https://maps.app.goo.gl/nciyxuXS3zPP3V7b8',
    googleMapsEmbedQuery: 'Gonçalo Santos Barber Shop',
  },
  hours: [
    { days: 'Segunda a Sexta', hours: 'A confirmar' },
    { days: 'Sábado', hours: 'A confirmar' },
    { days: 'Domingo', hours: 'A confirmar' },
  ],
  socials: {
    instagram: '',
    facebook: '',
    tiktok: '',
  },
  services: [
    {
      id: 'corte-cabelo',
      name: 'Corte de cabelo',
      description:
        'Corte executado à medida da fisionomia e textura do cabelo, com lavagem e finalização cuidada.',
      price: 'Consultar preço',
      duration: '',
    },
    {
      id: 'degrade-fade',
      name: 'Degradê / Fade',
      description:
        'Transição suave e milimétrica entre comprimentos, com acabamento limpo à navalha ou máquina.',
      price: 'Consultar preço',
      duration: '',
    },
    {
      id: 'corte-classico',
      name: 'Corte clássico',
      description:
        'Linhas intemporais trabalhadas a tesoura e pente para um visual elegante, natural e versátil.',
      price: 'Consultar preço',
      duration: '',
    },
    {
      id: 'barba',
      name: 'Barba',
      description:
        'Modelação, alinhamento geométrico e hidratação da barba com atenção total aos contornos do rosto.',
      price: 'Consultar preço',
      duration: '',
    },
    {
      id: 'corte-barba',
      name: 'Corte + Barba',
      description:
        'Serviço completo de imagem masculina combinando o corte pretendido com o desenho e cuidado da barba.',
      price: 'Consultar preço',
      duration: '',
    },
    {
      id: 'acabamentos-contornos',
      name: 'Acabamentos e contornos',
      description:
        'Manutenção de precisão na zona da nuca, patilhas, contornos frontais ou detalhe artístico.',
      price: 'Consultar preço',
      duration: '',
    },
  ],
  timeSlots: [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
  ],
  gallery: [
    {
      id: 'gal-fade-barba',
      src: '/assets/aistudio/951b91e0d9e14a20bc09f87392ced7af_bde3739f.jpg',
      title: 'Fade & Barba Alinhada',
      subtitle: 'Precisão nos contornos e transição limpa',
      category: 'cortes',
      featured: true,
    },
    {
      id: 'gal-interior-geral',
      src: '/assets/aistudio/Screenshot_20261217-123351_728f8327.jpg',
      title: 'O Espaço Gonçalo Santos',
      subtitle: 'Cadeira clássica e ambiente cuidadosamente preparado',
      category: 'espaco',
      featured: true,
    },
    {
      id: 'gal-desenho-artistico',
      src: '/assets/aistudio/e2fe3a3c2a9dc966849e1d583dc18d5c_ca787a82.jpg',
      title: 'Corte com Desenho Artístico',
      subtitle: 'Detalhe criativo executado à navalha sobre fade limpo',
      category: 'cortes',
    },
    {
      id: 'gal-espelho-ferramentas',
      src: '/assets/aistudio/Screenshot_20261217-123334_829609a2.jpg',
      title: 'Bancada & Ferramentas',
      subtitle: 'Tesouras de precisão, máquinas e espelho iluminado',
      category: 'espaco',
    },
    {
      id: 'gal-caracois-fade',
      src: '/assets/aistudio/493477188ba9b3871ce035748de39331_36f6a502.jpg',
      title: 'Degradê em Cabelo Encaracolado',
      subtitle: 'Definição de volume no topo com contornos nítidos',
      category: 'cortes',
    },
    {
      id: 'gal-cadeiras-estacoes',
      src: '/assets/aistudio/Screenshot_20261217-123325_90d17020.jpg',
      title: 'Cadeiras de Barbeiro',
      subtitle: 'Conforto profissional em pele e aço cromado',
      category: 'espaco',
    },
    {
      id: 'gal-classico-pompadour',
      src: '/assets/aistudio/6be2a1e49b5ad2a4e9e23b0aca9d3e8e_c8b930d8.jpg',
      title: 'Clássico Estruturado',
      subtitle: 'Risco marcado e acabamento clássico de alto controlo',
      category: 'cortes',
    },
    {
      id: 'gal-lounge-rececao',
      src: '/assets/aistudio/Screenshot_20261217-123343_31ca42fd.jpg',
      title: 'Zona de Receção & Espera',
      subtitle: 'Sofisticação desde o primeiro momento',
      category: 'espaco',
    },
    {
      id: 'gal-logotipo',
      src: '/assets/aistudio/Screenshot_20261217-130623_1362f046.jpg',
      title: 'Emblema Oficial',
      subtitle: 'Identidade Gonçalo Santos Barber Shop',
      category: 'identidade',
    },
    {
      id: 'gal-barber-pole',
      src: '/assets/aistudio/d15a373f20788ade287bd47b473f21b3_e00f6ff9.jpg',
      title: 'Símbolo Clássico de Barbearia',
      subtitle: 'Tradição e presença noturna na fachada',
      category: 'identidade',
    },
    {
      id: 'gal-guia-barba',
      src: '/assets/aistudio/21ef75ff133806f4249acc8978175161_1c9c8aa1.jpg',
      title: 'Referência de Estilos de Barba',
      subtitle: 'Diferentes formatos e linhas adaptados a cada rosto',
      category: 'cortes',
    },
  ],
};

export const CONFIG_STORAGE_KEY = 'gs_barbershop_admin_config_v1';
