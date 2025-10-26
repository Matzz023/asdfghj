# Design Guidelines: Personal Profile Page Clone

## Design Approach
**Reference-Based Approach**: Drawing inspiration from guns.lol, Linktree, and modern Discord community profile pages. This design emphasizes atmospheric visuals, interactive elements, and personal branding through a dark, immersive aesthetic.

**Core Principles**:
- Atmospheric immersion through layered visual effects
- Centered, portrait-oriented layout optimized for quick profile scanning
- Subtle interactivity that enhances without distracting
- Gaming/Discord community aesthetic with modern web polish

## Layout System

**Viewport Strategy**:
- Full-height (100vh) single-page experience
- Vertically centered content with overflow handling for longer profiles
- Fixed background layer, scrollable content layer

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, and 16
- Component padding: p-6 to p-8
- Section gaps: gap-4 to gap-6
- Avatar/badge spacing: space-y-4
- Icon spacing: gap-2 to gap-4

**Container Structure**:
```
Full viewport background (fixed, blurred banner)
├── Animated snow overlay (absolute, full coverage)
├── Main container (centered, max-w-md, z-10)
│   ├── Profile card (glassmorphism)
│   │   ├── Avatar section (mb-6)
│   │   ├── Username/status (mb-4)
│   │   ├── Discord badges (mb-6)
│   │   ├── Custom status/activity (mb-6)
│   │   └── Social links grid
│   └── Music player (fixed bottom or integrated)
```

## Typography

**Font Stack**:
- Primary: 'Inter' or 'Satoshi' via Google Fonts (modern, clean sans-serif)
- Fallback: system-ui, -apple-system

**Hierarchy**:
- Username: text-2xl to text-3xl, font-bold, tracking-tight
- Status text: text-sm, font-medium
- Custom status: text-base, font-normal
- Social links: text-sm, font-medium
- Music player: text-xs to text-sm

## Component Library

### Profile Card (Glassmorphism)
- Backdrop blur with semi-transparent background
- Border with subtle glow effect
- Rounded corners: rounded-2xl
- Padding: p-8
- Shadow: soft, elevated appearance
- Width: w-full with max-w-md constraint

### Avatar Display
- Large circular avatar (w-24 h-24 to w-32 h-32)
- Border with glow effect (border-4)
- Online status indicator: absolute positioned, bottom-right
- Status dot: w-4 h-4, rounded-full, with ring effect

### Discord Badges
- Horizontal flex layout: flex flex-wrap gap-2 justify-center
- Each badge: w-6 h-6 to w-8 h-8
- Slight hover scale: hover:scale-110 transition

### Social Media Links
- Grid layout: grid-cols-4 gap-3 to gap-4
- Icon buttons: w-12 h-12, rounded-lg
- Backdrop blur with semi-transparent backgrounds
- Hover state: scale-105, brightness increase
- Icons from Heroicons or Font Awesome (24px size)

### Activity/Presence Display
- Container: backdrop blur, rounded-xl, p-4
- Layout: flex items-center gap-3
- Activity icon: w-5 h-5
- Text: truncate for long game names
- Timestamp/details: text-xs, reduced opacity

### Music Player
- Position: fixed bottom-8 or integrated at card bottom
- Compact controls: play/pause, volume, progress bar
- Backdrop blur background: rounded-full or rounded-xl
- Width: match profile card or w-64 compact version
- Controls spacing: gap-4

### Animated Snow Effect
- Canvas or CSS-based particle system
- 50-100 snowflakes
- Varying sizes: 2px to 6px
- Falling animation: 10-20s duration, randomized
- Opacity: 0.3 to 0.8
- Layer: absolute, full viewport, pointer-events-none

## Images

**Banner Background**:
- Full viewport background image (fixed position)
- Heavy blur filter (blur-2xl or blur-3xl)
- Dark overlay (opacity-60 to opacity-80)
- Image source: Discord user banner via API

**Avatar**:
- Discord avatar fetched via CDN: `https://cdn.discordapp.com/avatars/1256516173785469012/[hash].webp`
- High resolution: size parameter 256 or 512

**Discord Badges**:
- Fetched from Discord CDN
- Individual badge icons displayed at actual size

## Animations

**Strategic Use Only**:
- Snow falling effect (primary atmospheric element)
- Avatar gentle float/pulse on load: subtle translate-y and scale
- Social icon hover: scale-105, duration-200
- Music player controls: smooth transitions
- Status indicator pulse: animate-pulse for online status

**Avoid**:
- Excessive scroll-triggered animations
- Complex page transitions
- Distracting background movements beyond snow

## Interactive Elements

**Audio Integration**:
- Background music player with user controls
- Autoplay on page load (muted initially per browser policies)
- Volume slider and play/pause controls
- Audio visualizer (optional, minimal)

**Discord Data Integration**:
- Real-time presence status fetching
- Activity/game display
- Avatar and banner updates
- Username with discriminator

**Social Links**:
- External links opening in new tabs
- Smooth hover feedback
- Icon libraries: Font Awesome or Heroicons

## Responsive Behavior

**Mobile (< 768px)**:
- Profile card: full-width with mx-4 margins
- Avatar: slightly smaller (w-20 h-20)
- Social grid: remains 4 columns but smaller icons
- Music player: sticky bottom, full-width

**Desktop (≥ 768px)**:
- Centered card with max-w-md
- Larger avatar and badges
- Enhanced glassmorphism effects

## Accessibility

- Semantic HTML throughout
- ARIA labels for icon buttons
- Keyboard navigation for music controls
- Focus states matching hover aesthetics
- Alt text for avatar and badges
- Reduced motion support (disable snow animation)

## Technical Implementation Notes

- Use Discord Widget API or custom API calls for live data
- Implement audio using HTML5 Audio API
- Snow effect via Canvas API or CSS animations
- Backdrop filters for glassmorphism (with fallbacks)
- Optimize image loading with lazy loading