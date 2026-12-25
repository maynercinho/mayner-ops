# Reglas del proyecto MaynerOps

- Stack: HTML5, CSS3 y JavaScript puro (sin npm ni build), compatible con GitHub Pages.
- Repositorio: https://github.com/maynercinho/mayner-ops — rama real: main.
- Web pública: https://maynercinho.github.io/mayner-ops/
- Base de datos: Supabase (public.user_progress con RLS: select, insert, update; NUNCA usar .delete()).
- Claves públicas ya están en auth.js (NUNCA agregar claves service_role ni secret).
- Rutas siempre relativas en minúsculas (sin "/" al inicio).
- Fechas y rachas siempre en hora local con getLocalDateKey() (no UTC crudo).
- Al terminar cualquier cambio:
  1. Verifica sintaxis con `node --check` en los `.js` modificados.
  2. Sube el número de versión `?v=` en index.html si cambiaste CSS o JS.
  3. Deja los cambios listos en commit o Pull Request hacia main.
