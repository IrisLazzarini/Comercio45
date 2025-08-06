# Escuela Superior de Comercio Nº 45 - Sitio Web Oficial

## 🏫 Sobre la Institución

La Escuela Superior de Comercio Nº 45 "Dr. José Roberto González" es una institución educativa de nivel terciario ubicada en San Justo, Santa Fe, Argentina. Fundada el 18 de marzo de 1957, cuenta con más de 65 años de trayectoria en la formación de profesionales.

## 🎓 Carrera Ofrecida

**Técnico Superior en Análisis Funcional de Sistemas Informáticos**
- Duración: 3 años
- Nivel: Educación Superior No Universitaria
- Resolución: 2120/2016 (Ministerio de Educación de Santa Fe)
- Validez nacional del título

## 🛠️ Tecnologías Utilizadas

Este sitio web fue desarrollado con:
- **HTML5** - Estructura semántica y accesible
- **CSS3** - Estilos modernos con variables CSS y animaciones
- **JavaScript Vanilla** - Funcionalidad interactiva sin dependencias
- **Bootstrap 5.3.0** - Sistema de grillas y componentes responsivos (solo CDN)

## ✨ Características

### Diseño y UX
- ✅ Diseño moderno y profesional
- ✅ Totalmente responsivo (mobile-first)
- ✅ Paleta de colores institucional (verde #2f6c3a y amarillo #e3b800)
- ✅ Animaciones suaves y transiciones
- ✅ Modo oscuro con toggle manual
- ✅ Iconos SVG embebidos

### Funcionalidades
- ✅ Navegación con scroll suave
- ✅ Formulario de contacto con validación
- ✅ Galería de imágenes placeholder
- ✅ Plan de estudios con tabs interactivos
- ✅ Botón "volver arriba"
- ✅ Indicador de scroll animado
- ✅ Easter egg secreto (↑↑↓↓←→←→BA)

### Accesibilidad
- ✅ Estructura semántica HTML5
- ✅ Navegación por teclado
- ✅ Contraste adecuado de colores
- ✅ Soporte para lectores de pantalla
- ✅ Reducción de movimiento para usuarios sensibles

### Performance
- ✅ Código optimizado y minificado
- ✅ Throttling en eventos de scroll
- ✅ Lazy loading para animaciones
- ✅ Sin dependencias externas (excepto Bootstrap CDN)

## 📁 Estructura del Proyecto

```
comercio45/
├── index.html          # Página principal
├── css/
│   └── styles.css      # Estilos personalizados
├── js/
│   └── script.js       # Funcionalidad JavaScript
├── README.md           # Documentación
└── package.json        # Configuración del proyecto
```

## 🚀 Instalación y Uso

1. **Clonar el repositorio:**
```bash
git clone [url-del-repositorio]
cd comercio45
```

2. **Abrir en navegador:**
```bash
# Opción 1: Abrir directamente
open index.html

# Opción 2: Servidor local con Python
python -m http.server 8000

# Opción 3: Servidor local con Node.js
npx serve .
```

3. **Desarrollo:**
El proyecto no requiere build process. Simplemente edita los archivos y recarga el navegador.

## 🎨 Personalización

### Colores
Las variables CSS están definidas en `:root`:
```css
:root {
    --primary-color: #2f6c3a;    /* Verde institucional */
    --secondary-color: #e3b800;   /* Amarillo dorado */
    /* ... más variables */
}
```

### Contenido
Para modificar el contenido, editar las secciones correspondientes en `index.html`:
- **Inicio**: Hero section
- **Sobre Nosotros**: Historia e información institucional
- **La Carrera**: Plan de estudios y perfil profesional
- **Galería**: Placeholder para imágenes
- **Contacto**: Formulario y datos de contacto

## 🎯 Secciones del Sitio

1. **Inicio** - Hero section con llamadas a la acción
2. **Sobre Nosotros** - Historia, misión, visión y contacto
3. **La Carrera** - Información completa sobre la carrera
4. **Galería** - Imágenes institucionales (placeholders)
5. **Contacto** - Formulario funcional y datos de contacto

## 🎮 Easter Egg

¡Hay un easter egg oculto! Usa la secuencia de teclas del código Konami:
`↑ ↑ ↓ ↓ ← → ← → B A`

## 📱 Compatibilidad

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Dispositivos móviles (iOS/Android)

## 🔧 Configuración Adicional

### Modo Oscuro
El sitio incluye un modo oscuro que se puede activar con el botón en el footer. La preferencia se guarda en localStorage.

### Formulario de Contacto
El formulario incluye validación en tiempo real. Para conectar con un backend:
1. Modificar la función `handleFormSubmit` en `script.js`
2. Agregar endpoint de destino
3. Implementar envío AJAX

### Google Maps
Para integrar Google Maps real:
1. Obtener API key de Google Maps
2. Reemplazar el placeholder del mapa con el componente de Google Maps
3. Configurar las coordenadas de la institución

## 📄 Licencia

Este proyecto fue desarrollado para la Escuela Superior de Comercio Nº 45 "Dr. José Roberto González".

## 👨‍💻 Desarrollo

Desarrollado con ♥ para la educación pública.

---

**Lema Institucional:** "1957 – Educación, Formación y Trabajo – 2025"
