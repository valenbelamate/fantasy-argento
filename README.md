# 🇦🇷 Fantasy Argento — Guía de instalación

## Paso 1: Configurar Supabase

1. Entrá a https://supabase.com y creá un nuevo proyecto
2. Esperá que el proyecto se cree (1-2 minutos)
3. Andá a **SQL Editor** (menú izquierdo)
4. Pegá TODO el contenido del archivo `supabase_schema.sql` y hacé click en **Run**
5. Andá a **Project Settings → API**
6. Copiá el **Project URL** y el **anon public key**

## Paso 2: Subir el código a GitHub

1. Entrá a https://github.com y hacé click en **New repository**
2. Nombralo `fantasy-argento`, dejalo en **Public** y hacé click en **Create repository**
3. En la página del repositorio vacío, hacé click en **uploading an existing file**
4. Arrastrá TODOS los archivos de esta carpeta (incluyendo la carpeta `src`)
5. Hacé click en **Commit changes**

## Paso 3: Publicar en Vercel

1. Entrá a https://vercel.com
2. Hacé click en **Add New Project**
3. Conectá tu cuenta de GitHub y seleccioná el repositorio `fantasy-argento`
4. Antes de deployar, en **Environment Variables** agregá:
   - `VITE_SUPABASE_URL` → el Project URL que copiaste
   - `VITE_SUPABASE_ANON_KEY` → el anon key que copiaste
5. Hacé click en **Deploy**
6. En 2 minutos Vercel te da una URL tipo `fantasy-argento.vercel.app`

## Paso 4: Configurar autenticación en Supabase

1. En Supabase andá a **Authentication → URL Configuration**
2. En **Site URL** poné la URL de Vercel (ej: `https://fantasy-argento.vercel.app`)
3. En **Redirect URLs** agregá también esa URL

## ¡Listo! 🎉

Compartí la URL con tus amigos, registrense y a jugar.

---

## Cómo jugar

1. **Registro**: Cada amigo crea su cuenta con email y contraseña
2. **Crear liga**: El organizador crea la liga y obtiene un código de 6 letras
3. **Unirse**: Los demás ingresan el código para unirse
4. **Draft**: Cuando están todos, el creador hace click en "Iniciar Draft" y los jugadores se reparten automáticamente
5. **Mercado**: Cualquiera puede subastar sus jugadores. Las subastas duran 24hs y gana el que más ofrezca
6. **Chat**: Hablen entre ustedes dentro de la liga
