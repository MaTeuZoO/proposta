import { SlideContainer } from '../SlideContainer';
import { Megaphone, AlertTriangle, CheckCircle, Target, DollarSign } from 'lucide-react';

const diagnosis = [
  'Tráfego pago intermitente sem consistência',
  'Sem estratégia de continuidade e remarketing',
];

const solutions = [
  'Tráfego contínuo 24/7',
  'Remarketing inteligente',
  'Segmentação premium por raio',
];

const investmentPlan = [
  { phase: 'Início', daily: 'R$ 50/dia', monthly: 'R$ 3.000/mês' },
  { phase: 'Validação', daily: 'R$ 100/dia', monthly: 'R$ 6.000/mês' },
  { phase: 'Meta 90 dias', daily: 'R$ 150-200/dia', monthly: 'R$ 4.500-6.000/mês' },
];

export function SlidePillar3() {
  return (
    <SlideContainer>
      <div className="space-y-10">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <div className="inline-flex items-center slide-item-spacing glass-card px-4 py-2 rounded-full">
            <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground">
              03
            </div>
            <span className="text-primary slide-label-base">Pilar</span>
          </div>
          <h2 className="slide-title">
            Tráfego Pago
          </h2>
          <p className="slide-subtitle">
            Anúncios que atraem clientes de alta qualidade de forma contínua
          </p>
          <div className="line-gold w-24 mx-auto" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Diagnosis */}
          <div 
            className="glass-card p-6 rounded-3xl animate-fade-in-left border-destructive/20"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex items-center slide-item-spacing mb-5">
              <div className="slide-icon-md rounded-xl bg-destructive/10">
                <AlertTriangle className="w-6 h-6 text-destructive/80" />
              </div>
              <div>
                <p className="pillar-section-label text-destructive/80">Como Está</p>
                <p className="slide-section-title">Diagnóstico</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {diagnosis.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/60 flex-shrink-0" />
                  <p className="pillar-item-text pillar-item-text--diagnosis">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div 
            className="glass-card p-6 rounded-3xl animate-fade-in-up border-primary/20"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center slide-item-spacing mb-5">
              <div className="slide-icon-md gradient-gold rounded-xl glow-gold-subtle">
                <Megaphone className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <p className="pillar-section-label text-primary">Nossa Solução</p>
                <p className="slide-section-title">O que vamos fazer</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {solutions.map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="pillar-item-text pillar-item-text--solution">{item}</p>
                </div>
              ))}
              
              {/* CAC Target */}
              <div className="flex items-center gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20 mt-4">
                <Target className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-base text-muted-foreground">Meta de CAC</p>
                  <p className="text-xl font-bold text-gradient-gold">≤ R$ 12,00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Investment Plan */}
          <div 
            className="glass-card p-6 rounded-3xl animate-fade-in-right border-primary/20"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="flex items-center slide-item-spacing mb-5">
              <div className="slide-icon-md rounded-xl bg-primary/10">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="pillar-section-label text-primary">Investimento</p>
                <p className="slide-section-title">Escalada planejada</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {investmentPlan.map((item, index) => (
                <div key={index} className="p-4 rounded-xl bg-secondary/30 border border-border">
                  <p className="text-primary text-sm font-medium mb-1">{item.phase}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-foreground text-base">{item.daily}</span>
                    <span className="text-muted-foreground text-base">{item.monthly}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
