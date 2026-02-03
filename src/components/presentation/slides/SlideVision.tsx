import { SlideContainer } from '../SlideContainer';
import { TrendingUp, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const benefits = [
  'Conteúdo humanizado que gera desejo e conexão',
  'Ofertas otimizadas com margem saudável',
  'Tráfego pago contínuo e altamente otimizado',
  'Cardápio digital profissional e estratégico',
  'Lançamentos que geram picos de faturamento',
];

export function SlideVision() {
  return (
    <SlideContainer>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <p className="text-primary slide-label-base tracking-[0.25em]">
            A Oportunidade
          </p>
          <h2 className="slide-title">
            Para Onde Vamos
          </h2>
          <div className="line-gold w-24 mx-auto" />
        </div>

        <div 
          className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8 py-4 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          {/* From */}
          <div className="glass-card px-10 py-8 rounded-3xl text-center">
            <p className="slide-muted-text uppercase tracking-wider mb-3">Hoje</p>
            <p className="text-4xl md:text-5xl font-display font-bold text-foreground">
              R$ 40.000
            </p>
            <p className="slide-muted-text mt-1">/mês</p>
          </div>

          {/* Arrow */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-muted-foreground/50 to-primary" />
            <div className="w-14 h-14 rounded-full gradient-gold flex items-center justify-center glow-gold animate-glow-pulse">
              <ArrowRight className="w-7 h-7 text-primary-foreground" />
            </div>
            <div className="hidden lg:block w-16 h-0.5 bg-gradient-to-r from-primary to-muted-foreground/50" />
          </div>

          {/* To */}
          <div className="glass-card-strong px-10 py-8 rounded-3xl text-center border-gold-glow glow-gold">
            <p className="text-primary slide-label-base uppercase tracking-wider mb-3">Projeção</p>
            <p className="text-5xl md:text-6xl font-display font-bold text-gradient-gold text-shadow-gold">
              R$ 180.000
            </p>
            <p className="slide-muted-text mt-1">/mês</p>
          </div>
        </div>

        {/* Growth badge */}
        <div 
          className="flex justify-center animate-fade-in-scale"
          style={{ animationDelay: '0.4s' }}
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-full border-gold-subtle">
            <TrendingUp className="w-6 h-6 text-primary" />
            <div className="flex items-center gap-2">
              <span className="text-2xl md:text-3xl font-display font-bold text-gradient-gold">
                +350%
              </span>
              <span className="text-muted-foreground text-base">de crescimento</span>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div 
          className="glass-card p-6 rounded-3xl max-w-3xl mx-auto animate-fade-in"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-6 h-6 text-primary" />
            <p className="text-primary slide-label-base uppercase tracking-wider">O que vai mudar</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index} 
                className="flex items-start gap-3 animate-fade-in"
                style={{ animationDelay: `${0.6 + index * 0.1}s` }}
              >
                <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="slide-body-text-large">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
