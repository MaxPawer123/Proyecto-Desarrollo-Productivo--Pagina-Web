import Link from "next/link"

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">Página no encontrada · 404</p>
      <h1 className="mt-5 font-serif text-4xl font-semibold sm:text-5xl">Sigamos explorando el proyecto.</h1>
      <p className="mt-5 text-muted-foreground">La dirección puede haber cambiado. Los documentos y productos siguen disponibles desde el buscador y la biblioteca.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Volver al inicio</Link>
        <Link href="/buscar" className="rounded-lg border px-5 py-3 font-semibold text-primary">Buscar un recurso</Link>
      </div>
    </section>
  )
}
