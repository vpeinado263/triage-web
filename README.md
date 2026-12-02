# Trabajo Práctico: Sitio Educativo de Triage Hospitalario

Proyecto educativo desarrollado como trabajo práctico del curso de Desarrollo Web.

## Objetivo

Explicar de forma simple y visual el sistema de Triage utilizado en hospitales y centros de salud, ayudando a entender por qué no siempre se atiende por orden de llegada sino por gravedad clínica.

## Tecnologías Utilizadas

- HTML5
- CSS3
- JavaScript (vanilla, mínimo)
- Git
- GitHub

## Estructura del Proyecto

```
triage-web/
├── public/
│   └── image/
│       ├── triage.ico          # Favicon
│       ├── triage.webp         # Imagen de portada
│       └── triage-body.webp    # Imagen de fondo del body
├── src/
│   ├── pages/
│   │   └── index.html          # Página principal
│   └── styles/
│       └── styles.css          # Hoja de estilos
├── .gitignore                  # Archivos ignorados por Git
└── README.md                   # Este archivo
```

## Cómo Abrir el Proyecto

### Opción 1: Apertura Directa (Recomendada)
Haz doble clic en `src/pages/index.html` para abrirlo directamente en tu navegador. Las rutas relativas están configuradas para funcionar de esta manera.

### Opción 2: Servidor Local (Para Desarrollo)
Si prefieres usar un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx)
npx serve

# Con PHP
php -S localhost:8000
```

Luego abre `http://localhost:8000/src/pages/index.html` en tu navegador.

## Características

- **Página única semántica**: Header, nav, main, sections, footer
- **Sistema de Triage visual**: 6 niveles con código de colores estándar
- **Formulario de contacto accesible**: Validación nativa HTML5, autocomplete, ARIA
- **Diseño responsive**: Grid y flexbox, adaptable a móviles
- **Accesibilidad**: Focus visible, prefers-reduced-motion, contraste adecuado
- **Rendimiento**: Imágenes con lazy loading y fallback WebP

## Autor

Victor Hugo Peinado  
Profesional de la Salud | Estudiante de Desarrollo de Software  
[GitHub](https://github.com/vpeinado263) | [Correo](mailto:vpeinado263@gmail.com)

## Licencia

Proyecto educativo sin fines de lucro.