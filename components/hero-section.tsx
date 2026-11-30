import Link from "next/link"
import Image from "next/image"
import { ArrowDown, MapPin, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image src="/hero-quinoa.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
        <div
          className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/65 to-background"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/55 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
            <span>Sica Sica · Patacamaya · Bolivia</span>
          </div>

          <h1 className="font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
             Cooperación Agropecuaria a <span className="text-primary">Familias Productoras</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            Desarrollo Comunitario Productivo en el corazón de{" "}
            <span className="font-medium text-foreground">Sica Sica</span> y{" "}
            <span className="font-medium text-foreground">Patacamaya</span>. Una iniciativa universitaria que une
            ciencia, tecnología y conocimiento ancestral.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button asChild size="lg" className="rounded-full px-7 text-base shadow-md">
              <Link href="/proyecto" className="inline-flex items-center gap-2">
                Conoce el Proyecto
                <ArrowDown className="h-4 w-4 -rotate-45" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-border/70 bg-background/70 px-7 text-base backdrop-blur"
            >
              <Link href="/productos"><BookOpen className="h-4 w-4" aria-hidden="true" /> Explorar productos</Link>
            </Button>
          </div>
          <Link href="/memoria" className="mt-6 inline-flex text-sm font-semibold text-foreground underline underline-offset-4">Consultar la memoria académica del proyecto</Link>
        </div>
      </div>
    </section>
  )
}
