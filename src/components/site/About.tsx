import { Target, Eye } from "lucide-react";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Quiénes Somos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Construimos confianza a través de la <span className="text-gradient-brand">excelencia técnica</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-12 mt-14">
          <Reveal className="lg:col-span-3 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              <strong className="text-foreground">GONACH Servicios Generales</strong> es una empresa especializada
              en brindar soluciones integrales en infraestructura, mantenimiento y servicios técnicos para
              sectores estratégicos como energía y telecomunicaciones, obras civiles y sistemas HVAC.
            </p>
            <p>
              Somos un equipo técnico altamente comprometido, enfocado en entregar soluciones eficientes,
              seguras y de alta calidad, adaptadas a las necesidades únicas de cada cliente y entorno operativo.
            </p>
            <p>
              En GONACH, cada proyecto es una oportunidad para construir confianza, fortalecer relaciones
              comerciales y contribuir al crecimiento sostenible de la infraestructura de nuestros clientes.
            </p>
            <div className="pt-4">
              <div className="inline-block border-l-4 border-accent pl-5 py-2">
                <p className="font-display text-xl lg:text-2xl font-bold text-foreground italic">
                  "Soluciones Integrales en Infraestructura y Tecnología"
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-2 space-y-5">
            <Reveal delay={100}>
              <div className="group relative rounded-2xl bg-gradient-brand p-[1px] shadow-card">
                <div className="rounded-2xl bg-card p-7 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-cta flex items-center justify-center text-white">
                      <Target size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground">Misión</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Brindar soluciones integrales de infraestructura, mantenimiento y servicios técnicos
                    especializados con altos estándares de seguridad, eficiencia y calidad.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="group relative rounded-2xl bg-gradient-brand p-[1px] shadow-card">
                <div className="rounded-2xl bg-card p-7 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-11 w-11 rounded-xl bg-gradient-cta flex items-center justify-center text-white">
                      <Eye size={22} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-foreground">Visión</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Convertirnos en una empresa líder y de confianza en servicios técnicos de infraestructura
                    en Bolivia y la región.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}