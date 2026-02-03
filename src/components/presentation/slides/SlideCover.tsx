import { SlideContainer } from "../SlideContainer";

export function SlideCover() {
  return (
    <SlideContainer className="relative">
      {/* Background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Central glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px]" />

        {/* Decorative circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] border border-primary/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-primary/5 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-primary/[0.03] rounded-full" />

        {/* Corner accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="relative z-10 text-center space-y-12">
        {/* Company name */}
        <div className="slide-header-spacing animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight">
            <span className="text-gradient-gold text-shadow-gold">BW Company</span>
          </h1>
          <div className="line-gold w-48 mx-auto" />
        </div>

        {/* Subtitle */}
        <div>
          <p className="slide-body-text-large md:text-2xl lg:text-3xl text-foreground/90 tracking-wide">
            Proposta Comercial
          </p>
          <p className="slide-muted-text md:text-lg mt-2 tracking-widest uppercase">
            Otimização de Performance Comercial
          </p>
        </div>

        {/* Client info */}
        <div>
          <p className="slide-muted-text uppercase tracking-wider mb-4">Desenvolvida Para</p>
          <div className="flex flex-wrap items-center justify-center gap-4 max-w-2xl mx-auto">
            <div className="glass-card px-8 py-4 rounded-2xl animate-fade-in-scale" style={{ animationDelay: '0.7s' }}>
              <span className="slide-body-text-large md:text-xl font-semibold text-foreground">
                Forneria O Armazém da Vila
              </span>
            </div>
            <span className="text-muted-foreground text-2xl">•</span>
            <div className="glass-card px-8 py-4 rounded-2xl animate-fade-in-scale" style={{ animationDelay: '0.8s' }}>
              <span className="slide-body-text-large md:text-xl font-semibold text-foreground">
                Chico B.Burger
              </span>
            </div>
          </div>
          <p className="slide-body-text text-muted-foreground mt-6">3 de Fevereiro de 2026</p>
        </div>
      </div>
    </SlideContainer>
  );
}
