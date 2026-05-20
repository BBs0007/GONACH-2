import { Reveal } from "./Reveal";
import { ShieldCheck, HeartHandshake, Ruler, Scale, Award, Lightbulb } from "lucide-react";

const values = [
  { icon: ShieldCheck, label: "Responsabilidad" },
  { icon: HeartHandshake, label: "Compromiso" },
  { icon: Ruler, label: "Disciplina Técnica" },
  { icon: Scale, label: "Integridad" },
  { icon: Award, label: "Calidad" },
  { icon: Lightbulb, label: "Innovación" },
];

export function Values() {
  return (
    <section id="valores" className="py-24 lg:py-32 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-sm font-semibold tracking-widest uppercase text-accent">Valores Corporativos</span>
            <h2 className="mt-3 font-display text-4xl lg:text-5xl font-extrabold text-foreground">
              Nuestros valores fundamentales
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-6 gap-5 mt-14">
          {values.map((v, i) => (
            <Reveal key={v.label} delay={i * 60}>
              <div className="group flex flex-col items-center text-center rounded-2xl bg-card border border-border p-6 hover:border-accent hover:shadow-card transition-smooth h-full">
                <div className="h-16 w-16 rounded-2xl bg-gradient-brand flex items-center justify-center text-white mb-4 group-hover:rotate-6 transition-smooth">
                  <v.icon size={28} />
                </div>
                <h3 className="font-display font-bold text-foreground">{v.label}</h3>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}