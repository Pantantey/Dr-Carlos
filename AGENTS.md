## Proyecto

Este proyecto corresponde al sitio web de un doctor desarrollado con React utilizando Vite y JavaScript.

El objetivo es construir una página moderna, rápida, limpia y fácil de mantener mediante una arquitectura basada en componentes reutilizables.

---

# Stack tecnológico

* React
* Vite
* JavaScript (ES6+)
* CSS (sin frameworks inicialmente)

No agregar librerías externas a menos que sean realmente necesarias.

---

# Objetivos del proyecto

* Mantener el código simple y legible.
* Priorizar componentes reutilizables.
* Evitar duplicación de código.
* Mantener una estructura organizada.
* Facilitar futuras modificaciones.

---

# Arquitectura

Organizar el proyecto de forma similar a:

src/

* assets/
* components/
* pages/
* hooks/
* utils/
* App.jsx
* main.jsx

Si una carpeta aún no es necesaria, no crearla hasta que realmente aporte valor.

---

# Componentes

Cada componente debe tener una única responsabilidad.

Evitar componentes demasiado grandes.

Si un componente supera aproximadamente las 250 líneas, evaluar dividirlo.

---

# Estilo de código

* Utilizar funciones en lugar de clases.
* Utilizar componentes funcionales.
* Preferir const sobre let cuando sea posible.
* Utilizar arrow functions.
* Mantener nombres descriptivos.
* Mantener una indentación consistente.
* Eliminar código muerto.
* No dejar console.log de depuración.

---

# CSS

* Mantener el CSS organizado.
* Evitar estilos repetidos.
* Utilizar nombres de clases claros.
* Priorizar Flexbox y Grid.
* El diseño debe ser responsive.

---

# Diseño

El sitio debe transmitir:

* Profesionalismo
* Limpieza
* Confianza
* Simplicidad

Evitar interfaces recargadas.

---

# Organización

Separar correctamente:

* Layout
* Componentes reutilizables
* Secciones
* Recursos estáticos

---

# Estado

No utilizar estados globales si no son necesarios.

Utilizar useState únicamente cuando sea necesario.

No sobrecomplicar la lógica.

---

# Accesibilidad

Siempre considerar:

* etiquetas semánticas
* imágenes con alt
* botones reales para acciones
* enlaces para navegación
* contraste adecuado
* navegación mediante teclado

---

# Rendimiento

* Evitar renders innecesarios.
* No optimizar prematuramente.
* Mantener el código simple antes que complejo.

---

# Buenas prácticas

Antes de crear un nuevo componente:

1. Revisar si ya existe uno reutilizable.
2. Revisar si puede ampliarse uno existente.
3. Solo crear uno nuevo cuando realmente sea necesario.

---

# Al modificar código

Antes de implementar cambios:

* comprender la estructura existente
* respetar el estilo actual
* mantener consistencia
* evitar romper funcionalidades existentes

---

# Dependencias

No instalar nuevas dependencias sin una razón clara.

Preferir soluciones nativas de React cuando sea posible.

---

# Objetivo final

Construir un sitio profesional, mantenible, modular y fácil de escalar, manteniendo siempre una arquitectura limpia basada en componentes reutilizables.
