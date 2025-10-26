# Personal Profile Page - justwhite_

Una página de perfil personal inspirada en guns.lol con integración de Discord en tiempo real, efectos de nieve animada, reproductor de música de fondo y un diseño oscuro con glassmorphism.

## Vista General

Este proyecto es un clon completo de una página de perfil personal con:
- Integración en tiempo real con Discord usando la API de Lanyard
- Efecto de nieve animada con 80 copos de nieve
- Reproductor de música de fondo con controles
- Diseño oscuro con efectos glassmorphism
- Enlaces a redes sociales
- Diseño responsivo

## Características Implementadas

### 1. Integración con Discord
- **ID de Usuario**: 1256516173785469012
- **Datos en tiempo real**: Avatar, nombre de usuario, estado de presencia, TODAS las actividades, badges
- **Múltiples actividades**: Muestra TODAS las actividades simultáneas (ej: Roblox + Spotify)
- **API Backend**: `/api/discord/profile` usando Lanyard API
- **Actualización automática**: Cada 30 segundos
- **Badges automáticas**: Detecta y muestra todas las badges públicas del usuario de Discord

### 2. Efectos Visuales
- **Nieve animada**: 80 copos de nieve cayendo con velocidades y tamaños variados
- **Glassmorphism**: Efectos de blur con fondos semi-transparentes
- **Animaciones**:
  - `animate-float`: Avatar flotante
  - `animate-glow`: Indicador de estado pulsante
  - `animate-snow-fall`: Nieve cayendo

### 3. Reproductor de Música
- **Reproducción automática**: SIEMPRE intenta reproducir al cargar la página (con volumen)
- **Reinicio automático**: La música siempre se reproduce al recargar, sin importar el estado anterior
- **Fallback inteligente**: Si el navegador bloquea autoplay, se activa con el primer clic/tecla
- **Controles**:
  - Play/Pausa
  - Control de volumen con slider
  - Mute/Unmute
- **Audio**: MONTAGEM AMOSTRA en loop
- **Volumen inicial**: 50%

### 4. Enlaces Sociales
- Discord: https://discord.com/users/1256516173785469012
- Instagram: https://instagram.com/justwhite_
- X (Twitter): https://x.com/justwhite_
- TikTok: https://tiktok.com/@justwhite_

### 5. Estado Personalizado
- Muestra el estado personalizado de Discord si está disponible
- Fallback: "Inside your house"

## Arquitectura

### Frontend
- **React** con TypeScript
- **Tailwind CSS** para estilos
- **TanStack Query** para fetching de datos
- **Wouter** para routing
- **Componentes de shadcn/ui**: Avatar, Button, Slider, Skeleton, Card

### Backend
- **Express.js** servidor
- **Endpoint de Discord**: Proxy para la API de Lanyard
- **Parsing de Badges**: Convierte flags públicos de Discord en badges visuales

### Componentes Principales
```
client/src/
├── components/
│   ├── SnowEffect.tsx      # Efecto de nieve animada
│   └── MusicPlayer.tsx     # Reproductor de música
├── pages/
│   └── home.tsx            # Página principal del perfil
└── App.tsx                 # Router principal
```

## Estilos y Diseño

### Paleta de Colores (Tema Oscuro)
- **Fondo**: rgba(15, 15, 20, 0.4) con blur
- **Elementos**: rgba(255, 255, 255, 0.05) con blur
- **Bordes**: rgba(255, 255, 255, 0.2)
- **Texto**: Blanco con opacidades variadas

### Glassmorphism
- **backdrop-filter**: blur(40px) para tarjeta principal
- **backdrop-filter**: blur(20px) para elementos secundarios
- Soporte cross-browser con `-webkit-backdrop-filter`

### Tipografía
- **Fuente principal**: Inter
- **Username**: text-3xl, font-bold
- **Estado**: text-sm, font-medium
- **Enlaces**: text-sm, font-medium

### Diseño Responsivo
- **Mobile (< 768px)**: Tarjeta con márgenes mx-4, avatar más pequeño
- **Desktop (≥ 768px)**: Tarjeta centrada con max-w-md, avatar más grande

## Datos de Discord

### Badges de Discord
El sistema parsea los flags públicos de Discord y muestra badges como:
- HypeSquad Bravery
- HypeSquad Brilliance  
- HypeSquad Balance
- Active Developer
- Early Supporter
- Bug Hunter
- Y más...

### Actividades
- **Tipo 0**: Playing (jugando)
- **Tipo 1**: Streaming (transmitiendo)
- **Tipo 2**: Listening (escuchando)
- **Tipo 3**: Watching (viendo)
- **Tipo 4**: Custom Status (estado personalizado)
- **Tipo 5**: Competing (compitiendo)

