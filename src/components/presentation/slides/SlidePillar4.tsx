import { SlideContainer } from '../SlideContainer';
import { Smartphone, Rocket, AlertTriangle, CheckCircle, TrendingUp, Clock, Zap } from 'lucide-react';

const menuDiagnosis = [
  'PDF de cardápio com múltiplos links',
  'Múltiplos pontos de fricção na jornada',
];

const menuSolutions = [
  'Cardápio digital profissional',
  'Botão direto para WhatsApp',
  'Psicologia do cardápio aplicada',
  'Rastreamento de comportamento',
];

const launchPhases = [
  { number: '1', title: 'Burburinho', timing: '7-10 dias antes', color: 'bg-yellow-500/20 border-yellow-500/30' },
  { number: '2', title: 'Silêncio', timing: '2-3 dias antes', color: 'bg-orange-500/20 border-orange-500/30' },
  { number: '3', title: 'Tiro de Alerta', timing: '1 dia antes', color: 'bg-primary/20 border-primary/30' },
  { number: '4', title: 'Contagem Regressiva', timing: '24-48h', color: 'bg-green-500/20 border-green-500/30' },
];

const impacts = [
  { label: 'Tempo descoberta→pedido', value: '-60%' },
  { label: 'Taxa de conversão', value: '+35-50%' },
  { label: 'Ticket médio', value: '+20-30%' },
];

export function SlidePillar4() {
  return (
    <SlideContainer>
      <div className="space-y-5">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <div className="inline-flex items-center slide-item-spacing glass-card px-4 py-2 rounded-full">
            <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground">
              04
            </div>
            <span className="text-primary slide-label-base">Pilar</span>
          </div>
          <h2 className="slide-title">
            Cardápio Digital + Lançamentos
          </h2>
          <div className="line-gold w-24 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Cardápio Digital */}
          <div className="space-y-4">
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-left"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="slide-icon-md gradient-gold rounded-xl glow-gold-subtle">
                  <Smartphone className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary slide-label-primary">Cardápio Digital</p>
                  <p className="slide-section-title">Experiência Premium</p>
                </div>
              </div>

              {/* Diagnosis */}
              <div className="space-y-2 mb-3">
                {menuDiagnosis.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/10">
                    <AlertTriangle className="w-5 h-5 text-destructive/70 flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 text-base">{item}</p>
                  </div>
                ))}
              </div>

              {/* Solution */}
              <div className="space-y-2">
                {menuSolutions.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-foreground text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Impacts */}
            <div 
              className="glass-card p-4 rounded-2xl animate-fade-in-left"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="w-5 h-5 text-primary" />
                <p className="text-base font-medium text-foreground">Impacto Esperado</p>
              </div>
              <div className="grid grid-cols-3 gap-4">
                {impacts.map((impact, index) => (
                  <div key={index} className="text-center">
                    <p className="text-2xl font-bold text-gradient-gold">{impact.value}</p>
                    <p className="text-sm text-muted-foreground">{impact.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Método 10 em 1 */}
          <div 
            className="glass-card p-5 rounded-3xl animate-fade-in-right h-fit"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="slide-icon-md gradient-gold rounded-xl glow-gold-subtle">
                <Rocket className="w-6 h-6 text-primary-foreground" />
              </div>
                <div>
                  <p className="text-primary slide-label-primary">Metodologia</p>
                  <p className="slide-section-title">Método 10 em 1</p>
                </div>
            </div>

            {/* Potential */}
            <div className="text-center p-4 rounded-2xl bg-primary/10 border border-primary/20 mb-4">
              <p className="text-base text-muted-foreground mb-1">Potencial por lançamento</p>
              <p className="text-3xl font-bold text-gradient-gold">R$ 10.000+ em 24-48h</p>
            </div>

            {/* Phases */}
            <div className="space-y-2.5">
              {launchPhases.map((phase) => (
                <div 
                  key={phase.number}
                  className={`flex items-center gap-4 p-3 rounded-xl border ${phase.color}`}
                >
                  <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-primary font-bold text-sm">
                    {phase.number}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-foreground text-base">{phase.title}</span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {phase.timing}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Application */}
            <div className="mt-4 pt-4 border-t border-border text-center">
              <p className="text-base text-muted-foreground">
                <Zap className="w-4 h-4 text-primary inline mr-1" />
                Eventos sazonais, novos produtos, datas comemorativas
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
