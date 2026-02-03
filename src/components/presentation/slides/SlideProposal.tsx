import { SlideContainer } from '../SlideContainer';
import { Check, MessageCircle, Shield, Calendar, Clock, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const investmentItems = [
  { 
    label: 'Consultoria Estratégica BW Company', 
    value: 'R$ 6.500', 
    period: '/mês',
    description: '5 pilares completos, análise semanal, suporte contínuo' 
  },
  { 
    label: 'Tráfego Pago (mídia)', 
    value: 'R$ 3.000 - 6.000', 
    period: '/mês',
    description: 'Investimento em anúncios Meta/Google' 
  },
];

const guarantees = [
  { icon: Zap, title: '30% crescimento', description: 'em 60 dias ou trabalho sem custo até atingir' },
  { icon: Shield, title: 'ROI mínimo 3x', description: 'em 90 dias de projeto' },
  { icon: MessageCircle, title: 'Suporte ilimitado', description: 'via WhatsApp dedicado' },
  { icon: Calendar, title: 'Reuniões semanais', description: 'de alinhamento estratégico' },
];

const includes = [
  'Gestão completa dos 5 pilares',
  'Análise semanal de métricas',
  'Ajustes ilimitados de estratégia',
  'Treinamento da equipe interna',
  'Relatórios mensais detalhados',
];

export function SlideProposal() {
  return (
    <SlideContainer>
      <div className="space-y-5">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <p className="text-primary slide-label-base tracking-[0.25em]">
            Investimento
          </p>
          <h2 className="slide-title">
            Proposta Comercial
          </h2>
          <div className="line-gold w-24 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Left column - Investment */}
          <div className="space-y-4">
            {/* Investment details */}
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-left"
              style={{ animationDelay: '0.2s' }}
            >
              <p className="slide-body-text-large font-bold mb-3">Investimento Mensal</p>
              
              <div className="space-y-3">
                {investmentItems.map((item, index) => (
                  <div key={index} className="p-3 rounded-2xl bg-secondary/30 border border-border">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-base">{item.label}</p>
                        <p className="text-base text-muted-foreground mt-1">{item.description}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xl font-bold text-primary">{item.value}</span>
                        <span className="text-sm text-muted-foreground">{item.period}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-2xl md:text-3xl font-bold text-gradient-gold">
                    R$ 9.500 - 12.500/mês
                  </span>
                </div>
              </div>
            </div>

            {/* Includes */}
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-left"
              style={{ animationDelay: '0.3s' }}
            >
              <p className="slide-body-text-large font-bold mb-3">O que está incluso</p>
              <div className="space-y-2">
                {includes.map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                    <span className="text-foreground text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Guarantees & CTA */}
          <div className="space-y-4">
            {/* Guarantees */}
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-right"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="flex items-center slide-item-spacing mb-4">
                <Award className="w-5 h-5 text-primary" />
                <p className="slide-body-text-large font-bold">Nossas Garantias</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {guarantees.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-3 rounded-xl bg-primary/5 border border-primary/10"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <p className="font-semibold text-foreground text-base">{item.title}</p>
                    <p className="text-base text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div 
              className="glass-card-strong p-6 rounded-3xl animate-fade-in-right border-gold-glow text-center"
              style={{ animationDelay: '0.4s' }}
            >
              
              <p className="text-foreground text-lg mb-2">
                Estamos prontos para transformar suas operações em
              </p>
              <p className="text-primary font-bold text-xl mb-5">
                referências de delivery premium
              </p>

              <Button className="w-full h-14 text-lg gradient-gold text-primary-foreground hover:opacity-90 transition-opacity glow-gold font-bold">
                <MessageCircle className="w-5 h-5 mr-2" />
                Fechar Parceria
              </Button>
              
              <div className="flex items-center justify-center gap-4 mt-4 text-base text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  Contrato: 6 meses
                </span>
                <span>•</span>
                <span>Boleto ou PIX</span>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Proposta válida por 15 dias • Início em 5 dias úteis
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
