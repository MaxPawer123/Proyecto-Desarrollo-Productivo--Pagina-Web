"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Camera } from "lucide-react"
import { activities } from "@/lib/activities-data"

const photos = activities.flatMap(activity =>
  Array.from(new Set([activity.image, ...(activity.images ?? [])]))
    .filter((src): src is string => typeof src === "string" && /^\/[^/].*\.(jpe?g|png|webp)$/i.test(src))
    .map(src => ({ src, activity }))
)

export function EvidenceGallery() {
  const [selected, setSelected] = useState("all")
  const [expanded, setExpanded] = useState(false)
  const groups = activities.filter(a => photos.some(p => p.activity.id === a.id))
  const filtered = photos.filter(p => selected === "all" || p.activity.id === selected)
  const visible = expanded ? filtered : filtered.slice(0, 6)
  return (
    <section id="galeria" aria-labelledby="gallery-title" className="border-t border-border/60 bg-background py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary"><Camera className="h-4 w-4" aria-hidden="true" /> Archivo visual</p>
            <h2 id="gallery-title" className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">Memoria fotográfica</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">Imágenes de las actividades ya publicadas por el proyecto, organizadas según su contexto original.</p>
          </div>
          <Link href="/actividades" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Ver crónica de actividades <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
        </div>
        <div className="mt-6 flex flex-wrap items-end gap-4">
          <div className="w-full max-w-lg">
            <label htmlFor="gallery-activity" className="mb-2 block text-sm font-medium">Filtrar por actividad</label>
            <select id="gallery-activity" value={selected} onChange={e => { setSelected(e.target.value); setExpanded(false) }} className="w-full rounded-lg border border-border bg-card p-3 text-sm">
              <option value="all">Todas las actividades</option>
              {groups.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
            </select>
          </div>
          <p role="status" className="pb-3 text-sm text-muted-foreground">{filtered.length} referencias visuales</p>
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ src, activity }) => (
            <figure key={activity.id + src} className="overflow-hidden rounded-2xl border border-border bg-card">
              <a href={encodeURI(src)} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] overflow-hidden bg-muted focus-visible:outline-2 focus-visible:outline-primary" aria-label={`Ampliar imagen de ${activity.title} (nueva pestaña)`}>
                <Image src={src} alt={activity.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition hover:scale-105" />
              </a>
              <figcaption className="p-4 text-sm font-medium leading-relaxed">{activity.title}</figcaption>
            </figure>
          ))}
        </div>
        {filtered.length > 6 && <button type="button" onClick={() => setExpanded(v => !v)} aria-expanded={expanded} className="mt-6 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-primary hover:bg-muted">{expanded ? "Mostrar menos imágenes" : "Ver todas las imágenes de la selección"}</button>}
        <p className="mt-5 text-xs text-muted-foreground">Archivo de actividades del proyecto. La reproducción y reutilización de las fotografías están sujetas a los permisos correspondientes.</p>
      </div>
    </section>
  )
}
