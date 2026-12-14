# AllSquare — Frontend
 
SPA de AllSquare: app de finanzas personales con gastos compartidos en grupos (pisos, familias). Proyecto de final de grado de DAW. El backend (NestJS) vive en el repositorio `allsquare-backend`.
 
Responde siempre en español. No cambies el stack ni las reglas de negocio sin proponerlo antes.
 
## Stack
 
- React + TypeScript + Vite, Node 22 LTS, pnpm
- React Router (rutas protegidas por sesión y rol de grupo)
- TanStack Query para los datos del servidor + Axios como cliente HTTP
- React Hook Form + Zod para formularios
- Tailwind CSS + shadcn/ui para estilos y componentes
- Recharts para las gráficas
- Zustand solo para estado global pequeño (usuario, tema)
- Despliegue en Vercel
 
## Comandos
 
```bash
pnpm install
pnpm dev                      # servidor de desarrollo
pnpm build && pnpm preview
pnpm lint && pnpm format
pnpm gen:api                  # genera tipos desde el Swagger del back (openapi-typescript)
pnpm dlx shadcn@latest add <componente>
```
 
## Estructura
 
```
src/
  api/          # instancia de Axios y tipos generados del back
  features/     # una carpeta por dominio: auth, dashboard, expenses, groups...
  components/   # componentes compartidos (ui/ = shadcn)
  hooks/
  stores/       # Zustand
  routes/
  lib/          # utilidades (formato de dinero, fechas)
```
 
## Reglas
 
- **Una sola instancia de Axios** en `src/api`, con `withCredentials: true` y un interceptor que renueva el token ante un 401 y reintenta.
- Los tokens van en cookies httpOnly: **nunca guardar tokens en localStorage**.
- Todas las peticiones al back pasan por TanStack Query (`useQuery` / `useMutation`), no `useEffect` + fetch.
- Los tipos de la API se generan desde el Swagger; no escribirlos a mano.
- **El dinero llega en céntimos (enteros).** Convertir a euros solo al mostrarlo, con `Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })`.
- En el dashboard personal se muestra la parte del usuario de cada gasto, no el total pagado. Las partes de gastos compartidos se marcan como tales y son de solo lectura para quien no creó el gasto.
- Componentes en PascalCase, hooks con prefijo `use`. Estilos solo con clases de Tailwind.
- Variables de entorno con prefijo `VITE_` en `.env`, nunca en Git. `VITE_API_URL=/api`: en desarrollo el proxy de Vite reenvía `/api` al back en `http://localhost:3000`.
 