# MaynerOps · recursos y despliegue

## Imágenes institucionales

Las rutas de la tabla son relativas a `assets/`. Para sustituir una imagen, conserva el nombre y la extensión, publica el archivo y actualiza la página. Mantén el motivo central dentro del tercio medio para que sea visible en la versión móvil. Las dimensiones son recomendaciones. Los escudos de ESFORSE, ESSUNA y ESDEIM proceden de originales pequeños. Se conservó su resolución de origen. El acceso usa un recorte de una formación con la bandera ecuatoriana, sin texto institucional.

| Archivo | Fuente y contenido | Tamaño recomendado |
|---|---|---|
| escuelas/esmil.jpg | [Formación de ESMIL](https://www.esmil.mil.ec/wp-content/uploads/2023/09/RWG_0842.jpg) | 1600 × 900 JPG |
| logos/esmil.png | [Escudo ESMIL](https://esmil.mil.ec/wp-content/uploads/2022/03/cropped-ESMIL-270x270.png) | 256 × 256 PNG |
| escuelas/esforse.jpg | [Formación de ESFORSE](https://www.esforse.mil.ec/intranet/images/com_droppics/238/2026-11-16-02.jpeg) | 1600 × 900 JPG |
| logos/esforse.png | [Escudo ESFORSE](https://www.esforse.mil.ec/intranet/templates/helion/images/s5_logo.png) | 256 × 256 PNG |
| escuelas/essuna.jpg | [Formación de ESSUNA](https://essuna.armada.mil.ec/web/image/19622-5f297999/dep2.jpeg) | 1600 × 900 JPG |
| logos/essuna.png | [Escudo ESSUNA](https://essuna.armada.mil.ec/theme_armada/static/src/images/essuna.jpg) | 256 × 256 PNG |
| escuelas/esmena.jpg | [Formación de ESMENA](https://esmena.edu.ec/wp-content/uploads/2021/07/somos-6.jpg) | 1600 × 900 JPG |
| logos/esmena.png | [Escudo ESMENA](https://esmena.edu.ec/wp-content/uploads/2026/12/cropped-LOGOESMENA-1.png) | 256 × 256 PNG |
| escuelas/esgrum.jpg | [Formación de ESGRUM](https://esgrum.armada.mil.ec/web/image/29160-9f7adf40/desenso%20torre%20ESGRUM.jpeg) | 1600 × 900 JPG |
| logos/esgrum.png | [Escudo ESGRUM](https://essuna.armada.mil.ec/theme_armada/static/src/images/esgrum.png) | 256 × 256 PNG |
| escuelas/esdeim.jpg | [Formación de ESDEIM](https://reclutamiento.armada.mil.ec/web/image/50891-5c8ef48a/DSC_0258.JPG) | 1600 × 900 JPG |
| logos/esdeim.png | [Escudo ESDEIM](https://reclutamiento.armada.mil.ec/web/image/50708-4386c959/ESDEIM%20LOGO.jfif) | 256 × 256 PNG |
| escuelas/esma.jpg | [Formación de ESMA](https://www.fae.mil.ec/wp-content/uploads/2023/03/WhatsApp-Image-2023-03-29-at-10.34.05.jpeg) | 1600 × 900 JPG |
| logos/esma.png | [Escudo ESMA](https://www.fae.mil.ec/wp-content/uploads/2021/08/ESMA-copia.png) | 256 × 256 PNG |
| escuelas/etfa.jpg | [Formación de ETFA](https://www.fae.mil.ec/wp-content/uploads/AscSegAni2.jpeg) | 1600 × 900 JPG |
| logos/etfa.png | [Escudo ETFA](https://www.fae.mil.ec/wp-content/uploads/2021/08/ETFA-copia.png) | 256 × 256 PNG |
| escuelas/login-hero.jpg | [Formación de aspirantes](https://www.esforse.mil.ec/fondo25.png) | 1600 × 900 JPG |

Las imágenes pertenecen a sus respectivos titulares. Revisa los permisos de publicación y el uso de las insignias antes de un lanzamiento público. MaynerOps es una herramienta independiente de preparación. Las portadas internas `run.webp`, `books.webp`, `chess.webp` y `notes.webp` son las fotografías de Unsplash incluidas en el proyecto original.

## GitHub Pages

1. Publica los cinco archivos de la raíz y la carpeta `assets/` juntos, respetando mayúsculas y minúsculas. Selecciona la raíz de la rama de publicación en **Settings → Pages**. La aplicación usa rutas relativas y no requiere compilación.
2. Activa HTTPS. En desarrollo usa localhost mediante Live Server. El GPS y el portapapeles requieren un contexto seguro. El GPS solo conserva distancia y duración. Si Android suspende la pestaña puede haber interrupciones.
3. En Supabase, configura **Authentication → URL Configuration** con la URL pública completa de Pages, incluida la ruta del repositorio y la barra final. Añade el destino de confirmación y la URL de desarrollo a las URL permitidas. Para producción revisa la confirmación de correo, SMTP y los límites de registro.
4. El cliente usa la clave publicable del proyecto en `auth.js`. Nunca incluyas claves secretas o de servicio en el repositorio. Las cuentas locales de la edición anterior no son cuentas de Supabase. No se transfieren contraseñas ni datos automáticamente.
5. Cada perfil se inicializa en la primera sesión autenticada. Si la confirmación está activa, esto ocurre después de verificar el correo. El JSON de progreso es la autoridad sobre el perfil actual. Auth conserva la elección inicial.

## Base de datos

La tabla ya está creada en el proyecto configurado. Este SQL documenta el esquema para **un proyecto nuevo**. No lo ejecutes sobre una instalación existente.

```sql
begin;
create table public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null check (jsonb_typeof(data) = 'object'),
  updated_at timestamptz not null default now()
);
alter table public.user_progress enable row level security;
revoke all on public.user_progress from anon, public, authenticated;
grant select, insert, update on public.user_progress to authenticated;
create policy own_read on public.user_progress for select to authenticated
  using ((select auth.uid()) = user_id);
create policy own_create on public.user_progress for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy own_update on public.user_progress for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
commit;
```

[Guía de seguridad por filas de Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)

## Sincronización y privacidad

La caché `maynerops_v1_<uuid>` contiene progreso sin cifrar en el navegador. Usa un perfil de navegador privado en un equipo compartido. Evita guardar diagnósticos, documentos personales o secretos en las notas. Para conservar cambios sin red, vuelve a conectar el mismo dispositivo y espera a que indique **Guardado automático ✓** antes de borrar los datos del navegador.

Cada copia pendiente contiene una instantánea completa. Al reconectar se conserva la más reciente según las marcas de tiempo, sin combinar campos. Mantén los relojes sincronizados y evita editar en paralelo desde dos dispositivos. El navegador puede cancelar peticiones al cerrar una pestaña. La caché permite reintentar al iniciar sesión otra vez. Hace falta conexión para abrir el sitio y autenticar una cuenta.

El día se calcula en la zona horaria local. Cada materia conserva el tema asignado hasta el final del día. Los repasos se cuentan desde cada sesión completada, con intervalos de 3, 7 y 14 días. La lección psicológica o el quiz mixto suman un día a la racha, sin duplicarlo al completar ambos. El progreso académico incluye los siete bloques principales, los refuerzos adicionales y el quiz.

En **Requisitos → Documentos y Seguimiento**, las etapas, fechas, listas y notas se conservan por escuela. Solo se guardan los textos y estados de la lista, sin adjuntar archivos médicos o de identidad. Las metas son personales y editables. Contrasta requisitos y marcas con la convocatoria oficial de cada escuela.

