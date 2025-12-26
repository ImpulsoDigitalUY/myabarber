# M&A Barbershop - Página Web Estática

Página web moderna para la barbería M&A Barbershop, diseñada para mostrar trabajos y redirigir a clientes a redes sociales.

## 🎨 Características

- **Diseño Moderno**: Interface limpia con colores negro y plateado
- **Responsive**: Adaptado para todos los dispositivos (desktop, tablet, móvil)
- **Galería de Trabajos**: Muestra 9 fotos de cortes destacados
- **Redes Sociales**: Enlaces directos a Instagram y WhatsApp
- **Animaciones Suaves**: Efectos de hover y scroll animados
- **Bootstrap 5**: Framework CSS para estructura responsive
- **TypeScript**: Código tipado y bien estructurado
- **Vanilla JS**: Sin dependencias externas innecesarias
- **SEO Optimizado**: Meta tags, Open Graph, y Favicon incluidos

## 📁 Estructura del Proyecto

```
myabarber/
├── index.html          # Página principal optimizada
├── styles.css          # Estilos personalizados
├── app.js              # JavaScript compilado
├── app.ts              # Código fuente TypeScript
├── tsconfig.json       # Configuración de TypeScript
├── .netlify.toml       # Configuración para Netlify
├── .gitignore          # Archivo para Git
├── package.json        # Información del proyecto
├── assets/             # Imágenes
│   ├── corte1-9.png    # Fotos de cortes
│   ├── hero1-2.png     # Imágenes del hero
│   ├── logoartistico.png
│   ├── logofondoblancoletranegra.png
│   └── logofondonegroletrablanca.png
└── README.md           # Este archivo
```

## 🚀 Cómo Usar Localmente

### Opción 1: Abrir directamente
1. Simplemente abre `index.html` en tu navegador
2. La página está completamente funcional

### Opción 2: Compilar TypeScript (opcional)
Si deseas modificar el código TypeScript:

```bash
# Instalar TypeScript globalmente (si no lo tienes)
npm install -g typescript

# Compilar app.ts a app.js
tsc app.ts
```

### Opción 3: Usar con un servidor local
Para desarrollo, usa Live Server o similar:
```bash
# Con Python 3
python -m http.server 8000

# O con Node.js (http-server)
npx http-server
```

## 🌐 Deployment en Netlify

### Desde GitHub (Recomendado)

1. **Crear un repositorio en GitHub**
   ```bash
   git init
   git add .
   git commit -m "Inicial commit"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/myabarber.git
   git push -u origin main
   ```

2. **Conectar con Netlify**
   - Ve a [Netlify](https://netlify.com)
   - Inicia sesión con tu cuenta de GitHub
   - Haz clic en "New site from Git"
   - Selecciona tu repositorio
   - En "Build settings":
     - **Build command**: (dejar en blanco - es un sitio estático)
     - **Publish directory**: `.` (punto)
   - Haz clic en "Deploy site"

3. **Configuración automática**
   - El archivo `.netlify.toml` se aplicará automáticamente
   - Incluye configuración de caché, seguridad y rewrites

### Variables de entorno (si es necesario en el futuro)

En Netlify, puedes agregar variables en:
`Site settings → Build & deploy → Environment`

## 🎯 Características de Netlify Incluidas

✅ **Caché inteligente**: Los assets se cachean por 1 año, el HTML se valida siempre  
✅ **Headers de seguridad**: Protección contra XSS, Clickjacking y más  
✅ **SPA routing**: Rewrites automáticos para enrutamiento (si se agrega en el futuro)  
✅ **HTTPS**: Certificado SSL automático y gratuito  
✅ **Formularios**: Preparado para formularios de Netlify (opcional)  

## 🔧 Personalización

### Cambiar el enlace de Instagram
En `index.html`, busca:
```html
<a href="https://www.instagram.com/myabarbershop_/" target="_blank"
```

### Cambiar el número de WhatsApp
En `index.html`, busca:
```html
<a href="https://wa.me/59899664203" target="_blank"
```

### Agregar o cambiar imágenes
- Reemplaza las imágenes en la carpeta `assets/`
- Asegúrate de mantener los nombres: `corte1.png` a `corte9.png`, etc.

### Modificar colores
- Abre `styles.css`
- Busca las variables de color:
  - Plateado: `#c0c0c0`
  - Negro principal: `#0d0d0d`
  - Blanco: `#ffffff`
- Reemplaza con tus colores preferidos

## ✨ Características Técnicas

- **Smooth Scroll**: Desplazamiento suave entre secciones
- **Lazy Loading**: Las imágenes se cargan eficientemente
- **Intersection Observer**: Animaciones de scroll basadas en visibilidad
- **CSS Grid & Flexbox**: Layout moderno y flexible
- **CSS Gradients**: Efectos visuales sofisticados
- **SVG Icons**: Iconos escalables para redes sociales
- **Animaciones CSS**: Transiciones suaves sin JavaScript pesado
- **Favicon dinámico**: Logo en la pestaña y comparticiones sociales

## 📱 SEO Optimizado

✅ Meta descripciones  
✅ Palabras clave  
✅ Open Graph (Facebook, Twitter)  
✅ Favicon y Apple Touch Icon  
✅ Alt text descriptivo  
✅ Atributos ARIA para accesibilidad  

## 📞 Contacto

**WhatsApp**: +598 99 664 203  
**Instagram**: https://www.instagram.com/myabarbershop_/

## 🏆 Herramientas Utilizadas

- HTML5
- CSS3
- JavaScript / TypeScript
- Bootstrap 5
- Netlify (Deploy)
- GitHub (Versionado)

## 📄 Licencia

Todos los derechos reservados © 2025 M&A Barbershop

---

**Nota**: Esta es una página estática optimizada para producción. Para agregar funcionalidades dinámicas (como un formulario de contacto con envío de email), necesitarías un backend o usar Netlify Functions.
