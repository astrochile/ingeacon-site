# Sitio Web INGEACON

Sitio institucional de INGEACON Sociedad Constructora, construido en Next.js
(App Router) + Tailwind CSS. Contenido y fotos tomados del Brochure
Corporativo 2026.

## Estructura

- `/` — Inicio
- `/quienes-somos` — Quiénes Somos
- `/servicios/obras-civiles`
- `/servicios/piping-hdpe`
- `/servicios/movimiento-de-tierra`
- `/servicios/fortificacion-de-taludes`
- `/servicios/metalmecanica`
- `/experiencia` — Tabla de mandantes 2017–2026 + proyectos destacados
- `/contacto` — Formulario + mapa

Los textos y datos de servicios/experiencia están centralizados en
`lib/services.ts` — para editar contenido, ese es el primer lugar a mirar.

## Correr en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Pendiente / a definir con el cliente

1. **Formulario de contacto**: hoy el endpoint (`app/api/contacto/route.ts`)
   recibe el mensaje pero solo lo registra en el log del servidor — no envía
   correos todavía. Para que llegue a contacto@ingeaconchile.cl hay que
   conectar un proveedor de email (recomendado: Resend, tiene *free tier* y
   se integra en ~10 líneas) y agregar la API key como variable de entorno
   en Vercel.
2. **Página "Equipo"**: el sitio original tenía una página con fotos y
   experiencia del staff. El brochure no traía esa información, así que no
   se incluyó — se puede agregar cuando haya fotos/bios del equipo.
3. **Dominio**: el sitio está listo para apuntar `www.ingeaconchile.cl` una
   vez desplegado en Vercel (Vercel > Project > Settings > Domains).
4. **Fotos**: las imágenes de proyectos se extrajeron del brochure y se
   comprimieron para web. Si el cliente tiene fotos en mayor resolución o
   quiere reemplazar alguna, están en `public/images/`.

## Deploy (GitHub + Vercel)

```bash
git init
git add .
git commit -m "Sitio INGEACON"
git remote add origin https://github.com/tu-usuario/tu-repo.git
git branch -M main
git push -u origin main
```

Luego en vercel.com: **Add New → Project → importar el repo → Deploy**.
Cada `git push` a `main` vuelve a desplegar automáticamente.