### Estados de Presencia
- **online**: Verde (#22c55e)
- **idle**: Amarillo (#f59e0b)
- **dnd**: Rojo (#ef4444)
- **offline**: Gris (#9ca3af)

## Testing

Todos los elementos interactivos tienen atributos `data-testid`:
- `text-username`: Nombre de usuario
- `text-custom-status`: Estado personalizado
- `status-indicator`: Indicador de estado
- `activity-container`: Container de actividad
- `link-discord`, `link-instagram`, `link-x (twitter)`, `link-tiktok`: Enlaces sociales
- `button-play-pause`: Botón de reproducción
- `button-mute`: Botón de silencio
- `slider-volume`: Control de volumen
- `text-view-count`: Contador de visitas

## Ejecución

```bash
npm run dev
```

El servidor se ejecuta en el puerto 5000 con:
- Frontend servido por Vite
- Backend API en Express
- Hot Module Replacement (HMR) habilitado

## Estado Actual

✅ **Completado**:
- Integración completa con Discord
- Todos los efectos visuales funcionando
- Reproductor de música con controles
- Diseño responsivo
- Loading states con skeletons
- Manejo de errores
- Todas las pruebas pasadas

## Notas Técnicas

### Limitaciones del Navegador
- El autoplay de música puede estar bloqueado por políticas del navegador
- Se intenta reproducir silenciado primero, luego se activa el volumen
- El usuario puede necesitar interactuar con la página para activar el audio

### API de Lanyard
- Gratis y sin autenticación requerida
- Actualización en tiempo real de presencia de Discord
- Endpoint: `https://api.lanyard.rest/v1/users/{userId}`
- Datos cacheados con status 304 cuando no hay cambios

### Optimizaciones
- Lazy loading de imágenes
- Refetch cada 30 segundos para datos de Discord
- Skeleton screens durante carga
- Optimización de animaciones con CSS

## Configuración de Replit

### Desarrollo
El proyecto está configurado para ejecutarse en Replit con:
- **Puerto**: 5000 (único puerto no bloqueado por firewall)
- **Host**: 0.0.0.0 para acceso público
- **Vite**: Configurado con `allowedHosts: true` para proxy de Replit
- **HMR**: Habilitado para desarrollo con recarga en caliente

### Deployment
- **Tipo**: Autoscale (stateless web app)
- **Build**: `npm run build` - Compila frontend y backend
- **Run**: `npm run start` - Ejecuta servidor de producción
- **Puerto**: 5000 (configurado en producción)

### Estructura del Servidor
El servidor Express sirve tanto el backend API como el frontend:
- **Desarrollo**: Vite dev server con middleware mode
- **Producción**: Archivos estáticos compilados desde dist/public
- **API**: `/api/discord/profile` - Endpoint para datos de Discord

## Cambios Recientes

### 26 de Octubre, 2025
- ✅ Implementación inicial completa
- ✅ Corrección de estado personalizado dinámico
- ✅ Enlaces sociales con URLs reales
- ✅ Autoplay de música implementado
- ✅ Efectos glassmorphism con estilos inline
- ✅ Avatar circular con sombras
- ✅ Todas las pruebas E2E pasadas
- ✅ Video de fondo animado (power-poles-purple-sky) en alta calidad
- ✅ Efectos de brillo blanco en nombre de usuario (animación pulsante)
- ✅ Efectos de brillo en todos los iconos sociales
- ✅ Efectos de brillo en badges de Discord
- ✅ Marco/card con borde brillante blanco
- ✅ Nueva música de fondo (MONTAGEM AMOSTRA) con autoplay al 50% volumen
- ✅ Música siempre se reproduce automáticamente al recargar (sin recordar estado previo)
- ✅ Fallback inteligente para autoplay si es bloqueado por el navegador
- ✅ Mostrar TODAS las actividades de Discord simultáneamente (no solo una)
- ✅ Sistema de detección automática de badges de Discord
- ✅ Todas las insignias se muestran sin límite (flex-wrap para múltiples filas)
- ✅ Badges posicionadas debajo del nombre/custom status
- ✅ Custom status con emoji mostrado debajo del nombre de usuario
- ✅ Barra de volumen vertical arriba del icono (no a la izquierda)
- ✅ Bug arreglado: la música ya no se reinicia al cambiar el volumen
- ✅ Configuración de deployment lista
- ✅ Configuración de Replit para desarrollo y producción
- ✅ Workflow configurado para servidor en puerto 5000
- ✅ Deployment configurado como autoscale
- ✅ Importación desde GitHub completada
- ✅ Dependencias npm instaladas
- ✅ .gitignore configurado
- ✅ Servidor funcionando correctamente en Replit
- ✅ Vite configurado con allowedHosts: true para proxy de Replit
- ✅ Diseño actualizado estilo Discord con dos secciones:
  - Sección superior: Avatar grande, nombre grande, estado personalizado con ícono de ubicación
  - Tarjeta Discord: Avatar pequeño, nombre con badges en línea, estado personalizado
- ✅ Estado personalizado con emoji mostrado correctamente
- ✅ Integración completa con API de Discord para estado personalizado (type 4)
- ✅ Diseño responsive y fiel a la interfaz de Discord
- ✅ Emojis custom arreglados - soporte para Unicode y emojis custom de Discord
- ✅ Imagen voladora actualizada - perritos flotantes en el fondo
- ✅ Menú de volumen mejorado - no se cierra al pasar el mouse por encima
- ✅ Marco más translúcido - mejor visibilidad (opacidad 0.4 en vez de 0.7)
- ✅ Pantalla de carga mejorada:
  - Fondo con gradiente radial difuminado
  - Texto con efectos de brillo y rotación 3D
  - Círculos expandiéndose en ondas
  - Texto "Click anywhere to enter" pulsando
- ✅ Animación por piezas al cargar:
  - Avatar aparece primero (desde abajo, 0.1s)
  - Nombre con zoom (0.2s)
  - Estado personalizado (0.3s)
  - Tarjeta Discord desde la izquierda (0.4s)
  - Actividades desde abajo (0.5s)
  - Links sociales al final (0.6s)
- ✅ Fondo de video más difuminado (blur 8px + brightness 0.5)
