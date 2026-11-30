import Link from "next/link"
import { ArrowUpRight, BookOpen, CalendarDays, GraduationCap, MapPin, PlayCircle } from "lucide-react"
import { products } from "@/lib/products-data"
import { activities } from "@/lib/activities-data"
import { milestones } from "@/lib/milestones-data"
import { projectDeliverables } from "@/lib/proyecto-data"

export function ProjectLegacy() {
  const stats = [
    { value: products.length, label: "Fichas de recursos", href: "/productos", icon: BookOpen },
    { value: projectDeliverables.length, label: "Entregables documentados", href: "/proyecto", icon: GraduationCap },
    { value: activities.length, label: "Actividades registradas", href: "/actividades", icon: MapPin },
    { value: milestones.length, label: "Hitos de la trayectoria", href: "/historia", icon: CalendarDays },
  ]
  return (
    <section aria-labelledby="legacy-title" className="border-t border-border/50 bg-muted/30 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Memoria y resultados</p>
        <h2 id="legacy-title" className="mt-3 font-serif text-3xl font-semibold text-foreground sm:text-4xl">Un legado de trabajo colectivo</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground">Explora los materiales, actividades y experiencias documentados por el equipo multidisciplinario de la UMSA junto a las familias productoras de Sica Sica y Patacamaya.</p>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stats.map(({ value, label, href, icon: Icon }) => (
            <Link key={href} href={href} className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary focus-visible:outline-2 focus-visible:outline-primary">
              <Icon className="mb-3 h-5 w-5 text-primary" aria-hidden="true" />
              <p className="text-3xl font-semibold tabular-nums text-foreground">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </Link>
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">Los conteos corresponden a fichas publicadas en el portal, no a indicadores de impacto ni a beneficiarios únicos.</p>
        <div className="mt-10 grid gap-6 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="flex items-center gap-2 text-sm font-semibold text-primary"><PlayCircle className="h-5 w-5" aria-hidden="true" /> Presentación audiovisual</p>
            <h3 className="mt-3 font-serif text-2xl font-semibold text-foreground">Conoce la experiencia del proyecto</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Una presentación para acercarse al trabajo realizado. También puedes consultar los tutoriales y materiales educativos en nuestra biblioteca de productos.</p>
            <Link href="/productos" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Explorar recursos y tutoriales <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
          </div>
          <a href="https://youtu.be/j8GqMQWbbYE" target="_blank" rel="noopener noreferrer" className="group flex min-h-44 flex-col items-center justify-center gap-3 rounded-2xl bg-[#003d4c] p-6 text-center text-white focus-visible:outline-2 focus-visible:outline-primary">
            <PlayCircle className="h-14 w-14 text-[#c7df45] transition group-hover:scale-105" aria-hidden="true" />
            <span className="font-semibold">Ver presentación del proyecto</span>
            <span className="text-xs text-white/80">Abrir en YouTube · enlace externo</span>
          </a>
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
          <p className="text-sm text-muted-foreground">Detrás de cada material hay un trabajo interdisciplinario y comunitario.</p>
          <Link href="/memoria" className="text-sm font-semibold text-primary hover:underline">Explorar archivo académico y galería <span aria-hidden="true">↗</span></Link>
          <Link href="/quienes-somos" className="text-sm font-semibold text-primary hover:underline">Conoce al equipo <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>
  )
}
