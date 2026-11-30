import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { SiteSearch } from "@/components/site-search"
import { products } from "@/lib/products-data"
import { activities } from "@/lib/activities-data"
import { projectDeliverables } from "@/lib/proyecto-data"
import { milestones } from "@/lib/milestones-data"

export const metadata: Metadata = {
  title: "Buscar | Proyecto Agro UMSA",
  description: "Encuentra documentos, actividades, productos educativos y etapas del proyecto.",
}

export default function SearchPage() {
  const entries = [
    ...products.map(p => ({ id: "product-" + p.id, title: p.name, description: p.description, category: "Productos", detail: p.category.trim(), href: p.url, external: true })),
    ...projectDeliverables.map(d => ({ id: "document-" + d.id, title: d.title.trim(), description: d.description, category: "Proyecto", detail: d.section, href: d.url, external: true })),
    ...activities.map(a => ({ id: "activity-" + a.id, title: a.title, description: a.description, category: "Actividades", detail: a.tag, href: "/actividades", external: false })),
    ...milestones.map((m, i) => ({ id: "milestone-" + i, title: m.title, description: m.description, category: "Historia", detail: m.date, href: "/historia", external: false })),
  ]
  return (
    <>
      <PageHeader eyebrow="Buscador" title="Encuentra el conocimiento que necesitas." description="Consulta en un solo lugar los materiales y experiencias que documentan el trabajo del proyecto." />
      <SiteSearch entries={entries} />
    </>
  )
}
