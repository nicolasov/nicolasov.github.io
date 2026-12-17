# Portfolio de Nicolás Oliva Vélez

Sitio estático en Astro, publicado en <https://nicolasov.github.io>. Cada push a
`main` lo publica con GitHub Actions.

```bash
npm install
npm run dev
```

El servidor local queda en <http://127.0.0.1:3016>. Las instrucciones para agentes están en `AGENTS.md` y el último estado, en `docs/handoffs/`.

## Nombres

En la Mac el proyecto es la carpeta `prj0016-personal-site`; en GitHub, el
repositorio `nicolasov.github.io`. Son lo mismo. GitHub Pages exige ese nombre de
repositorio para publicar en `https://nicolasov.github.io`, sin nada después de la
barra. Detalle y alternativas en `AGENTS.md`.

## Sumar un caso

1. Crear la carpeta `src/content/work/<nombre-del-caso>/`. El nombre va en inglés,
   en minúsculas y con guiones: es la URL (`/work/<nombre-del-caso>/`).
2. Poner ahí las imágenes: `cover.jpg` (horizontal, 2400 × 1600) y, si querés,
   `still-1.jpg` (vertical) y `still-2.jpg` (horizontal).
3. Crear `index.md` (español) en la misma carpeta. Lo más simple es copiar el de otro caso
   y cambiar título, bajada, resumen, color, resultados y texto.

La grilla de inicio y el enlace "Siguiente caso" se arman solos, según `order`
(el más bajo va primero). Con `draft: true` el caso no se publica.

Las disciplinas posibles están en `src/config/work.ts`.

### Versión en inglés

En la misma carpeta, `index.en.md` con los textos en inglés: `headline`,
`summary`, `sector`, `results`, `stillsAlt` (textos alternativos de las imágenes,
en orden) y el cuerpo. Imágenes, color, año y disciplinas salen de `index.md`. Si
falta `index.en.md`, la versión en inglés muestra el caso en español.

## Idiomas

El sitio está en español (`/`) y en inglés (`/en/`). La primera vez muestra el
idioma del navegador del visitante; el botón ES/EN del encabezado lo cambia y se
recuerda. Los textos fijos (menú, botones, frase de presentación) están en los dos
idiomas en `src/i18n/ui.ts`.

## Otros datos

El mail y los perfiles están en `src/config/site.ts`; la frase de presentación, en
`src/i18n/ui.ts` (`intro`).

## Créditos y licencias

Basado en el tema [Lucenta](https://github.com/xocothemes/lucenta) de Andrei Alba,
con licencia MIT (ver `LICENSE`). Las fuentes e íconos conservan sus licencias en
`public/fonts/` y `src/icons/`.
