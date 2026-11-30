import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, FileText } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { projectDeliverables } from "@/lib/proyecto-data"
import { EvidenceGallery } from "@/components/evidence-gallery"

export const metadata: Metadata = {
  title: "Memoria y archivo académico | Proyecto Agro UMSA",
  description: "Consulta los documentos institucionales, diagnósticos, modelos multidisciplinarios y evidencias visuales del proyecto de cooperación agropecuaria.",
}

export default function MemoriaPage() {
  const groups = ["Documentos", "Diagnósticos", "Modelos"]
  return (
    <>
      <PageHeader eyebrow="Memoria del proyecto" title="Conocimiento que permanece." description="Un archivo de consulta para estudiantes, docentes, investigadores y familias productoras, construido a partir de los materiales publicados por el proyecto." />
      <section aria-labelledby="archive-title" className="bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><BookOpen className="h-4 w-4" aria-hidden="true" /> Archivo académico</p>
          <h2 id="archive-title" className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Documentos para consulta</h2>
          <p className="mt-3 max-w-3xl text-sm text-muted-foreground">Consulta la memoria institucional, los diagnósticos y los modelos de cooperación. Para citar los materiales, verifica la autoría, el año y las condiciones de uso en cada documento original.</p>
          {groups.map(group => (
            <section key={group} className="mt-10" aria-label={group}>
              <h3 className="mb-4 text-lg font-semibold">{group}</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {projectDeliverables.filter(d => d.section === group).map(d => (
                  <article key={d.id} className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                    <div className="relative aspect-[16/9] bg-muted">
                      <Image src={d.image} alt={d.imageAlt} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-contain p-3" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="flex items-center gap-1.5 text-xs font-semibold text-primary"><FileText className="h-4 w-4" aria-hidden="true" /> {group}</p>
                      <h4 className="mt-2 text-lg font-semibold">{d.title.trim()}</h4>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-border px-4 py-2 text-sm font-semibold text-primary hover:bg-muted">Consultar original <ArrowUpRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (nueva pestaña)</span></a>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
          <div className="mt-10 rounded-2xl border border-border bg-muted/30 p-6">
            <h3 className="font-semibold">Reconocimiento y uso académico</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Los materiales forman parte del trabajo colectivo del proyecto. Respeta los créditos y permisos indicados en los originales. La inclusión en el portal no implica una licencia abierta de reproducción.</p>
            <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-primary">
              <Link href="/quienes-somos" className="hover:underline">Conocer al equipo</Link>
              <Link href="/productos" className="hover:underline">Consultar todos los productos</Link>
            </div>
          </div>
        </div>
      </section>
      <EvidenceGallery />
    </>
  )
}
