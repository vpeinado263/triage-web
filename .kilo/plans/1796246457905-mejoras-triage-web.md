# Plan: Mejoras al sitio Triage-Web

**Objetivo:** Pulir el sitio educativo estático de triage hospitalario (accesibilidad, usabilidad, corrección de rutas y documentación).

## Estado actual
- `src/pages/index.html`: página única, semántica básica (header/nav/main/section/footer), formulario sin acción, rutas relativas `../../public/...` y `../styles/...`.
- `src/styles/styles.css`: reset, grid de niveles de triage, backdrop-filter, animaciones hover.
- `public/image/`: favicon, imagen de portada, fondo body (webp).
- Sin `.gitignore`, sin tests, sin lint, README con erratas.

## Decisiones de diseño
- Mantener stack HTML/CSS puro (no añadir frameworks ni build tools): es un TP educativo.
- El formulario "Autoevaluación TRIAGE" se reinterpreta como formulario de contacto/consulta; no se implementa diagnóstico médico real.
- Idioma del plan y de los cambios: español, acorde al proyecto.

## Tareas

1. **Corregir rutas de recursos**
   - Verificar que `href="../../public/image/triage.ico"`, `href="../styles/styles.css"` y `url(../../public/image/triage-body.webp)` resuelvan correctamente al abrir `src/pages/index.html` directamente y al servir desde la raíz del repo.
   - Añadir `loading="lazy"` a las imágenes y un `<picture>` con fallback para navegadores antiguos que no soporten webp.

2. **Accesibilidad del formulario**
   - Añadir `required` a nombre, correo y mensaje.
   - Añadir `placeholder` a inputs y textarea.
   - Añadir `autocomplete` (name, email).
   - Añadir `aria-label` donde el label visual no sea suficiente.

3. **Funcionalidad mínima del formulario**
   - Añadir `action="#" method="POST"` y un script simple en JS que evite el envío real y muestre un mensaje de confirmación (sin backend).
   - Opcional: lógica muy básica de autoevaluación no diagnóstica (solo educativa, con descargo de responsabilidad).

4. **Corregir CSS**
   - Quitar `line-height: 0` de `.card-button`.
   - Dar color de fondo definido al botón (no solo hover).
   - Añadir `:focus-visible` en inputs, textarea y botón.
   - Añadir `prefers-reduced-motion: reduce` para desactivar animaciones hover.
   - Revisar contraste de textos sobre fondo degradado.

5. **Corregir footer**
   - Cambiar link de correo de `https://mail.google.com/...` a `mailto:vpeinado263@gmail.com`.

6. **Corregir README.md**
   - Corregir erratas: "Tegnologías" → "Tecnologías", "Ilustarcion" → "Ilustración".
   - Añadir descripción del propósito, cómo abrir el proyecto y estructura de carpetas.

7. **Añadir `.gitignore`**
   - Ignorar `node_modules/`, `.DS_Store`, `Thumbs.db`, logs de build.

## Criterios de aceptación / Validación
- Abrir `src/pages/index.html` en navegador: favicon, CSS y fondo cargan sin errores 404 en consola.
- Formulario: al pulsar Enviar con campos vacíos, el navegador bloquea el envío (validación nativa).
- Footer: link de correo abre el cliente de correo por defecto.
- Navegación con teclado (Tab) alcanza todos los elementos interactivos con foco visible.
- `git status` no rastrea archivos generados por el SO/editores tras añadir `.gitignore`.

## Riesgos
- `backdrop-filter` no soportado en navegadores muy antiguos (aceptable para proyecto educativo).
- Cualquier cambio de ruta rompe la carga si el HTML se abre desde otra ubicación.

## Abierto
- ¿Implementar la lógica de autoevaluación educativa en JS o dejar el formulario como contacto simple?