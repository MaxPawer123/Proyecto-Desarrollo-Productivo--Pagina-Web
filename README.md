# 🌱 Cooperación Agropecuaria a Familias Productoras

**Plataforma web de difusión, interacción social y transferencia de conocimiento para el desarrollo agropecuario en Sica Sica y Patacamaya, Bolivia.**

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Bolivia](https://img.shields.io/badge/Contexto-Altiplano_boliviano-2E7D32)

## Sobre el proyecto

Este sitio web documenta y difunde los resultados de una iniciativa universitaria de cooperación agropecuaria e interacción social de la **Universidad Mayor de San Andrés (UMSA)**, en el contexto de la Dirección de Investigación, Posgrado e Interacción Social (DIPGIS).

El proyecto integra conocimientos técnicos, sociales, económicos y tecnológicos para contribuir al fortalecimiento de las capacidades de las familias productoras del altiplano boliviano.

La plataforma reúne diagnósticos multidisciplinarios, modelos de cooperación, actividades de campo, recursos educativos y soluciones de agricultura digital desarrolladas en el marco del proyecto.

## 🎬 Videos del proyecto

Conoce el proyecto de cooperación agropecuaria y la propuesta tecnológica Yapu Aroma a través de los siguientes recursos audiovisuales.

### Presentación del proyecto

[![Ver video de presentación del proyecto en YouTube](https://img.youtube.com/vi/j8GqMQWbbYE/hqdefault.jpg)](https://youtu.be/j8GqMQWbbYE?si=Q2RZXBFE4lO6kQgS)

[▶ Ver presentación del proyecto en YouTube](https://youtu.be/j8GqMQWbbYE?si=Q2RZXBFE4lO6kQgS)

## Objetivos de la plataforma

- Visibilizar el trabajo multidisciplinario de la universidad en las comunidades.
- Facilitar el acceso a documentos, diagnósticos y materiales educativos.
- Difundir experiencias de capacitación y cooperación agropecuaria.
- Promover prácticas agrícolas sostenibles y tecnologías apropiadas al contexto rural.
- Presentar herramientas digitales que apoyen la gestión productiva y económica.
- Preservar la memoria del proyecto y sus actividades.

## Contexto territorial

El proyecto se desarrolla en el contexto de los municipios de **Sica Sica y Patacamaya**, en el departamento de La Paz, Bolivia. Los materiales publicados hacen referencia a comunidades como Milla Milla, Imilla Imilla, Tarucamarca, Viscachani y Chiarumani.

Entre los temas abordados se encuentran la producción de quinua y hortalizas, los costos de producción, el manejo del suelo, los bioinsumos y la organización comunitaria.

## Funcionalidades

| Sección | Descripción |
| --- | --- |
| Inicio | Presentación institucional y navegación hacia las áreas del proyecto |
| El proyecto | Memoria, diagnósticos, modelos multidisciplinarios y tecnología |
| Historia | Línea temporal de las principales etapas del proyecto |
| Actividades | Talleres, encuestas, visitas de campo y encuentros con productores |
| Productos | Catálogo de recursos educativos, publicaciones y material audiovisual |
| Quiénes somos | Presentación del equipo multidisciplinario |
| Yapu Aroma | Difusión de la aplicación móvil agrícola y sus características |

El sitio incorpora navegación adaptable a dispositivos móviles, filtros de categorías, imágenes, enlaces a documentos externos y recursos audiovisuales.

## Innovación tecnológica: Yapu Aroma

Yapu Aroma es una aplicación móvil orientada a la gestión agrícola de familias productoras. Complementa las actividades del proyecto mediante herramientas para:

- Registrar siembras y parcelas.
- Gestionar gastos y costos de producción.
- Registrar cantidades producidas y precios de venta.
- Calcular indicadores económicos y simular escenarios.
- Asociar fotografías y ubicación a las parcelas.
- Generar reportes en PDF.
- Almacenar información localmente y sincronizarla al recuperar conectividad.

La aplicación está desarrollada con React Native, Expo y SQLite, y cuenta con una API REST independiente basada en Node.js, Express y PostgreSQL.

[Repositorio de Yapu Aroma Móvil](https://github.com/MaxPawer123/Proyecto-YapuAroma-Movil)

> El portal web es una plataforma de difusión. No consume actualmente la API de Yapu Aroma ni administra los registros privados de productores.

## Memoria y archivo académico

La ruta `/memoria` reúne documentos institucionales, diagnósticos, modelos multidisciplinarios y una galería de imágenes de las actividades existentes. La biblioteca de productos permite búsquedas por texto, categoría y formato. Los contadores de inicio se derivan de las fichas del catálogo, no representan métricas de impacto social.

## Recursos educativos y productos

La plataforma reúne materiales como:

- Juegos didácticos: Desafío Yapu Aroma, La Ruta del Productor y Yapu Saberes.
- Recetarios y materiales sobre valor agregado.
- Contenido audiovisual de difusión y educación agrícola.
- Diagnósticos, memorias y modelos multidisciplinarios.

Los materiales enlazados se consultan mediante los servicios externos correspondientes, sujetos a sus permisos de acceso.

## Tecnologías

| Tecnología | Uso |
| --- | --- |
| Next.js 16 | Framework web y App Router |
| React 19 | Componentes de interfaz |
| TypeScript | Tipado estático |
| Tailwind CSS 4 | Estilos y diseño adaptable |
| Radix UI / shadcn/ui | Componentes de interfaz |
| Lucide React | Iconografía |
| Vercel Analytics | Analítica web |
| v0 | Apoyo al desarrollo de interfaces |

## Arquitectura

El sitio está organizado por páginas, componentes reutilizables y archivos de datos TypeScript. Esta arquitectura permite mantener contenido institucional sin requerir una base de datos propia.

```mermaid
flowchart TD
    A["Visitante"] --> B["Next.js / App Router"]
    B --> C["Páginas del proyecto"]
    C --> D["Componentes reutilizables"]
    C --> E["Contenido en lib/"]
    D --> F["Imágenes y recursos públicos"]
    C --> G["Documentos y videos externos"]
    C --> H["Presentación de Yapu Aroma"]
```

## Estructura del repositorio

```text
app/
  actividades/           # Actividades de campo
  historia/              # Historia y línea temporal
  productos/             # Catálogo de recursos
  proyecto/              # Diagnósticos, modelos y tecnología
  quienes-somos/         # Equipo multidisciplinario
  globals.css            # Estilos globales
  layout.tsx             # Diseño general y metadatos
  page.tsx               # Página principal
components/
  ui/                    # Componentes de interfaz
  hero-section.tsx
  bento-grid.tsx
  activities-section.tsx
  products-section.tsx
  team-section.tsx
  site-navbar.tsx
  site-footer.tsx
lib/
  activities-data.ts
  milestones-data.ts
  products-data.ts
  proyecto-data.ts
  team-data.ts
public/                  # Recursos estáticos e imágenes
next.config.mjs
package.json
pnpm-lock.yaml
```

## Instalación y desarrollo local

### Requisitos

- Node.js 22 LTS o una versión compatible con Next.js 16.
- Git.
- pnpm (recomendado por el archivo de bloqueo del repositorio).

```bash
git clone https://github.com/MaxPawer123/Proyecto-Desarrollo-Productivo--Pagina-Web.git
cd Proyecto-Desarrollo-Productivo--Pagina-Web
pnpm install
pnpm dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

### Comandos disponibles

| Comando | Descripción |
| --- | --- |
| `pnpm dev` | Iniciar el servidor de desarrollo |
| `pnpm build` | Generar una compilación de producción |
| `pnpm start` | Ejecutar la compilación de producción |
| `pnpm lint` | Revisar el código con ESLint |

## Actualización del contenido

| Archivo | Contenido administrado |
| --- | --- |
| `lib/activities-data.ts` | Actividades, imágenes y videos |
| `lib/milestones-data.ts` | Hitos del proyecto |
| `lib/products-data.ts` | Materiales y productos educativos |
| `lib/proyecto-data.ts` | Documentos, diagnósticos, modelos y tecnología |
| `lib/team-data.ts` | Información del equipo |

Para añadir nuevos contenidos, actualiza el archivo correspondiente, incorpora los recursos gráficos en `public/` cuando sea necesario y verifica los permisos de los enlaces externos.

## Despliegue

El proyecto puede desplegarse en una plataforma compatible con Next.js, como Vercel. Se recomienda ejecutar las comprobaciones de código y compilación antes de publicar cambios.

Verifica la configuración del proyecto de alojamiento y la conexión con el repositorio de GitHub.

## Hoja de ruta

- Optimizar imágenes y rendimiento web.
- Reforzar las comprobaciones de TypeScript y las pruebas de navegación.
- Mejorar accesibilidad y metadatos para buscadores.
- Verificar periódicamente enlaces externos y permisos de documentos.
- Mantener actualizados los recursos educativos y la memoria del proyecto.

## Reconocimientos

Universidad Mayor de San Andrés (UMSA), equipo multidisciplinario del proyecto y familias productoras participantes de Sica Sica y Patacamaya.

La difusión de fotografías, documentos y materiales debe respetar los permisos de sus autores y de las personas participantes.

---

**Universidad, tecnología y conocimiento al servicio del desarrollo agropecuario boliviano.**
