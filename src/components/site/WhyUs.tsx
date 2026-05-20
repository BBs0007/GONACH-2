import { Users, ShieldCheck, Settings2, CheckCircle2, Hammer, TrendingUp } from "lucide-react";
import { Reveal } from "./Reveal";

const features = [
  { icon: Users, title: "Equipo Técnico con Experiencia", desc: "Profesionales calificados con trayectoria comprobada en proyectos de alta exigencia." },
  { icon: ShieldCheck, title: "Seguridad y Cumplimiento", desc: "Aplicamos protocolos estrictos para proteger personas, equipos y operaciones." },
  { icon: Settings2, title: "Soluciones Personalizadas", desc: "Diseñamos cada servicio en función del entorno operativo y los objetivos del cliente." },
  { icon: CheckCircle2, title: "Ejecución Confiable", desc: "Cumplimos plazos, alcance y calidad acordados en cada intervención técnica." },
  { icon: Hammer, title: "Equipamiento Moderno", desc: "Trabajamos con herramientas e instrumentos actualizados para óptimos resultados." },
  { icon: TrendingUp, title: "Mejora Continua", desc: "Revisamos y optimizamos nuestros procesos para elevar la calidad del servicio." },
];

export function WhyUs() {
  return (
    <section className="py-24 lg:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Por qué Elegirnos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Por qué elegir <span className="text-gradient-brand">GONACH</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <div className="group h-full rounded-2xl border border-border bg-card p-7 hover:border-accent/60 hover:shadow-elevated hover:-translate-y-1 transition-smooth">
                <div className="h-12 w-12 rounded-xl bg-gradient-cta flex items-center justify-center text-white shadow-glow mb-5 group-hover:scale-110 transition-smooth">
                  <f.icon size={22} />
                </div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}