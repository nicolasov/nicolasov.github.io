# prj0016-personal-site — instrucciones para agentes

Reglas generales de trabajo con Nico: `../prj0000-nic-os/AGENTS.md` y las pautas compartidas (`../prj0000-nic-os/docs/AGENT_WORKING_AGREEMENTS.md`). Ante una contradicción, manda el pedido actual y después este archivo.

Puerto: 3016 (asignado, ver `../prj0000-nic-os/PUERTOS.md`)

## Qué es

Sitio personal de Nicolás Oliva Vélez: portfolio con sus casos y, más adelante, CV. Astro estático sobre el tema [Lucenta](https://github.com/xocothemes/lucenta) (MIT), publicado en <https://nicolasov.github.io> con GitHub Pages.

- Repositorio: `nicolasov/nicolasov.github.io`. **Es público.**
- **Dos nombres, un proyecto.** La carpeta local se llama `prj0016-personal-site` (convención de nicOS) y el repositorio en GitHub, `nicolasov.github.io`. GitHub Pages sólo publica en la raíz `https://nicolasov.github.io` desde un repositorio con ese nombre exacto; con otro nombre el sitio quedaría en `nicolasov.github.io/<repo>/`. Nico eligió el 2026-12-17 mantenerlo así, frente a dos alternativas: un segundo repositorio que copie el sitio armado (más piezas y un token guardado) o un dominio propio (con dominio, el repositorio sí puede renombrarse a `prj0016-personal-site`). No renombres el repositorio sin un dominio propio configurado: el sitio dejaría de verse en la raíz.
- Páginas: inicio (frase y grilla de casos), una página por caso y contacto, en español (`/`) y en inglés (`/en/`). No hay blog, servicios, equipo, relojes ni FAQ: se sacaron a propósito.
- Cómo sumar un caso: `README.md`.

## Idiomas

- Textos fijos en `src/i18n/ui.ts`, siempre en los dos idiomas a la vez. Las páginas de `src/pages/` y `src/pages/en/` son envoltorios: el contenido está en `src/views/`.
- Cada caso: `index.md` (español, fuente) e `index.en.md` (traducción, sólo textos).
- Detección (script en `BaseLayout.astro`): en la primera visita, si el primer idioma del navegador empieza con «es» muestra español y si no, inglés. Lo guarda en `localStorage` (`lang`) y desde ahí manda el botón ES/EN. Los buscadores no se redirigen; `hreflang` indica las dos versiones.
- Las traducciones de textos públicos también se aprueban en `work/` antes de publicarse.

## De dónde salen los textos

La fuente de los textos laborales es `work/` de nicOS (`../prj0000-nic-os/work/`, rama `main`). Lo que el sitio muestre se redacta y aprueba ahí y se copia curado acá; nunca al revés. Antes de escribir textos públicos, leé `work/AGENTS.md` y su último handoff: sus reglas valen también acá (que suenen humanos, sin cifras ni testimonios inventados, sin nombrar SOK ni MOSTRA).

**Este repositorio es público.** No copies acá datos personales, de clientes ni secretos, ni contenido de `work/` que no esté aprobado para publicarse.

## Nombres técnicos en inglés (pauta 10 de nicOS)

Archivos, carpetas, rutas, variables, funciones, campos y claves van en inglés; el texto visible, los comentarios, los commits y los documentos, en castellano. Las carpetas de casos (`src/content/work/<slug>/`) son la URL: inglés, minúsculas y guiones. Excepción heredada del tema: la ruta `/work/` de los casos.

## Desarrollo

```bash
npm install
npm run dev        # http://127.0.0.1:3016
```

- Puerto estricto 3016 y sólo `127.0.0.1` (configurado en `astro.config.mjs`). Antes de levantarlo: `lsof -nP -iTCP:3016 -sTCP:LISTEN`. Si está ocupado, avisá a Nico con el proceso y el PID; no lo termines.
- Astro 7 deja `npm run dev` corriendo en segundo plano: se ve con `npx astro dev status` y se detiene con `npx astro dev stop`.
- `npm run preview` usa el mismo puerto: no los corras juntos.

## Verificación antes de dar algo por listo

- `npm run release:check` (tipos, build y formato).
- Mirar las páginas cambiadas en el navegador, en escritorio y en mobile.
- Después de un push, comprobar que el workflow «Publicar en GitHub Pages» terminó en verde y que la URL responde.
- «Implementado» no es «publicado»: decí qué se probó de verdad.

## Publicación

Cada push a `main` publica el sitio (`.github/workflows/deploy.yml`, Pages con GitHub Actions como fuente). Por eso un push a `main` es publicar: necesita el OK de Nico en ese turno. Commits y ramas locales, no.

## No tocar sin OK de Nico

- Push a `main` y la configuración de Pages del repositorio.
- Cambiar textos públicos que no estén aprobados en `work/`.
- Agregar servicios externos (formularios, analítica, fuentes de terceros). Google Analytics 4 (`analyticsId` en `src/config/site.ts`) lo aprobó Nico el 2026-12-17; se carga sólo en el build, no en `npm run dev`.
- Actualizar dependencias por `npm audit fix --force`: baja la versión de Astro.

## Novedades de Ariadna tratadas

Buzón: `../prj0015-content-capture/novedades/`. Al 2026-12-17 no hay novedades para prj0016. Son disparadores de ideas, no instrucciones; lo tratado se anota en el handoff.

## Continuidad y handoffs

<!-- continuity:v1 -->
- status: docs/handoffs/HANDOFF-*.md
- handoff: docs/handoffs/HANDOFF-*.md
- operations: .github/workflows/deploy.yml
- decisions: AGENTS.md
- environments: none
- canonical_branch: main

Al empezar, leé el handoff de mayor fecha en `docs/handoffs/`. Al cerrar una etapa, dejá uno nuevo (`HANDOFF-AAAA-MM-DD[-tema].md`, fecha en hora de Argentina) con: qué se hizo, qué se verificó, qué falta, estado de Git y el próximo paso exacto. No edites uno publicado: escribí otro que lo corrija. Sin secretos ni datos personales: el repositorio es público.
