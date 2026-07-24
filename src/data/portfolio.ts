export type PortfolioCategory =
  | 'conferences'
  | 'galas'
  | 'launches'
  | 'workshops'
  | 'teambuilding'
  | 'institutional';

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  title: { pt: string; en: string };
  /** Small image for the grid card. */
  thumb: string;
  /** Full-size image, only downloaded once the lightbox opens. */
  large: string;
}

const asset = (base: string) => ({
  thumb: `/assets/images/portfolio/${base}-thumb.webp`,
  large: `/assets/images/portfolio/${base}-large.webp`,
});

/** Demonstrative portfolio entries — swap the base image for real event photography. */
export const portfolioItems: PortfolioItem[] = [
  { id: 'p1', category: 'conferences', title: { pt: 'Conferência Anual de Liderança', en: 'Annual Leadership Conference' }, ...asset('portfolio-conferencia-01') },
  { id: 'p2', category: 'conferences', title: { pt: 'Fórum de Inovação Empresarial', en: 'Business Innovation Forum' }, ...asset('portfolio-conferencia-02') },
  { id: 'p3', category: 'galas', title: { pt: 'Gala de Aniversário Corporativo', en: 'Corporate Anniversary Gala' }, ...asset('portfolio-gala-01') },
  { id: 'p4', category: 'galas', title: { pt: 'Jantar de Reconhecimento Anual', en: 'Annual Recognition Dinner' }, ...asset('portfolio-gala-02') },
  { id: 'p5', category: 'launches', title: { pt: 'Lançamento de Nova Marca', en: 'New Brand Launch' }, ...asset('portfolio-lancamento-01') },
  { id: 'p6', category: 'launches', title: { pt: 'Apresentação de Produto Premium', en: 'Premium Product Showcase' }, ...asset('portfolio-lancamento-02') },
  { id: 'p7', category: 'workshops', title: { pt: 'Workshop de Liderança Executiva', en: 'Executive Leadership Workshop' }, ...asset('portfolio-workshop-01') },
  { id: 'p8', category: 'workshops', title: { pt: 'Formação de Alta Performance', en: 'High-Performance Training' }, ...asset('portfolio-workshop-02') },
  { id: 'p9', category: 'teambuilding', title: { pt: 'Team Building Corporativo', en: 'Corporate Team Building' }, ...asset('portfolio-teambuilding-01') },
  { id: 'p10', category: 'teambuilding', title: { pt: 'Retiro de Equipas', en: 'Team Retreat' }, ...asset('portfolio-teambuilding-02') },
  { id: 'p11', category: 'institutional', title: { pt: 'Cerimónia de Assinatura Institucional', en: 'Institutional Signing Ceremony' }, ...asset('portfolio-institucional-01') },
  { id: 'p12', category: 'institutional', title: { pt: 'Ato Solene de Aniversário', en: 'Formal Anniversary Ceremony' }, ...asset('portfolio-institucional-02') },
];
