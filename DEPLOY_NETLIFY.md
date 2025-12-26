# 🚀 Guía Rápida: Deploy en Netlify desde GitHub

## Pasos Rápidos

### 1. Preparar el repositorio Git (primera vez)
```bash
cd c:\Users\User\Desktop\Paginas\ ID\myabarber
git init
git add .
git commit -m "Proyecto M&A Barbershop - Página web"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/myabarber.git
git push -u origin main
```

### 2. En Netlify
1. Ve a https://netlify.com
2. Inicia sesión o crea cuenta con GitHub
3. Click en "Add new site" → "Import an existing project"
4. Selecciona tu repositorio
5. Las configuraciones están preconfiguradas en `.netlify.toml`
6. Click en "Deploy"

## Archivos Importantes para Netlify

✅ **`.netlify.toml`**: Configuración automática (ya está creada)
- Caché inteligente para assets
- Headers de seguridad
- Rewrites para SPA (si se necesita)

## Después del Deploy

Tu sitio estará en: `https://nombre-aleatorio.netlify.app`

Puedes:
- Cambiar el nombre del sitio en Site settings
- Conectar tu propio dominio
- Habilitar formularios de Netlify

## Actualizaciones Futuras

Solo haz `git push` y Netlify automáticamente redeploya el sitio.

---

Para más ayuda, contacta a tu desarrollador o visita https://docs.netlify.com
