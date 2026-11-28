# Migra360.com — Plataforma Bilingüe de Servicios Migratorios y Preparación Documental

Sitio web estático Zero-Build (HTML5 + CSS3 + JavaScript ES6 vanilla) listo para publicar en **Coolify** desde GitHub y servir bajo el dominio **`https://migra360.com`**.

## Contenido Implementado (Catálogo v1.0)
- **Soporte Bilingüe (`ES` / `EN`)** instantáneo desde la barra superior o mediante `?lang=en`.
- **Clasificación por nivel de intervención legal (3 modalidades):** `Gestión directa`, `Asesoría legal recomendada` y `Exclusivo de abogado`.
- **Trámites en los Estados Unidos (14 procedimientos):** búsqueda en vivo, filtros por modalidad y verificador interactivo de la regla del asterisco (`*`) para `N-400`, `I-751` e `I-130`.
- **Visas de los Estados Unidos (6 categorías):** `EB-2`, `O-1`, `H-1B`, `F-1`, `B-1/B-2` y `ESTA`.
- **Trámites en Otros Países (6 destinos):** Canadá, Reino Unido, Espacio Schengen, España, Australia y país de origen del solicitante.
- **Checklists Documentales (`5.1` a `5.6`):** pestañas interactivas y modal nativo `<dialog>` con documentos generales y específicos.
- **Tarifas de Referencia (noviembre 2026):** `MRV` ($185 USD), `SEVIS I-901` ($350 USD) y `Visa Integrity Fee` ($250 USD) con enlaces a `uscis.gov` y `travel.state.gov`.
- **Formulario de Evaluación:** conectado directamente a WhatsApp **`+1 (754) 304-9325`** (`https://wa.me/17543049325`) y respaldo a `contacto@migra360.com`.
- **Marco Legal y Aviso Oficial:** tabla de 5 disposiciones regulatorias y texto legal obligatorio en español e inglés.

## Despliegue en Coolify (`147.79.74.42`)
1. En **Coolify** -> **Add Resource** -> **Public / Private Repository (GitHub)** -> seleccionar `ejimenezsys/migra360` (rama `main`).
2. Seleccionar **Build Pack: Static** (o **Nixpacks** con *Is Static Site* activo; no requiere pasos de compilación).
3. Configurar el dominio **`https://migra360.com`** y **`https://www.migra360.com`**.
4. En **Hostinger DNS** (o delegando los NS a Cloudflare `andy.ns.cloudflare.com` / `joyce.ns.cloudflare.com`):
   - Registro `A` para `@` -> `147.79.74.42`
   - Registro `A` (o `CNAME`) para `www` -> `147.79.74.42` (o `migra360.com`)
5. Hacer clic en **Deploy** para emitir certificado SSL automático y dejar en vivo.
