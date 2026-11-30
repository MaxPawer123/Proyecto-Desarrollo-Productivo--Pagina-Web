"use client"

import Link from "next/link"

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section role="alert" className="mx-auto max-w-3xl px-5 py-20 text-center">
      <p className="text-sm font-semibold text-primary">Problema temporal</p>
      <h2 className="mt-4 font-serif text-4xl font-semibold">No se pudo cargar esta sección.</h2>
      <p className="mt-4 text-muted-foreground">Puedes intentar nuevamente o regresar a la página principal.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground">Reintentar</button>
        <Link href="/" className="rounded-lg border px-5 py-3 font-semibold text-primary">Ir al inicio</Link>
      </div>
    </section>
  )
}
