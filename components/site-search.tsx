"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ArrowUpRight, ArrowRight } from "lucide-react"

type Entry = { id: string; title: string; description: string; category: string; detail: string; href: string; external: boolean }
const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()

export function SiteSearch({ entries }: { entries: Entry[] }) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("Todas")
  const [limit, setLimit] = useState(12)
  const words = normalize(query).split(/\s+/).filter(Boolean)
  const categories = ["Todas", ...Array.from(new Set(entries.map(e => e.category)))]
  const results = entries.filter(e => (category === "Todas" || e.category === category) &&
    words.every(word => normalize([e.title, e.description, e.category, e.detail].join(" ")).includes(word)))
    .sort((a,b) => {
      const score = (e: Entry) => words.filter(w => normalize(e.title).includes(w)).length
      return score(b) - score(a)
    })
  return (
    <section aria-label="Resultados de búsqueda" className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <div className="rounded-2xl border bg-card p-5 sm:p-8">
        <label htmlFor="site-query" className="mb-2 block font-semibold">¿Qué deseas encontrar?</label>
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <input id="site-query" type="search" value={query} onChange={e => { setQuery(e.target.value); setLimit(12) }} placeholder="Ej. suelos, quinua, costos, diagnóstico..." className="min-h-12 w-full rounded-xl border bg-background py-3 pl-12 pr-4 text-base" />
        </div>
        <div role="group" aria-label="Filtrar resultados" className="mt-4 flex flex-wrap gap-2">
          {categories.map(c => <button type="button" key={c} aria-pressed={category === c} onClick={() => { setCategory(c); setLimit(12) }} className={`min-h-10 rounded-full px-4 text-sm font-medium ${category === c ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-secondary"}`}>{c}</button>)}
        </div>
      </div>
      <p role="status" className="my-5 text-sm text-muted-foreground">{results.length} coincidencias en el archivo del proyecto</p>
      <div className="space-y-3">
        {results.slice(0, limit).map(e => (
          <article key={e.id} className="rounded-xl border bg-card p-5">
            <p className="text-xs font-semibold text-primary">{e.category} · {e.detail}</p>
            <h2 className="mt-2 text-lg font-semibold">{e.title}</h2>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{e.description}</p>
            {e.external && /^https:\/\//i.test(e.href) ? <a href={e.href} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Consultar recurso <ArrowUpRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (nueva pestaña)</span></a> : !e.external ? <Link href={e.href} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">Consultar sección <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link> : <p className="mt-3 text-xs text-muted-foreground">Enlace no disponible</p>}
          </article>
        ))}
      </div>
      {!results.length && <div className="rounded-xl border border-dashed p-8 text-center"><h2 className="font-semibold">Sin resultados</h2><p className="mt-2 text-sm text-muted-foreground">Prueba otra palabra o elimina los filtros.</p><button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={() => { setQuery(""); setCategory("Todas"); setLimit(12) }}>Restablecer búsqueda</button></div>}
      {limit < results.length && <button type="button" className="mt-6 rounded-lg border px-5 py-3 text-sm font-semibold text-primary hover:bg-muted" onClick={() => setLimit(v => v + 12)}>Mostrar más resultados</button>}
    </section>
  )
}
