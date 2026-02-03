import { SlideContainer } from '../SlideContainer';
import { AlertTriangle, TrendingDown, Clock, Smartphone, Megaphone, Rocket } from 'lucide-react';

const painPoints = [
  {
    icon: TrendingDown,
    title: 'R$ 20.000/mês',
    subtitle: 'por operação',
    description: 'Faturamento abaixo do potencial real',
  },
  {
    icon: Clock,
    title: '20-22 pedidos/dia',
    subtitle: 'potencial: 50+',
    description: 'Volume de vendas limitado',
  },
  {
    icon: Smartphone,
    title: 'Cardápio em PDF',
    subtitle: 'múltiplos links',
    description: 'Pontos de fricção na jornada',
  },
  {
    icon: Megaphone,
    title: 'Tráfego intermitente',
    subtitle: 'sem continuidade',
    description: 'Anúncios sem estratégia de longo prazo',
  },
  {
    icon: AlertTriangle,
    title: '50/50 vendas',
    subtitle: 'WhatsApp e iFood',
    description: 'Dependência de plataformas terceiras',
  },
  {
    icon: Rocket,
    title: 'Sem lançamentos',
    subtitle: 'ações pontuais',
    description: 'Oportunidades de faturamento perdidas',
  },
];

export function SlideDiagnosis() {
  return (
    <SlideContainer>
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <p className="text-destructive/80 slide-label-base tracking-[0.25em]">
            Diagnóstico Atual
          </p>
          <h2 className="slide-title">
            Onde Estamos Hoje
          </h2>
          <div className="line-gold w-24 mx-auto opacity-50" />
        </div>

        {/* Central metric */}
        <div 
          className="text-center animate-fade-in-scale py-6"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="inline-block glass-card px-12 py-8 rounded-3xl border-destructive/20">
            <p className="slide-muted-text uppercase tracking-wider mb-2">
              Faturamento atual (2 operações)
            </p>
            <p className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground">
              R$ 40.000
              <span className="text-2xl md:text-3xl slide-muted-text font-normal">/mês</span>
            </p>
          </div>
        </div>

        {/* Pain points grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {painPoints.map((point, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl animate-fade-in-up group hover:border-destructive/30 transition-all duration-300"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <div className="flex items-start gap-4">
                <div className="slide-icon-md bg-destructive/10 flex-shrink-0 group-hover:bg-destructive/20 transition-colors">
                  <point.icon className="w-6 h-6 text-destructive/80" />
                </div>
                <div className="space-y-1">
                  <p className="slide-section-title">{point.title}</p>
                  <p className="slide-body-text text-destructive/70 font-medium">{point.subtitle}</p>
                  <p className="slide-muted-text">{point.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideContainer>
  );
}
