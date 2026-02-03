import { SlideContainer } from '../SlideContainer';
import { Camera, AlertTriangle, CheckCircle, TrendingUp } from 'lucide-react';

const diagnosis = [
  'Conteúdo visual de altíssima qualidade, porém excessivamente artístico',
  'Falta humanização e conexão emocional com o cliente',
];

const solutions = [
  'Roteiros para conteúdo humanizado',
  'Scripts de vídeos que criam desejo',
  'Calendário editorial semanal',
  'Guidelines para equipe interna',
];

export function SlidePillar1() {
  return (
    <SlideContainer>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <div className="inline-flex items-center slide-item-spacing glass-card px-4 py-2 rounded-full">
            <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground">
              01
            </div>
            <span className="text-primary slide-label-base">Pilar</span>
          </div>
          <h2 className="slide-title">
            Produção de Conteúdo
          </h2>
          <p className="slide-subtitle">
            Transformando qualidade técnica em conexão emocional
          </p>
          <div className="line-gold w-24 mx-auto" />
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Diagnosis */}
          <div 
            className="glass-card p-5 rounded-3xl animate-fade-in-left border-destructive/20"
            style={{ animationDelay: '0.2s' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="slide-icon-lg rounded-2xl bg-destructive/10">
                <AlertTriangle className="w-7 h-7 text-destructive/80" />
              </div>
              <div>
                <p className="text-destructive/80 slide-label-base">Como Está</p>
                <p className="slide-section-title">Diagnóstico Atual</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {diagnosis.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-destructive/5 border border-destructive/10">
                  <div className="w-2.5 h-2.5 rounded-full bg-destructive/60 flex-shrink-0" />
                  <p className="pillar-item-text pillar-item-text--diagnosis">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Solution */}
          <div 
            className="glass-card p-5 rounded-3xl animate-fade-in-right border-primary/20"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="slide-icon-lg gradient-gold rounded-2xl glow-gold-subtle">
                <Camera className="w-7 h-7 text-primary-foreground" />
              </div>
              <div>
                <p className="text-primary slide-label-base">Nossa Solução</p>
                <p className="slide-section-title">O que vamos fazer</p>
              </div>
            </div>
            
            <div className="space-y-3">
              {solutions.map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <p className="pillar-item-text pillar-item-text--solution">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Result */}
        <div 
          className="flex justify-center animate-fade-in"
          style={{ animationDelay: '0.5s' }}
        >
          <div className="inline-flex items-center gap-3 glass-card px-6 py-3 rounded-2xl border-gold-glow">
            <TrendingUp className="w-5 h-5 text-primary" />
            <div>
              <span className="text-primary font-medium">Resultado esperado:</span>
              <span className="text-xl font-bold text-gradient-gold ml-2">Engajamento 3x maior</span>
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
