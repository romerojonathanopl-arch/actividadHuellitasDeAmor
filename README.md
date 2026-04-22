Proyecto web de alta de productos con Next.js, Tailwind CSS, TypeScript y Supabase.

## Getting Started

1) Instala dependencias:

```bash
npm i
```

2) Crea el archivo `.env.local` con base en `.env.local.example` y coloca tus credenciales de Supabase:

```env
NEXT_PUBLIC_SUPABASE_URL=https://TU-PROYECTO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY
```

3) En Supabase, ejecuta el script `supabase/init.sql` en SQL Editor.

Ese script crea la tabla `productos`, activa RLS y agrega políticas para lectura e inserción con la llave `anon`.

4) Ejecuta el proyecto:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Notas

- El frontend lee y registra productos en Supabase desde la tabla `productos`.
- Variables requeridas: `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- Si no configuras Supabase, la app funciona en modo local (usa `localStorage` del navegador).

