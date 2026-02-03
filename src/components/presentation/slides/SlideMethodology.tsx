import { SlideContainer } from '../SlideContainer';
import { Camera, Tag, Megaphone, Smartphone, Layers } from 'lucide-react';

const pillars = [
  {
    number: '01',
    title: 'Conteúdo',
    subtitle: 'Produção Estratégica',
    icon: Camera,
    description: 'Vídeos e fotos que vendem e conectam',
  },
  {
    number: '02',
    title: 'Ofertas',
    subtitle: 'Precificação Inteligente',
    icon: Tag,
    description: 'Combos e promoções que maximizam lucro',
  },
  {
    number: '03',
    title: 'Tráfego',
    subtitle: 'Anúncios Pagos',
    icon: Megaphone,
    description: 'Campanhas contínuas que convertem',
  },
  {
    number: '04',
    title: 'Cardápio',
    subtitle: 'Digital Premium',
    icon: Smartphone,
    description: 'Experiência que aumenta ticket e volume',
  },
  {
    number: '05',
    title: 'Coordenação',
    subtitle: 'Integração Total',
    icon: Layers,
    description: 'Pilares trabalhando em sinergia',
  },
];

export function SlideMethodology() {
  return (
    <SlideContainer>
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <p className="text-primary slide-label-base tracking-[0.25em]">
            Nossa Metodologia
          </p>
          <h2 className="slide-title">
            Os 5 Pilares do Crescimento
          </h2>
          <p className="slide-subtitle max-w-2xl mx-auto">
            Uma abordagem integrada para transformar seu delivery em uma máquina de vendas
          </p>
          <div className="line-gold w-24 mx-auto" />
        </div>

        {/* Pillars - Horizontal layout on desktop */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-1/2 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.number}
                className="relative group animate-fade-in-up"
                style={{ animationDelay: `${0.2 + index * 0.1}s` }}
              >
                <div className="glass-card p-6 rounded-2xl h-full hover:border-primary/30 transition-all duration-500 hover:glow-gold-subtle group-hover:-translate-y-2">
                  {/* Number badge */}
                  <div className="absolute -top-3 -right-3 w-10 h-10 gradient-gold rounded-full flex items-center justify-center font-bold text-primary-foreground text-sm glow-gold-subtle">
                    {pillar.number}
                  </div>
                  
                  <div className="text-center slide-card-spacing">
                    {/* Icon */}
                    <div className="slide-icon-lg bg-primary/10 mx-auto group-hover:bg-primary/20 transition-colors">
                      <pillar.icon className="w-8 h-8 text-primary" />
                    </div>
                    
                    {/* Text */}
                    <div>
                      <h3 className="slide-section-title">{pillar.title}</h3>
                      <p className="text-gradient-gold slide-body-text font-semibold">{pillar.subtitle}</p>
                    </div>
                    
                    <p className="slide-muted-text leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-flex items-center slide-item-spacing glass-card px-6 py-3 rounded-full">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="slide-muted-text">
              Cada pilar potencializa o resultado dos outros
            </span>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
