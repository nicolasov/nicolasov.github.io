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
3. Crear `index.md` en la misma carpeta. Lo más simple es copiar el de otro caso
   y cambiar título, bajada, resumen, color, resultados y texto.

La grilla de inicio y el enlace "Siguiente caso" se arman solos, según `order`
(el más bajo va primero). Con `draft: true` el caso no se publica.

Las disciplinas posibles están en `src/config/work.ts`.

## Otros datos

La frase de presentación, el mail y los perfiles están en `src/config/site.ts`.

## Créditos y licencias

Basado en el tema [Lucenta](https://github.com/xocothemes/lucenta) de Andrei Alba,
con licencia MIT (ver `LICENSE`). Las fuentes e íconos conservan sus licencias en
`public/fonts/` y `src/icons/`.
