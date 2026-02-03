import { SlideContainer } from '../SlideContainer';
import { Layers, TrendingUp, BarChart3, AlertTriangle, CheckCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const diagnosis = [
  'Ações pontuais sem visão de jornada completa',
  'Sem integração entre os canais de venda',
];

const solutions = [
  'Planejamento mensal estratégico',
  'Análise diária/semanal de métricas',
  'Estratégias de retenção (30-60 dias)',
  'Gestão de sazonalidade',
];

const projectionData = [
  { period: 'Atual', revenue: 'R$ 40.000', investment: '-', roi: '-' },
  { period: 'Mês 1', revenue: 'R$ 52.000', investment: 'R$ 9.500', roi: '+30%' },
  { period: 'Mês 2', revenue: 'R$ 90.000', investment: 'R$ 12.500', roi: '+125%' },
  { period: 'Mês 3', revenue: 'R$ 140.000', investment: 'R$ 12.500', roi: '+250%' },
  { period: 'Mês 4+', revenue: 'R$ 180.000', investment: 'R$ 12.500', roi: '+350%' },
];

export function SlidePillar5() {
  return (
    <SlideContainer>
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center slide-header-spacing animate-fade-in">
          <div className="inline-flex items-center slide-item-spacing glass-card px-4 py-2 rounded-full">
            <div className="w-8 h-8 gradient-gold rounded-full flex items-center justify-center text-sm font-bold text-primary-foreground">
              05
            </div>
            <span className="text-primary slide-label-base">Pilar</span>
          </div>
          <h2 className="slide-title">
            Coordenação & Projeção
          </h2>
          <div className="line-gold w-24 mx-auto" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Coordination */}
          <div className="space-y-3">
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-left"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="slide-icon-md gradient-gold rounded-xl glow-gold-subtle">
                  <Layers className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary slide-label-primary">Coordenação</p>
                  <p className="slide-section-title">Integração Total</p>
                </div>
              </div>

              {/* Diagnosis */}
              <div className="space-y-2 mb-3">
                {diagnosis.map((item, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-destructive/5 border border-destructive/10">
                    <AlertTriangle className="w-5 h-5 text-destructive/70 flex-shrink-0 mt-0.5" />
                    <p className="text-foreground/80 text-base">{item}</p>
                  </div>
                ))}
              </div>

              {/* Solution */}
              <div className="space-y-2">
                {solutions.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border border-primary/10">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <p className="text-foreground text-base">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ROI Highlight */}
            <div 
              className="glass-card p-5 rounded-3xl animate-fade-in-left border-gold-glow text-center"
              style={{ animationDelay: '0.3s' }}
            >
              <TrendingUp className="w-7 h-7 text-primary mx-auto mb-2" />
              <p className="text-muted-foreground text-sm mb-1">Retorno sobre Investimento</p>
              <p className="text-4xl font-display font-bold text-gradient-gold text-shadow-gold">
                10,2x
              </p>
              <p className="text-muted-foreground text-sm mt-1">ROI projetado em 4 meses</p>
            </div>
          </div>

          {/* Financial Projection */}
          <div 
            className="glass-card p-5 rounded-3xl animate-fade-in-right"
            style={{ animationDelay: '0.3s' }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
                <div>
                  <p className="text-primary text-sm font-medium uppercase tracking-wider">Projeção</p>
                  <p className="text-xl font-bold text-foreground">Crescimento Mês a Mês</p>
                </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-border hover:bg-transparent">
                    <TableHead className="text-muted-foreground text-sm">Período</TableHead>
                    <TableHead className="text-muted-foreground text-sm">Faturamento</TableHead>
                    <TableHead className="text-muted-foreground text-sm">Investimento</TableHead>
                    <TableHead className="text-muted-foreground text-sm">Crescimento</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectionData.map((row, index) => (
                    <TableRow 
                      key={row.period} 
                      className={`border-border hover:bg-secondary/30 ${index === projectionData.length - 1 ? 'bg-primary/5' : ''}`}
                    >
                      <TableCell className="font-medium text-foreground text-base py-2">{row.period}</TableCell>
                      <TableCell className={`font-semibold text-base ${index === projectionData.length - 1 ? 'text-gradient-gold' : 'text-primary'}`}>
                        {row.revenue}
                      </TableCell>
                      <TableCell className="text-foreground/80 text-base">{row.investment}</TableCell>
                      <TableCell className="text-primary text-base">{row.roi}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Summary stats */}
            <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
              <div className="text-center p-4 rounded-xl bg-secondary/30">
                <p className="text-2xl font-bold text-foreground">R$ 482k</p>
                <p className="text-sm text-muted-foreground">Faturamento adicional</p>
              </div>
              <div className="text-center p-4 rounded-xl bg-secondary/30">
                <p className="text-2xl font-bold text-foreground">R$ 47k</p>
                <p className="text-sm text-muted-foreground">Investimento total</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
}
