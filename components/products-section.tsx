"use client"

import { useState } from "react"
import { ArrowUpRight, Search, Video, FileText, Presentation, ExternalLink, X } from "lucide-react"
import { products } from "@/lib/products-data"
import { cn } from "@/lib/utils"

function resourceType(url: string) {
  if (/youtube\.com|youtu\.be/i.test(url)) return "Video"
  if (/docs\.google\.com\/presentation/i.test(url)) return "Presentación"
  if (/drive\.google\.com/i.test(url)) return "Archivo"
  return "Recurso externo"
}

function normalize(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
}

export function ProductsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const [type, setType] = useState("Todos")
  const categories = Array.from(new Set(products.map(p => p.category.trim())))
  const types = ["Todos", ...Array.from(new Set(products.map(p => resourceType(p.url))))]
  const filteredProducts = products.filter(p =>
    (!selectedCategory || p.category.trim() === selectedCategory) &&
    (type === "Todos" || resourceType(p.url) === type) &&
    normalize(query).split(/\s+/).every(word => normalize(p.name + " " + p.description + " " + p.category).includes(word))
  )
  const reset = () => { setQuery(""); setSelectedCategory(null); setType("Todos") }

  return (
    <section className="bg-background py-12 sm:py-20" aria-label="Biblioteca de productos">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 rounded-2xl border border-border bg-card p-5 sm:p-7">
          <h2 className="font-serif text-2xl font-semibold text-foreground">Biblioteca de recursos</h2>
          <p className="mt-2 text-sm text-muted-foreground">Busca los materiales desarrollados por el equipo y filtra por categoría o formato.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_200px]">
            <div>
              <label htmlFor="resource-search" className="mb-2 block text-sm font-medium">Buscar material</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-3 h-5 w-5 text-muted-foreground" aria-hidden="true" />
                <input id="resource-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ej. quinua, biol, Yapu Aroma..." className="w-full rounded-lg border border-border bg-background py-2.5 pl-10 pr-3 text-sm focus-visible:outline-2 focus-visible:outline-primary" />
              </div>
            </div>
            <div>
              <label htmlFor="resource-format" className="mb-2 block text-sm font-medium">Formato</label>
              <select id="resource-format" value={type} onChange={e => setType(e.target.value)} className="w-full rounded-lg border border-border bg-background p-2.5 text-sm focus-visible:outline-2 focus-visible:outline-primary">
                {types.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Categorías">
            {[null, ...categories].map(cat => (
              <button type="button" key={cat ?? "all"} aria-pressed={selectedCategory === cat} onClick={() => setSelectedCategory(cat)} className={cn("rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-primary", selectedCategory === cat ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80")}>
                {cat ?? "Todas"} ({cat ? products.filter(p => p.category.trim() === cat).length : products.length})
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <p role="status" aria-live="polite" className="text-sm text-muted-foreground">{filteredProducts.length} de {products.length} recursos</p>
          {(query || selectedCategory || type !== "Todos") && <button type="button" onClick={reset} className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"><X className="h-4 w-4" aria-hidden="true" /> Limpiar filtros</button>}
        </div>
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-10 text-center">
            <p className="font-semibold">No encontramos recursos con esos filtros.</p>
            <button type="button" onClick={reset} className="mt-3 text-sm font-medium text-primary underline">Ver todos los recursos</button>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map(product => {
              const format = resourceType(product.url)
              const Icon = format === "Video" ? Video : format === "Presentación" ? Presentation : format === "Archivo" ? FileText : ExternalLink
              return (
                <article key={product.id} className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/50">
                  <div className="flex items-start justify-between gap-2">
                    <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg", product.color)}><product.icon className="h-6 w-6" aria-hidden="true" /></div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-xs font-medium"><Icon className="h-3.5 w-3.5" aria-hidden="true" />{format}</span>
                  </div>
                  <p className="mt-4 text-xs font-medium text-primary">{product.category.trim()}</p>
                  <h3 className="mt-1 font-semibold leading-snug text-foreground">{product.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                  {product.url !== "#" ? <a href={product.url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 self-start rounded-lg border border-border px-3 py-2 text-sm font-medium text-primary hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary">{format === "Video" ? "Ver video" : "Abrir recurso"}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> (abre una nueva pestaña)</span></a> : <p className="mt-5 text-xs text-muted-foreground">Enlace pendiente</p>}
                </article>
              )
            })}
          </div>
        )}
        <p className="mt-8 text-xs leading-relaxed text-muted-foreground">Los materiales externos están sujetos a los permisos de sus autores y proveedores de alojamiento. Las categorías corresponden al catálogo del proyecto.</p>
      </div>
    </section>
  )
}
