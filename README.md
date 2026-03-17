# WeAreContent | Brand-DNA Engine v2.0

Proyecto técnico para una aplicación de asistente de marca (Wizard) de alto rendimiento, construida con Next.js y Material UI.

## 🚀 Características Principales

### 🌍 Internacionalización (i18n)
- **Cambio Dinámico**: Soporta Inglés (EN) y Español (ES) de manera fluida desde el selector en el encabezado.
- **Alcance Global**: Todos los elementos de la interfaz, opciones de navegación y contenidos dinámicos están completamente traducidos.
- **Gestión de Estado**: Implementado mediante un `AppContext` personalizado que sincroniza el idioma en toda la aplicación.

### 🌓 Temas Dinámicos (Theming)
- **Temas por Ruta**:
    - **Ruta 1 (Modo Claro)**: Paleta profesional Blanco/Fucsia, diseñada para claridad y análisis detallado.
    - **Ruta 2 (Modo Oscuro)**: Paleta premium Negro/Verde Esmeralda con efectos de resplandor para una experiencia inmersiva.
- **Control Global**: El sistema de temas se adapta automáticamente según la ruta seleccionada o la preferencia del usuario.

### 🔍 Ruta 1: Configuración de Marca (Brand Setup)
- **Selección de Fuente**: Permite elegir entre un análisis automático de URL o entrada manual de datos.
- **Simulación de Análisis de URL**: 
    - Incluye cargadores profesionales ("Analyzing website...") para mejorar la experiencia de usuario.
    - **Resultados Estilo Pingdom**: Muestra métricas detalladas de Grado de Desempeño, Tamaño de Página, Tiempo de Carga y Cantidad de Solicitudes.

### 📝 Ruta 2: Cuestionario de Inteligencia
- **Lógica por Pasos**: Sistema de bloqueo inteligente que deshabilita pasos futuros hasta completar los anteriores (locking).
- **Selección Única**: Restricción técnica para asegurar la integridad de los datos en cada caja de selección.
- **Flujo de Envío**: Transición animada desde el cuestionario hacia una pantalla de "Analizando respuestas" y finalmente a un mensaje de éxito con botón de retorno al inicio.

## 🛠 Stack Tecnológico
- **Core**: [React](https://reactjs.org/) & [Next.js](https://nextjs.org/) (Pages Router).
- **Estilos**: [Material UI (MUI)](https://mui.com/) v6 con tokens de diseño personalizados.
- **Animaciones**: [Framer Motion](https://www.framer.com/motion/) para transiciones de página suaves y micro-interacciones.
- **Iconografía**: [MUI Icons Material](https://mui.com/material-ui/material-icons/).
- **Estado Global**: React Context API para configuraciones de Tema, Idioma y Progreso.

---
*Desarrollado como ejercicio técnico para WeAreContent.*
