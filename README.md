# Eureka Educational Academy — sitio nuevo

Sitio nuevo de la escuela, construido con Astro. El sitio actual (`EU Website/vue-eureka-new`) no se modificó y nada de esto está publicado.

## Cómo verlo en tu computadora

Necesitas Node 22.23.4 o más nuevo.

```
npm install
npm run dev
```

Abre la dirección que aparece en la terminal (normalmente http://localhost:4321). Español: `/es/`. Inglés: `/`.

`npm run build` genera el sitio final en `dist/`.

## Regla del proyecto

Los textos y las imágenes son los mismos del sitio actual. Lo nuevo es el diseño y la tecnología. Si después se decide cambiar un texto o una imagen, se cambia en un solo lugar.

## Qué está hecho

Páginas, cada una en inglés y español, con las mismas direcciones y el mismo menú del sitio actual:

| Página | Inglés | Español |
| --- | --- | --- |
| Home | `/` | `/es/` |
| About Us | `/about` | `/es/about` |
| Philosophy | `/philosophy` | `/es/philosophy` |
| Therapy | `/therapy` | `/es/therapy` |
| Scholarships | `/scholarships` | `/es/scholarships` |
| Procurement | `/procurement` | `/es/procurement` |
| Tuition and Fees | `/tuition` | `/es/tuition` |
| Admissions | `/admissions` | `/es/admissions` |
| Formulario de interés | `/admissions/apply` | `/es/admissions/apply` |
| Contact Us | `/contact` | `/es/contact` |
| FAQ | `/faq` | `/es/faq` |
| Pagar en línea (vista previa, nueva) | `/pay` | `/es/pay` |
| Portal (vista previa, nuevo) | `/portal` | `/es/portal` |

La dirección vieja `/theraphy` redirige a `/therapy`.

Los formularios de Contacto e Interés usan la misma cuenta y plantillas de EmailJS del sitio actual. No se probó un envío real desde el sitio nuevo.

La portada incluye el mismo formulario de donación de Donorbox ("Support Our Summer Program"). No se pudo comprobar que cargue desde el entorno donde se construyó el sitio; hay que verlo al correr `npm run dev`.

## Textos que no vienen del sitio actual

- Las pantallas de pagos y portal, que no existían.
- Los enlaces "Familias", "Maestros" y "Pagar" de la barra superior.
- La página Tuition en español: el sitio actual la muestra solo en inglés, así que se tradujeron sus cinco frases.
- La descripción para buscadores (no se ve en la página).

## Imágenes

Son las del sitio actual, copiadas a `public/images/` con nombres claros. Las que pesaban varios megabytes se redujeron de tamaño sin cambiar la imagen (por ejemplo, la de terapia ocupacional pasó de 8,5 MB a 146 KB).

## Qué falta conectar

- **Pagos.** La pantalla existe pero no cobra. Falta elegir el procesador de pagos.
- **Portal.** La pantalla de inicio de sesión existe pero no funciona. Falta decidir cuentas y base de datos.
- **Redes sociales.** Hay enlaces a Facebook e Instagram, igual que en el sitio actual.

## Contenido que conviene revisar más adelante

Se copió tal cual, pero tiene fechas pasadas:

- Scholarships habla del año escolar 2021-2022 y de las becas Gardiner y McKay.
- Tuition habla del año escolar 2025/2026 y de fechas límite de 2025.
- Los textos en español y en inglés no siempre dicen lo mismo.

## Cambio respecto al formulario actual

En el formulario de interés, las preguntas de terapias y seguro médico solo aparecen, y solo son obligatorias, cuando la familia elige "Escuela y Terapia". En el sitio actual son obligatorias siempre.

## Dónde está cada cosa

- `src/styles/global.css` — colores y tipografía. Todos los colores salen del logo.
- `src/data/site.ts` — dirección, teléfono, redes, becas, colegiatura, donación.
- `src/i18n/legacy/` — los textos del sitio actual, sin cambios. De aquí sale casi todo.
- `src/i18n/ui.ts` — los pocos textos nuevos (pagos, portal).
- `src/layouts/Base.astro` — estructura común de todas las páginas.
- `src/components/` — encabezado, pie, formularios.
- `src/pages/[...lang]/` — una página por archivo; cada una se genera en inglés y en español.
- `public/` — logo, favicon, imágenes y documentos PDF.
- `catalogo/` — las pantallas de diseño que se mostraron al personal (no forman parte del sitio).

## Requisitos acordados

- Mismos textos e imágenes del sitio actual.
- Sin fotos reales de estudiantes de la escuela (las imágenes actuales son de banco de imágenes).
- Colores relacionados con el logo.
- Pagos en línea, con los datos de tarjeta manejados por el procesador y no por el sitio.
- Acceso privado para padres y para maestros.
- Redes sociales vinculadas a la página.
- Español e inglés.
