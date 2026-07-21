# 🐍 Snake Game

> *"El clásico juego de la serpiente reimplementado con HTML5 Canvas"*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Descripción

Juego clásico de la serpiente (Snake) desarrollado con HTML5 Canvas, CSS3 y JavaScript vanilla. Incluye controles de teclado y en pantalla, puntuación persistente con localStorage, y un diseño moderno con efectos de glassmorphism.

## 🎮 Funcionalidades

| Función | Descripción |
|---------|-------------|
| 🎯 **Juego** | Renderizado en Canvas 400x400 px |
| ⌨️ **Controles** | Flechas del teclado |
| 📱 **Controles táctiles** | D-pad virtual en pantalla |
| 🏆 **Puntuación** | Sistema de puntos (+10 por manzana) |
| 🥇 **High Score** | Persistente con localStorage |
| ⏸️ **Pausa** | Botón o barra espaciadora |
| 🚀 **Velocidad dinámica** | Aumenta con la puntuación |
| 💥 **Colisiones** | Detección de paredes y cuerpo propio |
| 📱 **Responsive** | Adaptado para móviles |

## 🕹️ Controles

| Tecla | Acción |
|-------|--------|
| `↑` | Mover arriba |
| `↓` | Mover abajo |
| `←` | Mover izquierda |
| `→` | Mover derecha |
| `Espacio` | Pausar / Reanudar |

## 🏗️ Estructura del Proyecto

```
Juego-Snake-Game/
└── snake-game/
    ├── index.html      # Estructura HTML del juego
    ├── script.js       # Lógica del juego
    └── style.css       # Estilos con efectos modernos
```

## 🎨 Tecnologías y Técnicas

### Frontend
- **HTML5 Canvas** — Renderizado del juego
- **CSS3** — Estilos modernos
- **JavaScript vanilla** — Lógica del juego (sin frameworks)

### Técnicas CSS
- **Linear Gradient** — Fondo degradado
- **Glassmorphism** — Efecto de vidrio esmerilado (backdrop-filter)
- **CSS Grid** — Layout del D-pad virtual
- **Flexbox** — Layout general
- **Transiciones** — Animaciones hover
- **Box/Text Shadows** — Efectos de sombra
- **Media Queries** — Responsive design

### JavaScript
- **Canvas API** — Renderizado de gráficos
- **localStorage** — Persistencia de high score
- **Game Loop** — Bucle del juego con setTimeout dinámico
- **Collision Detection** — Detección de colisiones

## 🚀 Cómo Jugarlo

1. Clona el repositorio:
   ```bash
   git clone https://github.com/Jeanfranco10/Juego-Snake-Game.git
   ```
2. Abre `snake-game/index.html` en tu navegador
3. Haz clic en **🎮 Iniciar** o presiona una flecha
4. Usa las flechas del teclado o los botones de la pantalla
5. ¡Come manzanas y evita chocar!

## 📏 Reglas del Juego

- 🍎 Cada manzana = **+10 puntos**
- ⚠️ No choques con las paredes
- ⚠️ No choques contigo mismo
- 🚀 La velocidad aumenta con tu puntuación
- 🏆 Tu mejor puntuación se guarda automáticamente

## 👤 Autor

**Jean Franco** — [@JeAn_10](https://github.com/Jeanfranco10)

---
*Desarrollado con ❤️ y JavaScript vanilla*
