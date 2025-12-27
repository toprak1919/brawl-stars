// Graphics Gallery v2 - Full Customization System
// Shader/Rendering, Post-Processing, Lighting, Animation, Environment

// ============================================
// GRAPHICS PRESETS (14 total - 8 original + 6 new)
// ============================================

const GraphicsPresets = [
    {
        id: 'classic',
        name: 'Classic',
        description: 'The original game style with balanced cel-shading and vibrant colors.',
        shader: { bands: 4, ambient: 0.35, rimStrength: 0.3, outlineThickness: 0.03, glowIntensity: 1.5 },
        colors: {
            hero: 0x3498db, enemy1: 0xff4757, enemy2: 0x9b59b6, enemy3: 0xe67e22, enemy4: 0x2ecc71,
            sky: 0x87ceeb, grass: 0x7bed9f, grassAlt: 0x6ab04c, stone: 0x95a5a6, wood: 0x8b4513,
            foliage: 0x27ae60, accent: 0xffd700, crate: 0xd35400
        },
        shapes: { character: 'round', tree: 'classic', rock: 'natural' },
        rendering: { outlineColor: 0x000000, outlineStyle: 'solid', specularIntensity: 0.0, rimColor: null },
        postProcessing: {
            bloom: { enabled: false, strength: 0, radius: 0, threshold: 1 },
            vignette: { enabled: false, intensity: 0, radius: 0.5 },
            colorGrading: { contrast: 1.0, saturation: 1.0, brightness: 1.0 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 45, lightElevation: 60, shadowSoftness: 1 },
        animation: { squashIntensity: 1.0, bounceAmount: 0.08, speed: 1.0 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'none', propDensity: 1.0 }
    },
    {
        id: 'vibrant',
        name: 'Vibrant',
        description: 'High saturation colors with sharp cel-shading for a punchy, energetic look.',
        shader: { bands: 3, ambient: 0.3, rimStrength: 0.4, outlineThickness: 0.04, glowIntensity: 2.0 },
        colors: {
            hero: 0x00d4ff, enemy1: 0xff3838, enemy2: 0xc56cf0, enemy3: 0xff9f1a, enemy4: 0x32ff7e,
            sky: 0x4facfe, grass: 0x00f260, grassAlt: 0x0cebeb, stone: 0x7f7fd5, wood: 0xff6b35,
            foliage: 0x11998e, accent: 0xffe259, crate: 0xff5e57
        },
        shapes: { character: 'round', tree: 'classic', rock: 'natural' },
        rendering: { outlineColor: 0x000000, outlineStyle: 'solid', specularIntensity: 0.3, rimColor: null },
        postProcessing: {
            bloom: { enabled: true, strength: 0.5, radius: 0.4, threshold: 0.8 },
            vignette: { enabled: false, intensity: 0, radius: 0.5 },
            colorGrading: { contrast: 1.1, saturation: 1.3, brightness: 1.0 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 45, lightElevation: 60, shadowSoftness: 1 },
        animation: { squashIntensity: 1.2, bounceAmount: 0.1, speed: 1.1 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'none', propDensity: 1.0 }
    },
    {
        id: 'pastel',
        name: 'Pastel',
        description: 'Soft, muted tones with smooth shading for a cute, gentle aesthetic.',
        shader: { bands: 6, ambient: 0.45, rimStrength: 0.2, outlineThickness: 0.025, glowIntensity: 1.0 },
        colors: {
            hero: 0xa8d8ea, enemy1: 0xffb3ba, enemy2: 0xd4a5ff, enemy3: 0xffd9b3, enemy4: 0xbaffc9,
            sky: 0xffefd5, grass: 0xc1e1c1, grassAlt: 0xd4edda, stone: 0xd3d3d3, wood: 0xdeb887,
            foliage: 0x98d8aa, accent: 0xffd1dc, crate: 0xf0b27a
        },
        shapes: { character: 'chibi', tree: 'round', rock: 'smooth' },
        rendering: { outlineColor: 0x888888, outlineStyle: 'solid', specularIntensity: 0.1, rimColor: 0xffffff },
        postProcessing: {
            bloom: { enabled: true, strength: 0.3, radius: 0.5, threshold: 0.7 },
            vignette: { enabled: true, intensity: 0.2, radius: 0.6 },
            colorGrading: { contrast: 0.9, saturation: 0.8, brightness: 1.1 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 60, lightElevation: 70, shadowSoftness: 3 },
        animation: { squashIntensity: 1.5, bounceAmount: 0.12, speed: 0.9 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'sparkles', propDensity: 1.0 }
    },
    {
        id: 'neon',
        name: 'Neon',
        description: 'Cyberpunk-inspired with intense glow effects and electric colors.',
        shader: { bands: 3, ambient: 0.25, rimStrength: 0.5, outlineThickness: 0.035, glowIntensity: 3.0 },
        colors: {
            hero: 0x00ffff, enemy1: 0xff073a, enemy2: 0xbc13fe, enemy3: 0xff6600, enemy4: 0x39ff14,
            sky: 0x0f0f23, grass: 0x39ff14, grassAlt: 0x00ff41, stone: 0x9d00ff, wood: 0xff00ff,
            foliage: 0x00ff9f, accent: 0xff073a, crate: 0xff6600
        },
        shapes: { character: 'tall', tree: 'pine', rock: 'angular' },
        rendering: { outlineColor: 0x000000, outlineStyle: 'solid', specularIntensity: 0.8, rimColor: 0x00ffff },
        postProcessing: {
            bloom: { enabled: true, strength: 1.5, radius: 0.6, threshold: 0.3 },
            vignette: { enabled: true, intensity: 0.4, radius: 0.4 },
            colorGrading: { contrast: 1.2, saturation: 1.2, brightness: 0.95 },
            chromaticAberration: 0.003, pixelation: 1
        },
        lighting: { timeOfDay: 'night', lightAngle: 45, lightElevation: 40, shadowSoftness: 2 },
        animation: { squashIntensity: 0.8, bounceAmount: 0.06, speed: 1.2 },
        environment: { groundPattern: 'solid', weather: 'none', ambientParticles: 'none', propDensity: 0.8 }
    },
    {
        id: 'retro',
        name: 'Retro',
        description: 'Old-school flat shading with a limited, nostalgic color palette.',
        shader: { bands: 2, ambient: 0.4, rimStrength: 0.15, outlineThickness: 0.05, glowIntensity: 0.8 },
        colors: {
            hero: 0x5b6ee1, enemy1: 0xac3232, enemy2: 0x76428a, enemy3: 0xdf7126, enemy4: 0x6abe30,
            sky: 0xcbdbfc, grass: 0x99e550, grassAlt: 0x6abe30, stone: 0x9badb7, wood: 0xac7c00,
            foliage: 0x4b692f, accent: 0xfbf236, crate: 0x8f563b
        },
        shapes: { character: 'boxy', tree: 'blocky', rock: 'blocky' },
        rendering: { outlineColor: 0x222222, outlineStyle: 'solid', specularIntensity: 0.0, rimColor: null },
        postProcessing: {
            bloom: { enabled: false, strength: 0, radius: 0, threshold: 1 },
            vignette: { enabled: false, intensity: 0, radius: 0.5 },
            colorGrading: { contrast: 1.1, saturation: 0.9, brightness: 1.0 },
            chromaticAberration: 0, pixelation: 3
        },
        lighting: { timeOfDay: 'noon', lightAngle: 45, lightElevation: 60, shadowSoftness: 0 },
        animation: { squashIntensity: 0.5, bounceAmount: 0.05, speed: 1.0 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'none', propDensity: 1.0 }
    },
    {
        id: 'sunset',
        name: 'Sunset',
        description: 'Warm, golden atmosphere with orange and red tones.',
        shader: { bands: 4, ambient: 0.38, rimStrength: 0.35, outlineThickness: 0.03, glowIntensity: 1.8 },
        colors: {
            hero: 0xe74c3c, enemy1: 0xc0392b, enemy2: 0x9b59b6, enemy3: 0xf39c12, enemy4: 0x1abc9c,
            sky: 0xffa751, grass: 0xdaa520, grassAlt: 0xcd853f, stone: 0x8b7355, wood: 0xa0522d,
            foliage: 0xd2691e, accent: 0xffd700, crate: 0xb8860b
        },
        shapes: { character: 'round', tree: 'classic', rock: 'natural' },
        rendering: { outlineColor: 0x4a2810, outlineStyle: 'solid', specularIntensity: 0.2, rimColor: 0xffa500 },
        postProcessing: {
            bloom: { enabled: true, strength: 0.4, radius: 0.5, threshold: 0.6 },
            vignette: { enabled: true, intensity: 0.3, radius: 0.5 },
            colorGrading: { contrast: 1.05, saturation: 1.1, brightness: 1.0 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'sunset', lightAngle: 75, lightElevation: 25, shadowSoftness: 2 },
        animation: { squashIntensity: 1.0, bounceAmount: 0.08, speed: 0.95 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'pollen', propDensity: 1.0 }
    },
    {
        id: 'forest',
        name: 'Forest',
        description: 'Nature-inspired earth tones with rich greens and browns.',
        shader: { bands: 5, ambient: 0.32, rimStrength: 0.25, outlineThickness: 0.03, glowIntensity: 1.2 },
        colors: {
            hero: 0x2e8b57, enemy1: 0x8b0000, enemy2: 0x4b0082, enemy3: 0xd2691e, enemy4: 0x556b2f,
            sky: 0x87ceeb, grass: 0x228b22, grassAlt: 0x32cd32, stone: 0x696969, wood: 0x654321,
            foliage: 0x006400, accent: 0x90ee90, crate: 0x8b4513
        },
        shapes: { character: 'round', tree: 'pine', rock: 'natural' },
        rendering: { outlineColor: 0x1a3310, outlineStyle: 'solid', specularIntensity: 0.1, rimColor: null },
        postProcessing: {
            bloom: { enabled: false, strength: 0, radius: 0, threshold: 1 },
            vignette: { enabled: true, intensity: 0.25, radius: 0.55 },
            colorGrading: { contrast: 1.0, saturation: 1.05, brightness: 0.98 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 30, lightElevation: 50, shadowSoftness: 2 },
        animation: { squashIntensity: 1.0, bounceAmount: 0.08, speed: 1.0 },
        environment: { groundPattern: 'grass', weather: 'none', ambientParticles: 'pollen', propDensity: 1.5 }
    },
    {
        id: 'ice',
        name: 'Ice',
        description: 'Winter wonderland with cool blues, whites, and high rim lighting.',
        shader: { bands: 4, ambient: 0.42, rimStrength: 0.45, outlineThickness: 0.028, glowIntensity: 2.2 },
        colors: {
            hero: 0x5dade2, enemy1: 0x3498db, enemy2: 0x8e44ad, enemy3: 0x1abc9c, enemy4: 0x2980b9,
            sky: 0xe8f4f8, grass: 0xb0e0e6, grassAlt: 0xadd8e6, stone: 0x778899, wood: 0x4682b4,
            foliage: 0x00ced1, accent: 0xe0ffff, crate: 0x5f9ea0
        },
        shapes: { character: 'tall', tree: 'pine', rock: 'angular' },
        rendering: { outlineColor: 0x2c3e50, outlineStyle: 'solid', specularIntensity: 0.6, rimColor: 0xadd8e6 },
        postProcessing: {
            bloom: { enabled: true, strength: 0.3, radius: 0.4, threshold: 0.7 },
            vignette: { enabled: false, intensity: 0, radius: 0.5 },
            colorGrading: { contrast: 1.0, saturation: 0.9, brightness: 1.1 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 45, lightElevation: 55, shadowSoftness: 1 },
        animation: { squashIntensity: 0.9, bounceAmount: 0.07, speed: 0.9 },
        environment: { groundPattern: 'checkered', weather: 'snow', ambientParticles: 'sparkles', propDensity: 0.8 }
    },
    // NEW PRESETS
    {
        id: 'dreamy',
        name: 'Dreamy',
        description: 'Soft bloom, pastel colors, and magical sparkles for a dreamlike feel.',
        shader: { bands: 8, ambient: 0.5, rimStrength: 0.35, outlineThickness: 0.02, glowIntensity: 2.0 },
        colors: {
            hero: 0xdda0dd, enemy1: 0xffb6c1, enemy2: 0xb19cd9, enemy3: 0xffdab9, enemy4: 0x98fb98,
            sky: 0xffe4e1, grass: 0xe6e6fa, grassAlt: 0xf0fff0, stone: 0xdcdcdc, wood: 0xd2b48c,
            foliage: 0xdda0dd, accent: 0xfffacd, crate: 0xf4a460
        },
        shapes: { character: 'chibi', tree: 'round', rock: 'smooth' },
        rendering: { outlineColor: 0xccaacc, outlineStyle: 'none', specularIntensity: 0.2, rimColor: 0xffffff },
        postProcessing: {
            bloom: { enabled: true, strength: 1.0, radius: 0.8, threshold: 0.4 },
            vignette: { enabled: true, intensity: 0.2, radius: 0.7 },
            colorGrading: { contrast: 0.85, saturation: 0.85, brightness: 1.15 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'dawn', lightAngle: 60, lightElevation: 45, shadowSoftness: 4 },
        animation: { squashIntensity: 1.3, bounceAmount: 0.15, speed: 0.8 },
        environment: { groundPattern: 'solid', weather: 'none', ambientParticles: 'sparkles', propDensity: 0.7 }
    },
    {
        id: 'cyberpunk',
        name: 'Cyberpunk',
        description: 'Dark neon city vibes with rain and chromatic aberration.',
        shader: { bands: 3, ambient: 0.2, rimStrength: 0.6, outlineThickness: 0.04, glowIntensity: 3.5 },
        colors: {
            hero: 0xff00ff, enemy1: 0x00ffff, enemy2: 0xff0066, enemy3: 0xffff00, enemy4: 0x00ff00,
            sky: 0x0a0a15, grass: 0x1a1a2e, grassAlt: 0x16213e, stone: 0x2d2d44, wood: 0x4a0080,
            foliage: 0x00ff88, accent: 0xff00ff, crate: 0x660066
        },
        shapes: { character: 'tall', tree: 'blocky', rock: 'angular' },
        rendering: { outlineColor: 0x000000, outlineStyle: 'double', specularIntensity: 0.9, rimColor: 0xff00ff },
        postProcessing: {
            bloom: { enabled: true, strength: 2.0, radius: 0.7, threshold: 0.2 },
            vignette: { enabled: true, intensity: 0.5, radius: 0.3 },
            colorGrading: { contrast: 1.3, saturation: 1.1, brightness: 0.9 },
            chromaticAberration: 0.005, pixelation: 1
        },
        lighting: { timeOfDay: 'night', lightAngle: 90, lightElevation: 30, shadowSoftness: 1 },
        animation: { squashIntensity: 0.7, bounceAmount: 0.05, speed: 1.3 },
        environment: { groundPattern: 'solid', weather: 'rain', ambientParticles: 'none', propDensity: 0.6 }
    },
    {
        id: 'autumn',
        name: 'Autumn',
        description: 'Warm sunset lighting with falling leaves and cozy colors.',
        shader: { bands: 5, ambient: 0.35, rimStrength: 0.3, outlineThickness: 0.03, glowIntensity: 1.5 },
        colors: {
            hero: 0xcc5500, enemy1: 0x8b0000, enemy2: 0x800080, enemy3: 0xffa500, enemy4: 0x556b2f,
            sky: 0xff7f50, grass: 0xdaa520, grassAlt: 0xb8860b, stone: 0x8b7355, wood: 0x8b4513,
            foliage: 0xff6347, accent: 0xffd700, crate: 0xa0522d
        },
        shapes: { character: 'round', tree: 'classic', rock: 'natural' },
        rendering: { outlineColor: 0x3d2314, outlineStyle: 'solid', specularIntensity: 0.15, rimColor: 0xffa07a },
        postProcessing: {
            bloom: { enabled: true, strength: 0.35, radius: 0.5, threshold: 0.65 },
            vignette: { enabled: true, intensity: 0.35, radius: 0.45 },
            colorGrading: { contrast: 1.05, saturation: 1.15, brightness: 0.98 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'sunset', lightAngle: 80, lightElevation: 20, shadowSoftness: 2 },
        animation: { squashIntensity: 1.0, bounceAmount: 0.08, speed: 0.9 },
        environment: { groundPattern: 'grass', weather: 'leaves', ambientParticles: 'pollen', propDensity: 1.2 }
    },
    {
        id: 'winter-night',
        name: 'Winter Night',
        description: 'Magical winter night with snow, fireflies, and cool moonlight.',
        shader: { bands: 4, ambient: 0.3, rimStrength: 0.5, outlineThickness: 0.03, glowIntensity: 2.5 },
        colors: {
            hero: 0x4169e1, enemy1: 0x8b008b, enemy2: 0x483d8b, enemy3: 0x20b2aa, enemy4: 0x4682b4,
            sky: 0x191970, grass: 0x2f4f4f, grassAlt: 0x1c3b3b, stone: 0x4a5568, wood: 0x2c3e50,
            foliage: 0x008b8b, accent: 0xadd8e6, crate: 0x34495e
        },
        shapes: { character: 'round', tree: 'pine', rock: 'angular' },
        rendering: { outlineColor: 0x0a0a20, outlineStyle: 'solid', specularIntensity: 0.7, rimColor: 0x87ceeb },
        postProcessing: {
            bloom: { enabled: true, strength: 0.6, radius: 0.5, threshold: 0.5 },
            vignette: { enabled: true, intensity: 0.4, radius: 0.4 },
            colorGrading: { contrast: 1.1, saturation: 0.85, brightness: 0.85 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'night', lightAngle: 45, lightElevation: 40, shadowSoftness: 3 },
        animation: { squashIntensity: 0.9, bounceAmount: 0.06, speed: 0.85 },
        environment: { groundPattern: 'solid', weather: 'snow', ambientParticles: 'fireflies', propDensity: 0.8 }
    },
    {
        id: 'painterly',
        name: 'Painterly',
        description: 'Artistic style with sketchy outlines and textured grass.',
        shader: { bands: 6, ambient: 0.38, rimStrength: 0.25, outlineThickness: 0.04, glowIntensity: 1.2 },
        colors: {
            hero: 0x4a90d9, enemy1: 0xd94a4a, enemy2: 0x9b4ad9, enemy3: 0xd9a34a, enemy4: 0x4ad97a,
            sky: 0xa8d4e6, grass: 0x7cb342, grassAlt: 0x558b2f, stone: 0x90a4ae, wood: 0x795548,
            foliage: 0x2e7d32, accent: 0xffca28, crate: 0xa1887f
        },
        shapes: { character: 'round', tree: 'classic', rock: 'natural' },
        rendering: { outlineColor: 0x37474f, outlineStyle: 'sketchy', specularIntensity: 0.1, rimColor: null },
        postProcessing: {
            bloom: { enabled: false, strength: 0, radius: 0, threshold: 1 },
            vignette: { enabled: true, intensity: 0.15, radius: 0.6 },
            colorGrading: { contrast: 0.95, saturation: 1.1, brightness: 1.02 },
            chromaticAberration: 0, pixelation: 1
        },
        lighting: { timeOfDay: 'noon', lightAngle: 50, lightElevation: 55, shadowSoftness: 2 },
        animation: { squashIntensity: 1.1, bounceAmount: 0.09, speed: 1.0 },
        environment: { groundPattern: 'grass', weather: 'none', ambientParticles: 'pollen', propDensity: 1.3 }
    },
    {
        id: 'retro-plus',
        name: 'Retro Plus',
        description: 'Enhanced retro style with pixelation and classic game feel.',
        shader: { bands: 2, ambient: 0.45, rimStrength: 0.1, outlineThickness: 0.06, glowIntensity: 0.5 },
        colors: {
            hero: 0x0066ff, enemy1: 0xff0000, enemy2: 0x9900ff, enemy3: 0xff9900, enemy4: 0x00ff00,
            sky: 0x87ceeb, grass: 0x00aa00, grassAlt: 0x008800, stone: 0x888888, wood: 0x884400,
            foliage: 0x006600, accent: 0xffff00, crate: 0x663300
        },
        shapes: { character: 'boxy', tree: 'blocky', rock: 'blocky' },
        rendering: { outlineColor: 0x000000, outlineStyle: 'solid', specularIntensity: 0.0, rimColor: null },
        postProcessing: {
            bloom: { enabled: false, strength: 0, radius: 0, threshold: 1 },
            vignette: { enabled: true, intensity: 0.2, radius: 0.5 },
            colorGrading: { contrast: 1.2, saturation: 1.0, brightness: 1.0 },
            chromaticAberration: 0, pixelation: 4
        },
        lighting: { timeOfDay: 'noon', lightAngle: 45, lightElevation: 60, shadowSoftness: 0 },
        animation: { squashIntensity: 0.3, bounceAmount: 0.04, speed: 1.0 },
        environment: { groundPattern: 'checkered', weather: 'none', ambientParticles: 'none', propDensity: 1.0 }
    }
];

// ============================================
// TIME OF DAY SETTINGS
// ============================================

const TimeOfDaySettings = {
    dawn: { lightColor: 0xffd4a6, lightIntensity: 0.6, skyColor: 0xffb366, ambientIntensity: 0.4 },
    noon: { lightColor: 0xffffff, lightIntensity: 1.0, skyColor: 0x87ceeb, ambientIntensity: 0.5 },
    sunset: { lightColor: 0xff7744, lightIntensity: 0.7, skyColor: 0xff6633, ambientIntensity: 0.35 },
    night: { lightColor: 0x4466aa, lightIntensity: 0.3, skyColor: 0x1a1a3e, ambientIntensity: 0.25 }
};

// ============================================
// POST-PROCESSING SHADERS
// ============================================

const VignetteShader = {
    uniforms: {
        tDiffuse: { value: null },
        uIntensity: { value: 0.3 },
        uRadius: { value: 0.5 }
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uIntensity;
        uniform float uRadius;
        varying vec2 vUv;
        void main() {
            vec4 color = texture2D(tDiffuse, vUv);
            float dist = distance(vUv, vec2(0.5));
            float vignette = smoothstep(uRadius, uRadius + 0.3, dist);
            color.rgb *= 1.0 - vignette * uIntensity;
            gl_FragColor = color;
        }
    `
};

const ColorGradingShader = {
    uniforms: {
        tDiffuse: { value: null },
        uContrast: { value: 1.0 },
        uSaturation: { value: 1.0 },
        uBrightness: { value: 1.0 }
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uContrast;
        uniform float uSaturation;
        uniform float uBrightness;
        varying vec2 vUv;
        void main() {
            vec4 color = texture2D(tDiffuse, vUv);
            // Contrast
            color.rgb = (color.rgb - 0.5) * uContrast + 0.5;
            // Saturation
            float gray = dot(color.rgb, vec3(0.299, 0.587, 0.114));
            color.rgb = mix(vec3(gray), color.rgb, uSaturation);
            // Brightness
            color.rgb *= uBrightness;
            gl_FragColor = color;
        }
    `
};

const ChromaticAberrationShader = {
    uniforms: {
        tDiffuse: { value: null },
        uAmount: { value: 0.0 }
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uAmount;
        varying vec2 vUv;
        void main() {
            vec2 dir = vUv - vec2(0.5);
            float r = texture2D(tDiffuse, vUv + dir * uAmount).r;
            float g = texture2D(tDiffuse, vUv).g;
            float b = texture2D(tDiffuse, vUv - dir * uAmount).b;
            gl_FragColor = vec4(r, g, b, 1.0);
        }
    `
};

const PixelationShader = {
    uniforms: {
        tDiffuse: { value: null },
        uPixelSize: { value: 1.0 },
        uResolution: { value: new THREE.Vector2(1, 1) }
    },
    vertexShader: `
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,
    fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform float uPixelSize;
        uniform vec2 uResolution;
        varying vec2 vUv;
        void main() {
            if (uPixelSize <= 1.0) {
                gl_FragColor = texture2D(tDiffuse, vUv);
                return;
            }
            vec2 pixelatedUV = floor(vUv * uResolution / uPixelSize) * uPixelSize / uResolution;
            gl_FragColor = texture2D(tDiffuse, pixelatedUV);
        }
    `
};

// ============================================
// GALLERY CLASS
// ============================================

class GraphicsGallery {
    constructor() {
        this.currentPresetIndex = 0;
        this.autoRotate = true;
        this.showEffects = true;
        this.worldSize = 25;
        this.currentSettings = null;

        // Scene objects
        this.characters = [];
        this.trees = [];
        this.rocks = [];
        this.bushes = [];
        this.crates = [];
        this.collectibles = [];
        this.walls = [];
        this.effects = { projectiles: [], particles: [] };

        // Particle systems
        this.weatherSystem = null;
        this.ambientSystem = null;

        this.init();
    }

    init() {
        this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.setupPostProcessing();
        this.setupLighting();
        this.buildWorld();
        this.setupUI();
        this.applyPreset(0);

        setTimeout(() => {
            document.getElementById('loading').classList.add('hidden');
        }, 1000);

        this.animate();
    }

    setupScene() {
        this.scene = new THREE.Scene();
        this.clock = new THREE.Clock();
        this.time = 0;
    }

    setupCamera() {
        const container = document.getElementById('preview-canvas');
        const aspect = container.clientWidth / container.clientHeight;
        const frustumSize = 18;

        this.camera = new THREE.OrthographicCamera(
            frustumSize * aspect / -2, frustumSize * aspect / 2,
            frustumSize / 2, frustumSize / -2, 0.1, 100
        );

        this.camera.position.set(20, 25, 20);
        this.camera.lookAt(0, 0, 0);
        this.cameraAngle = Math.PI / 4;
    }

    setupRenderer() {
        const container = document.getElementById('preview-canvas');

        this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
        this.renderer.setSize(container.clientWidth, container.clientHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        container.appendChild(this.renderer.domElement);
        window.addEventListener('resize', () => this.onResize());
    }

    setupPostProcessing() {
        const container = document.getElementById('preview-canvas');
        const size = new THREE.Vector2(container.clientWidth, container.clientHeight);

        // Create render target
        this.renderTarget = new THREE.WebGLRenderTarget(size.x, size.y, {
            minFilter: THREE.LinearFilter,
            magFilter: THREE.LinearFilter,
            format: THREE.RGBAFormat
        });

        // Bloom pass (simplified - using custom glow)
        this.bloomEnabled = false;
        this.bloomStrength = 1.0;

        // Post-processing materials
        this.vignetteMaterial = new THREE.ShaderMaterial({
            uniforms: THREE.UniformsUtils.clone(VignetteShader.uniforms),
            vertexShader: VignetteShader.vertexShader,
            fragmentShader: VignetteShader.fragmentShader
        });

        this.colorGradingMaterial = new THREE.ShaderMaterial({
            uniforms: THREE.UniformsUtils.clone(ColorGradingShader.uniforms),
            vertexShader: ColorGradingShader.vertexShader,
            fragmentShader: ColorGradingShader.fragmentShader
        });

        this.chromaticMaterial = new THREE.ShaderMaterial({
            uniforms: THREE.UniformsUtils.clone(ChromaticAberrationShader.uniforms),
            vertexShader: ChromaticAberrationShader.vertexShader,
            fragmentShader: ChromaticAberrationShader.fragmentShader
        });

        this.pixelationMaterial = new THREE.ShaderMaterial({
            uniforms: THREE.UniformsUtils.clone(PixelationShader.uniforms),
            vertexShader: PixelationShader.vertexShader,
            fragmentShader: PixelationShader.fragmentShader
        });
        this.pixelationMaterial.uniforms.uResolution.value.set(size.x, size.y);

        // Fullscreen quad for post-processing
        this.postScene = new THREE.Scene();
        this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        this.postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.vignetteMaterial);
        this.postScene.add(this.postQuad);

        // Additional render targets for multi-pass
        this.rt1 = new THREE.WebGLRenderTarget(size.x, size.y);
        this.rt2 = new THREE.WebGLRenderTarget(size.x, size.y);
    }

    setupLighting() {
        this.ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(this.ambientLight);

        this.sunLight = new THREE.DirectionalLight(0xfff5e6, 0.8);
        this.sunLight.position.set(10, 20, 10);
        this.sunLight.castShadow = true;
        this.sunLight.shadow.mapSize.width = 2048;
        this.sunLight.shadow.mapSize.height = 2048;
        this.sunLight.shadow.camera.near = 0.5;
        this.sunLight.shadow.camera.far = 60;
        this.sunLight.shadow.camera.left = -25;
        this.sunLight.shadow.camera.right = 25;
        this.sunLight.shadow.camera.top = 25;
        this.sunLight.shadow.camera.bottom = -25;
        this.sunLight.shadow.radius = 1;
        this.scene.add(this.sunLight);

        this.fillLight = new THREE.DirectionalLight(0x9ec5ff, 0.3);
        this.fillLight.position.set(-10, 10, -10);
        this.scene.add(this.fillLight);
    }

    updateLighting(preset) {
        const tod = TimeOfDaySettings[preset.lighting.timeOfDay];

        // Update sun light
        this.sunLight.color.setHex(tod.lightColor);
        this.sunLight.intensity = tod.lightIntensity;

        // Update ambient
        this.ambientLight.intensity = tod.ambientIntensity;

        // Update shadow softness
        this.sunLight.shadow.radius = preset.lighting.shadowSoftness;

        // Update light direction
        const angle = (preset.lighting.lightAngle * Math.PI) / 180;
        const elevation = (preset.lighting.lightElevation * Math.PI) / 180;
        const dist = 20;

        this.sunLight.position.set(
            Math.cos(angle) * Math.cos(elevation) * dist,
            Math.sin(elevation) * dist,
            Math.sin(angle) * Math.cos(elevation) * dist
        );
    }

    // ============================================
    // WORLD BUILDING
    // ============================================

    buildWorld() {
        this.createGround();
        this.createWalls();
        this.createCharacters();
        this.createTrees();
        this.createRocks();
        this.createBushes();
        this.createCrates();
        this.createCollectibles();
        this.createEffects();
    }

    createGround() {
        this.groundGroup = new THREE.Group();
        this.groundGroup.name = 'ground';
        this.scene.add(this.groundGroup);
    }

    rebuildGround(colors, pattern) {
        while (this.groundGroup.children.length > 0) {
            this.groundGroup.remove(this.groundGroup.children[0]);
        }

        const size = this.worldSize;

        switch (pattern) {
            case 'solid':
                this.buildSolidGround(size, colors);
                break;
            case 'grass':
                this.buildGrassGround(size, colors);
                break;
            case 'hex':
                this.buildHexGround(size, colors);
                break;
            case 'checkered':
            default:
                this.buildCheckeredGround(size, colors);
        }
    }

    buildCheckeredGround(size, colors) {
        const baseGeom = new THREE.PlaneGeometry(size, size);
        this.grassMaterial = new THREE.MeshLambertMaterial({ color: colors.grass });
        const base = new THREE.Mesh(baseGeom, this.grassMaterial);
        base.rotation.x = -Math.PI / 2;
        base.receiveShadow = true;
        this.groundGroup.add(base);

        const tileSize = 2;
        const tilesPerSide = Math.floor(size / tileSize);
        this.grassAltMaterial = new THREE.MeshLambertMaterial({ color: colors.grassAlt });

        for (let x = 0; x < tilesPerSide; x++) {
            for (let z = 0; z < tilesPerSide; z++) {
                if ((x + z) % 2 === 0) {
                    const tile = new THREE.Mesh(
                        new THREE.PlaneGeometry(tileSize - 0.1, tileSize - 0.1),
                        this.grassAltMaterial
                    );
                    tile.rotation.x = -Math.PI / 2;
                    tile.position.set(
                        x * tileSize - size / 2 + tileSize / 2,
                        0.01,
                        z * tileSize - size / 2 + tileSize / 2
                    );
                    tile.receiveShadow = true;
                    this.groundGroup.add(tile);
                }
            }
        }
    }

    buildSolidGround(size, colors) {
        const baseGeom = new THREE.PlaneGeometry(size, size);
        const material = new THREE.MeshLambertMaterial({ color: colors.grass });
        const base = new THREE.Mesh(baseGeom, material);
        base.rotation.x = -Math.PI / 2;
        base.receiveShadow = true;
        this.groundGroup.add(base);
    }

    buildGrassGround(size, colors) {
        // Procedural grass with noise
        const grassMaterial = new THREE.ShaderMaterial({
            uniforms: {
                uColor1: { value: new THREE.Color(colors.grass) },
                uColor2: { value: new THREE.Color(colors.grassAlt) },
                uTime: { value: 0 }
            },
            vertexShader: `
                varying vec2 vUv;
                varying vec3 vPos;
                void main() {
                    vUv = uv;
                    vPos = position;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uColor1;
                uniform vec3 uColor2;
                uniform float uTime;
                varying vec2 vUv;
                varying vec3 vPos;

                float hash(vec2 p) {
                    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
                }

                float noise(vec2 p) {
                    vec2 i = floor(p);
                    vec2 f = fract(p);
                    f = f * f * (3.0 - 2.0 * f);
                    return mix(
                        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
                        f.y
                    );
                }

                void main() {
                    float n = noise(vPos.xz * 2.0);
                    n += noise(vPos.xz * 4.0) * 0.5;
                    n += noise(vPos.xz * 8.0) * 0.25;
                    n = n / 1.75;
                    vec3 color = mix(uColor1, uColor2, n);
                    gl_FragColor = vec4(color, 1.0);
                }
            `
        });

        this.grassShaderMaterial = grassMaterial;
        const baseGeom = new THREE.PlaneGeometry(size, size, 32, 32);
        const base = new THREE.Mesh(baseGeom, grassMaterial);
        base.rotation.x = -Math.PI / 2;
        base.receiveShadow = true;
        this.groundGroup.add(base);
    }

    buildHexGround(size, colors) {
        const hexRadius = 1.2;
        const hexHeight = hexRadius * Math.sqrt(3);
        const cols = Math.ceil(size / (hexRadius * 1.5)) + 2;
        const rows = Math.ceil(size / hexHeight) + 2;

        const hexGeom = new THREE.CylinderGeometry(hexRadius * 0.95, hexRadius * 0.95, 0.1, 6);
        const mat1 = new THREE.MeshLambertMaterial({ color: colors.grass });
        const mat2 = new THREE.MeshLambertMaterial({ color: colors.grassAlt });

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = col * hexRadius * 1.5 - size / 2;
                const z = row * hexHeight + (col % 2) * hexHeight / 2 - size / 2;

                if (Math.abs(x) < size / 2 && Math.abs(z) < size / 2) {
                    const hex = new THREE.Mesh(hexGeom, (row + col) % 2 === 0 ? mat1 : mat2);
                    hex.position.set(x, 0.05, z);
                    hex.receiveShadow = true;
                    this.groundGroup.add(hex);
                }
            }
        }
    }

    createWalls() {
        const size = this.worldSize;
        const wallHeight = 2;
        const wallThickness = 0.8;

        this.stoneMaterial = this.createToonMaterial(0x95a5a6);

        const createWall = (width, posX, posZ, rotY) => {
            const group = new THREE.Group();

            const wallGeom = new THREE.BoxGeometry(width, wallHeight, wallThickness);
            const wall = new THREE.Mesh(wallGeom, this.stoneMaterial);
            wall.castShadow = true;
            wall.receiveShadow = true;
            group.add(wall);

            const outline = new THREE.Mesh(wallGeom, this.createOutlineMaterial(0.04));
            outline.name = 'outline';
            group.add(outline);

            const bCount = Math.floor(width / 1.8);
            for (let i = 0; i < bCount; i++) {
                const bGeom = new THREE.BoxGeometry(0.6, 0.5, wallThickness + 0.1);
                const battlement = new THREE.Mesh(bGeom, this.stoneMaterial);
                battlement.position.set((i - bCount / 2 + 0.5) * (width / bCount), wallHeight / 2 + 0.25, 0);
                battlement.castShadow = true;
                group.add(battlement);
            }

            group.position.set(posX, wallHeight / 2, posZ);
            group.rotation.y = rotY;
            return group;
        };

        const walls = [
            createWall(size, 0, -size / 2, 0),
            createWall(size, 0, size / 2, 0),
            createWall(size, -size / 2, 0, Math.PI / 2),
            createWall(size, size / 2, 0, Math.PI / 2)
        ];

        walls.forEach(wall => {
            this.scene.add(wall);
            this.walls.push(wall);
        });
    }

    // ============================================
    // CHARACTER SHAPE GENERATORS
    // ============================================

    createCharacters() {
        const positions = [
            { x: 0, z: 0, color: 'hero', isPlayer: true },
            { x: -6, z: -5, color: 'enemy1' },
            { x: 6, z: -4, color: 'enemy2' },
            { x: -5, z: 5, color: 'enemy3' },
            { x: 7, z: 6, color: 'enemy4' }
        ];

        positions.forEach((pos) => {
            const charData = {
                group: new THREE.Group(),
                position: pos,
                bobOffset: Math.random() * Math.PI * 2,
                walkOffset: Math.random() * Math.PI * 2,
                isPlayer: pos.isPlayer
            };
            charData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(charData.group);
            this.characters.push(charData);
        });
    }

    rebuildCharacter(charData, style, colors, rendering) {
        while (charData.group.children.length > 0) {
            charData.group.remove(charData.group.children[0]);
        }

        const colorKey = charData.position.color;
        const color = colors[colorKey];

        switch (style) {
            case 'boxy': this.buildBoxyCharacter(charData.group, color, rendering); break;
            case 'tall': this.buildTallCharacter(charData.group, color, rendering); break;
            case 'chibi': this.buildChibiCharacter(charData.group, color, rendering); break;
            case 'round':
            default: this.buildRoundCharacter(charData.group, color, rendering);
        }
    }

    buildRoundCharacter(group, color, rendering) {
        const bodyGeom = new THREE.SphereGeometry(0.5, 16, 12);
        bodyGeom.scale(1, 1.2, 0.8);
        const body = new THREE.Mesh(bodyGeom, this.createToonMaterial(color));
        body.position.y = 0.8;
        body.castShadow = true;
        body.name = 'body';
        group.add(body);

        if (rendering.outlineStyle !== 'none') {
            const bodyOutline = new THREE.Mesh(bodyGeom, this.createOutlineMaterial(0.04, rendering));
            bodyOutline.position.copy(body.position);
            bodyOutline.name = 'bodyOutline';
            group.add(bodyOutline);
        }

        const headGeom = new THREE.SphereGeometry(0.4, 16, 12);
        const head = new THREE.Mesh(headGeom, this.createToonMaterial(0xffccaa));
        head.position.y = 1.65;
        head.castShadow = true;
        head.name = 'head';
        group.add(head);

        if (rendering.outlineStyle !== 'none') {
            const headOutline = new THREE.Mesh(headGeom, this.createOutlineMaterial(0.035, rendering));
            headOutline.position.copy(head.position);
            headOutline.name = 'headOutline';
            group.add(headOutline);
        }

        this.addEyes(group, 1.7, 0.35, 0.12);

        const armGeom = new THREE.CapsuleGeometry(0.1, 0.25, 8, 8);
        const armMat = this.createToonMaterial(color);

        const leftArm = new THREE.Mesh(armGeom, armMat);
        leftArm.position.set(-0.5, 0.85, 0);
        leftArm.rotation.z = 0.5;
        leftArm.name = 'leftArm';
        group.add(leftArm);

        const rightArm = new THREE.Mesh(armGeom, armMat);
        rightArm.position.set(0.5, 0.85, 0);
        rightArm.rotation.z = -0.5;
        rightArm.name = 'rightArm';
        group.add(rightArm);

        const legGeom = new THREE.CapsuleGeometry(0.08, 0.2, 8, 8);
        const leftLeg = new THREE.Mesh(legGeom, armMat);
        leftLeg.position.set(-0.18, 0.18, 0);
        leftLeg.name = 'leftLeg';
        group.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeom, armMat);
        rightLeg.position.set(0.18, 0.18, 0);
        rightLeg.name = 'rightLeg';
        group.add(rightLeg);

        this.addShadow(group, 0.5);
    }

    buildBoxyCharacter(group, color, rendering) {
        const bodyGeom = new THREE.BoxGeometry(0.8, 1, 0.6);
        const body = new THREE.Mesh(bodyGeom, this.createToonMaterial(color));
        body.position.y = 0.7;
        body.castShadow = true;
        body.name = 'body';
        group.add(body);

        if (rendering.outlineStyle !== 'none') {
            const bodyOutline = new THREE.Mesh(bodyGeom, this.createOutlineMaterial(0.04, rendering));
            bodyOutline.position.copy(body.position);
            bodyOutline.name = 'bodyOutline';
            group.add(bodyOutline);
        }

        const headGeom = new THREE.BoxGeometry(0.6, 0.6, 0.5);
        const head = new THREE.Mesh(headGeom, this.createToonMaterial(0xffccaa));
        head.position.y = 1.55;
        head.castShadow = true;
        head.name = 'head';
        group.add(head);

        if (rendering.outlineStyle !== 'none') {
            const headOutline = new THREE.Mesh(headGeom, this.createOutlineMaterial(0.035, rendering));
            headOutline.position.copy(head.position);
            headOutline.name = 'headOutline';
            group.add(headOutline);
        }

        this.addEyes(group, 1.55, 0.28, 0.1);

        const armGeom = new THREE.BoxGeometry(0.2, 0.5, 0.2);
        const armMat = this.createToonMaterial(color);

        const leftArm = new THREE.Mesh(armGeom, armMat);
        leftArm.position.set(-0.55, 0.7, 0);
        leftArm.name = 'leftArm';
        group.add(leftArm);

        const rightArm = new THREE.Mesh(armGeom, armMat);
        rightArm.position.set(0.55, 0.7, 0);
        rightArm.name = 'rightArm';
        group.add(rightArm);

        const legGeom = new THREE.BoxGeometry(0.25, 0.35, 0.25);
        const leftLeg = new THREE.Mesh(legGeom, armMat);
        leftLeg.position.set(-0.2, 0.17, 0);
        leftLeg.name = 'leftLeg';
        group.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeom, armMat);
        rightLeg.position.set(0.2, 0.17, 0);
        rightLeg.name = 'rightLeg';
        group.add(rightLeg);

        this.addShadow(group, 0.5);
    }

    buildTallCharacter(group, color, rendering) {
        const bodyGeom = new THREE.CapsuleGeometry(0.35, 0.8, 8, 16);
        const body = new THREE.Mesh(bodyGeom, this.createToonMaterial(color));
        body.position.y = 1.0;
        body.castShadow = true;
        body.name = 'body';
        group.add(body);

        if (rendering.outlineStyle !== 'none') {
            const bodyOutline = new THREE.Mesh(bodyGeom, this.createOutlineMaterial(0.04, rendering));
            bodyOutline.position.copy(body.position);
            bodyOutline.name = 'bodyOutline';
            group.add(bodyOutline);
        }

        const headGeom = new THREE.SphereGeometry(0.3, 16, 12);
        const head = new THREE.Mesh(headGeom, this.createToonMaterial(0xffccaa));
        head.position.y = 1.9;
        head.castShadow = true;
        head.name = 'head';
        group.add(head);

        if (rendering.outlineStyle !== 'none') {
            const headOutline = new THREE.Mesh(headGeom, this.createOutlineMaterial(0.035, rendering));
            headOutline.position.copy(head.position);
            headOutline.name = 'headOutline';
            group.add(headOutline);
        }

        this.addEyes(group, 1.92, 0.25, 0.08);

        const armGeom = new THREE.CapsuleGeometry(0.06, 0.5, 8, 8);
        const armMat = this.createToonMaterial(color);

        const leftArm = new THREE.Mesh(armGeom, armMat);
        leftArm.position.set(-0.4, 1.0, 0);
        leftArm.rotation.z = 0.3;
        leftArm.name = 'leftArm';
        group.add(leftArm);

        const rightArm = new THREE.Mesh(armGeom, armMat);
        rightArm.position.set(0.4, 1.0, 0);
        rightArm.rotation.z = -0.3;
        rightArm.name = 'rightArm';
        group.add(rightArm);

        const legGeom = new THREE.CapsuleGeometry(0.06, 0.4, 8, 8);
        const leftLeg = new THREE.Mesh(legGeom, armMat);
        leftLeg.position.set(-0.15, 0.25, 0);
        leftLeg.name = 'leftLeg';
        group.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeom, armMat);
        rightLeg.position.set(0.15, 0.25, 0);
        rightLeg.name = 'rightLeg';
        group.add(rightLeg);

        this.addShadow(group, 0.4);
    }

    buildChibiCharacter(group, color, rendering) {
        const bodyGeom = new THREE.SphereGeometry(0.55, 16, 12);
        bodyGeom.scale(1.2, 0.8, 1);
        const body = new THREE.Mesh(bodyGeom, this.createToonMaterial(color));
        body.position.y = 0.55;
        body.castShadow = true;
        body.name = 'body';
        group.add(body);

        if (rendering.outlineStyle !== 'none') {
            const bodyOutline = new THREE.Mesh(bodyGeom, this.createOutlineMaterial(0.04, rendering));
            bodyOutline.position.copy(body.position);
            bodyOutline.name = 'bodyOutline';
            group.add(bodyOutline);
        }

        const headGeom = new THREE.SphereGeometry(0.55, 16, 12);
        const head = new THREE.Mesh(headGeom, this.createToonMaterial(0xffccaa));
        head.position.y = 1.35;
        head.castShadow = true;
        head.name = 'head';
        group.add(head);

        if (rendering.outlineStyle !== 'none') {
            const headOutline = new THREE.Mesh(headGeom, this.createOutlineMaterial(0.035, rendering));
            headOutline.position.copy(head.position);
            headOutline.name = 'headOutline';
            group.add(headOutline);
        }

        this.addEyes(group, 1.4, 0.45, 0.15);

        const armGeom = new THREE.SphereGeometry(0.12, 8, 6);
        const armMat = this.createToonMaterial(color);

        const leftArm = new THREE.Mesh(armGeom, armMat);
        leftArm.position.set(-0.6, 0.55, 0);
        leftArm.name = 'leftArm';
        group.add(leftArm);

        const rightArm = new THREE.Mesh(armGeom, armMat);
        rightArm.position.set(0.6, 0.55, 0);
        rightArm.name = 'rightArm';
        group.add(rightArm);

        const legGeom = new THREE.CapsuleGeometry(0.08, 0.1, 8, 8);
        const leftLeg = new THREE.Mesh(legGeom, armMat);
        leftLeg.position.set(-0.2, 0.1, 0);
        leftLeg.name = 'leftLeg';
        group.add(leftLeg);

        const rightLeg = new THREE.Mesh(legGeom, armMat);
        rightLeg.position.set(0.2, 0.1, 0);
        rightLeg.name = 'rightLeg';
        group.add(rightLeg);

        this.addShadow(group, 0.6);
    }

    addEyes(group, yPos, zPos, size) {
        const eyeGeom = new THREE.SphereGeometry(size, 12, 8);
        const eyeWhite = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const pupilGeom = new THREE.SphereGeometry(size * 0.5, 8, 6);
        const pupilMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

        const leftEye = new THREE.Group();
        leftEye.add(new THREE.Mesh(eyeGeom, eyeWhite));
        const leftPupil = new THREE.Mesh(pupilGeom, pupilMat);
        leftPupil.position.z = size * 0.6;
        leftEye.add(leftPupil);
        leftEye.position.set(-size * 1.2, yPos, zPos);
        leftEye.name = 'leftEye';
        group.add(leftEye);

        const rightEye = new THREE.Group();
        rightEye.add(new THREE.Mesh(eyeGeom, eyeWhite));
        const rightPupil = new THREE.Mesh(pupilGeom, pupilMat);
        rightPupil.position.z = size * 0.6;
        rightEye.add(rightPupil);
        rightEye.position.set(size * 1.2, yPos, zPos);
        rightEye.name = 'rightEye';
        group.add(rightEye);
    }

    addShadow(group, radius) {
        const shadowGeom = new THREE.CircleGeometry(radius, 16);
        const shadowMat = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 });
        const shadow = new THREE.Mesh(shadowGeom, shadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.01;
        shadow.name = 'shadow';
        group.add(shadow);
    }

    // ============================================
    // TREE SHAPE GENERATORS
    // ============================================

    createTrees() {
        const positions = [
            { x: -8, z: -7 }, { x: 8, z: -6 }, { x: -7, z: 7 }, { x: 9, z: 8 }
        ];

        positions.forEach(pos => {
            const treeData = { group: new THREE.Group(), position: pos };
            treeData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(treeData.group);
            this.trees.push(treeData);
        });
    }

    rebuildTree(treeData, style, colors, rendering) {
        while (treeData.group.children.length > 0) {
            treeData.group.remove(treeData.group.children[0]);
        }

        switch (style) {
            case 'pine': this.buildPineTree(treeData.group, colors, rendering); break;
            case 'round': this.buildRoundTree(treeData.group, colors, rendering); break;
            case 'blocky': this.buildBlockyTree(treeData.group, colors, rendering); break;
            case 'classic':
            default: this.buildClassicTree(treeData.group, colors, rendering);
        }
    }

    buildClassicTree(group, colors, rendering) {
        const trunkGeom = new THREE.CylinderGeometry(0.15, 0.22, 1.2, 8);
        const trunk = new THREE.Mesh(trunkGeom, this.createToonMaterial(colors.wood));
        trunk.position.y = 0.6;
        trunk.castShadow = true;
        group.add(trunk);

        const foliageMat = this.createToonMaterial(colors.foliage);

        const f1 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 8), foliageMat);
        f1.position.y = 1.6;
        f1.scale.y = 0.75;
        f1.castShadow = true;
        group.add(f1);

        const f2 = new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 8), foliageMat);
        f2.position.y = 2.2;
        f2.castShadow = true;
        group.add(f2);

        const f3 = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 8), foliageMat);
        f3.position.y = 2.7;
        f3.castShadow = true;
        group.add(f3);
    }

    buildPineTree(group, colors, rendering) {
        const trunkGeom = new THREE.CylinderGeometry(0.1, 0.15, 1.5, 8);
        const trunk = new THREE.Mesh(trunkGeom, this.createToonMaterial(colors.wood));
        trunk.position.y = 0.75;
        trunk.castShadow = true;
        group.add(trunk);

        const foliageMat = this.createToonMaterial(colors.foliage);

        const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.0, 8), foliageMat);
        c1.position.y = 1.8;
        c1.castShadow = true;
        group.add(c1);

        const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.9, 8), foliageMat);
        c2.position.y = 2.5;
        c2.castShadow = true;
        group.add(c2);

        const c3 = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.8, 8), foliageMat);
        c3.position.y = 3.1;
        c3.castShadow = true;
        group.add(c3);
    }

    buildRoundTree(group, colors, rendering) {
        const trunkGeom = new THREE.CylinderGeometry(0.2, 0.25, 0.8, 8);
        const trunk = new THREE.Mesh(trunkGeom, this.createToonMaterial(colors.wood));
        trunk.position.y = 0.4;
        trunk.castShadow = true;
        group.add(trunk);

        const foliageMat = this.createToonMaterial(colors.foliage);
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(1.2, 16, 12), foliageMat);
        foliage.position.y = 1.8;
        foliage.castShadow = true;
        group.add(foliage);
    }

    buildBlockyTree(group, colors, rendering) {
        const trunkGeom = new THREE.BoxGeometry(0.4, 1.2, 0.4);
        const trunk = new THREE.Mesh(trunkGeom, this.createToonMaterial(colors.wood));
        trunk.position.y = 0.6;
        trunk.castShadow = true;
        group.add(trunk);

        const foliageMat = this.createToonMaterial(colors.foliage);

        const b1 = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.8, 1.6), foliageMat);
        b1.position.y = 1.6;
        b1.castShadow = true;
        group.add(b1);

        const b2 = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 1.2), foliageMat);
        b2.position.y = 2.35;
        b2.castShadow = true;
        group.add(b2);

        const b3 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.7), foliageMat);
        b3.position.y = 2.95;
        b3.castShadow = true;
        group.add(b3);
    }

    // ============================================
    // ROCK SHAPE GENERATORS
    // ============================================

    createRocks() {
        const positions = [
            { x: -3, z: -8 }, { x: 4, z: -3 }, { x: -9, z: 2 }, { x: 3, z: 9 }
        ];

        positions.forEach(pos => {
            const rockData = { group: new THREE.Group(), position: pos };
            rockData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(rockData.group);
            this.rocks.push(rockData);
        });
    }

    rebuildRock(rockData, style, colors, rendering) {
        while (rockData.group.children.length > 0) {
            rockData.group.remove(rockData.group.children[0]);
        }

        switch (style) {
            case 'angular': this.buildAngularRock(rockData.group, colors, rendering); break;
            case 'smooth': this.buildSmoothRock(rockData.group, colors, rendering); break;
            case 'blocky': this.buildBlockyRock(rockData.group, colors, rendering); break;
            case 'natural':
            default: this.buildNaturalRock(rockData.group, colors, rendering);
        }
    }

    buildNaturalRock(group, colors, rendering) {
        const rockGeom = new THREE.DodecahedronGeometry(0.7, 0);
        const positions = rockGeom.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            positions.setXYZ(i,
                positions.getX(i) * (0.7 + Math.random() * 0.5),
                positions.getY(i) * (0.5 + Math.random() * 0.4),
                positions.getZ(i) * (0.7 + Math.random() * 0.5)
            );
        }
        rockGeom.computeVertexNormals();

        const rock = new THREE.Mesh(rockGeom, this.createToonMaterial(colors.stone));
        rock.position.y = 0.4;
        rock.castShadow = true;
        group.add(rock);

        if (rendering.outlineStyle !== 'none') {
            const outline = new THREE.Mesh(rockGeom, this.createOutlineMaterial(0.04, rendering));
            outline.position.copy(rock.position);
            group.add(outline);
        }
    }

    buildAngularRock(group, colors, rendering) {
        const rockGeom = new THREE.IcosahedronGeometry(0.65, 0);
        const rock = new THREE.Mesh(rockGeom, this.createToonMaterial(colors.stone));
        rock.position.y = 0.5;
        rock.rotation.x = Math.random() * 0.5;
        rock.rotation.z = Math.random() * 0.5;
        rock.castShadow = true;
        group.add(rock);

        if (rendering.outlineStyle !== 'none') {
            const outline = new THREE.Mesh(rockGeom, this.createOutlineMaterial(0.04, rendering));
            outline.position.copy(rock.position);
            outline.rotation.copy(rock.rotation);
            group.add(outline);
        }
    }

    buildSmoothRock(group, colors, rendering) {
        const rockGeom = new THREE.SphereGeometry(0.6, 16, 12);
        rockGeom.scale(1.2, 0.6, 1);
        const rock = new THREE.Mesh(rockGeom, this.createToonMaterial(colors.stone));
        rock.position.y = 0.3;
        rock.castShadow = true;
        group.add(rock);

        if (rendering.outlineStyle !== 'none') {
            const outline = new THREE.Mesh(rockGeom, this.createOutlineMaterial(0.04, rendering));
            outline.position.copy(rock.position);
            group.add(outline);
        }
    }

    buildBlockyRock(group, colors, rendering) {
        const rockGeom = new THREE.BoxGeometry(1, 0.7, 0.8);
        const rock = new THREE.Mesh(rockGeom, this.createToonMaterial(colors.stone));
        rock.position.y = 0.35;
        rock.rotation.y = Math.random() * Math.PI / 4;
        rock.castShadow = true;
        group.add(rock);

        if (rendering.outlineStyle !== 'none') {
            const outline = new THREE.Mesh(rockGeom, this.createOutlineMaterial(0.04, rendering));
            outline.position.copy(rock.position);
            outline.rotation.copy(rock.rotation);
            group.add(outline);
        }
    }

    // ============================================
    // OTHER PROPS
    // ============================================

    createBushes() {
        const positions = [{ x: -4, z: -2 }, { x: 5, z: 3 }, { x: -2, z: 6 }];
        positions.forEach(pos => {
            const bushData = { group: new THREE.Group(), position: pos };
            bushData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(bushData.group);
            this.bushes.push(bushData);
        });
    }

    rebuildBush(bushData, colors) {
        while (bushData.group.children.length > 0) {
            bushData.group.remove(bushData.group.children[0]);
        }

        const bushMat = this.createToonMaterial(colors.foliage);
        for (let i = 0; i < 4; i++) {
            const size = 0.3 + Math.random() * 0.2;
            const sphere = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 6), bushMat);
            sphere.position.set((Math.random() - 0.5) * 0.4, size * 0.8, (Math.random() - 0.5) * 0.4);
            sphere.castShadow = true;
            bushData.group.add(sphere);
        }
    }

    createCrates() {
        const positions = [{ x: 2, z: -7 }, { x: -6, z: 0 }, { x: 6, z: 2 }];
        positions.forEach(pos => {
            const crateData = { group: new THREE.Group(), position: pos };
            crateData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(crateData.group);
            this.crates.push(crateData);
        });
    }

    rebuildCrate(crateData, colors, rendering) {
        while (crateData.group.children.length > 0) {
            crateData.group.remove(crateData.group.children[0]);
        }

        const crateGeom = new THREE.BoxGeometry(0.8, 0.8, 0.8);
        const crate = new THREE.Mesh(crateGeom, this.createToonMaterial(colors.crate));
        crate.position.y = 0.4;
        crate.castShadow = true;
        crateData.group.add(crate);

        if (rendering.outlineStyle !== 'none') {
            const outline = new THREE.Mesh(crateGeom, this.createOutlineMaterial(0.04, rendering));
            outline.position.copy(crate.position);
            crateData.group.add(outline);
        }

        const stripGeom = new THREE.BoxGeometry(0.82, 0.1, 0.1);
        const stripMat = new THREE.MeshLambertMaterial({ color: colors.wood });
        const strip1 = new THREE.Mesh(stripGeom, stripMat);
        strip1.position.set(0, 0.4, 0.35);
        crateData.group.add(strip1);

        const strip2 = new THREE.Mesh(stripGeom, stripMat);
        strip2.position.set(0, 0.4, -0.35);
        crateData.group.add(strip2);
    }

    createCollectibles() {
        const gemPositions = [{ x: -1, z: -4, type: 'gem' }, { x: 4, z: 5, type: 'gem' }, { x: -8, z: 4, type: 'gem' }];
        const heartPositions = [{ x: 1, z: 3, type: 'heart' }, { x: -5, z: -6, type: 'heart' }];

        [...gemPositions, ...heartPositions].forEach(pos => {
            const collectData = {
                group: new THREE.Group(),
                position: pos,
                type: pos.type,
                floatOffset: Math.random() * Math.PI * 2
            };
            collectData.group.position.set(pos.x, 0, pos.z);
            this.scene.add(collectData.group);
            this.collectibles.push(collectData);
        });
    }

    rebuildCollectible(collectData, colors, shader) {
        while (collectData.group.children.length > 0) {
            collectData.group.remove(collectData.group.children[0]);
        }

        if (collectData.type === 'gem') {
            const gemGeom = new THREE.OctahedronGeometry(0.25, 0);
            const gem = new THREE.Mesh(gemGeom, this.createToonMaterial(colors.accent));
            gem.position.y = 1;
            gem.name = 'gem';
            collectData.group.add(gem);

            const glow = new THREE.Mesh(
                new THREE.OctahedronGeometry(0.35, 0),
                this.createGlowMaterial(colors.accent, shader.glowIntensity)
            );
            glow.position.y = 1;
            glow.name = 'glow';
            collectData.group.add(glow);
        } else {
            const heartShape = new THREE.Shape();
            const x = 0, y = 0;
            heartShape.moveTo(x, y + 0.25);
            heartShape.bezierCurveTo(x, y + 0.25, x - 0.25, y, x - 0.25, y);
            heartShape.bezierCurveTo(x - 0.25, y - 0.25, x, y - 0.35, x, y - 0.35);
            heartShape.bezierCurveTo(x, y - 0.35, x + 0.25, y - 0.25, x + 0.25, y);
            heartShape.bezierCurveTo(x + 0.25, y, x, y + 0.25, x, y + 0.25);

            const heartGeom = new THREE.ExtrudeGeometry(heartShape, {
                depth: 0.15, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.05, bevelThickness: 0.05
            });

            const heart = new THREE.Mesh(heartGeom, this.createToonMaterial(0xff4757));
            heart.position.y = 1;
            heart.rotation.z = Math.PI;
            heart.rotation.y = Math.PI / 2;
            heart.scale.setScalar(1.2);
            heart.name = 'heart';
            collectData.group.add(heart);

            const glowHeart = new THREE.Mesh(heartGeom, this.createGlowMaterial(0xff6b6b, shader.glowIntensity));
            glowHeart.position.copy(heart.position);
            glowHeart.rotation.copy(heart.rotation);
            glowHeart.scale.setScalar(1.3);
            glowHeart.name = 'glow';
            collectData.group.add(glowHeart);
        }
    }

    // ============================================
    // EFFECTS
    // ============================================

    createEffects() {
        this.projectilePaths = [
            { start: new THREE.Vector3(-10, 1, -5), end: new THREE.Vector3(10, 1, 5), color: 0xffd700 },
            { start: new THREE.Vector3(8, 1, -8), end: new THREE.Vector3(-8, 1, 8), color: 0xff6b6b },
            { start: new THREE.Vector3(-5, 1, 10), end: new THREE.Vector3(5, 1, -10), color: 0x74b9ff }
        ];

        this.projectilePaths.forEach(path => {
            const projGroup = new THREE.Group();
            projGroup.visible = this.showEffects;
            this.scene.add(projGroup);
            this.effects.projectiles.push({ group: projGroup, path: path, progress: Math.random() });
        });
    }

    rebuildProjectile(projData, colors, shader) {
        while (projData.group.children.length > 0) {
            projData.group.remove(projData.group.children[0]);
        }

        const size = 0.2;
        const coreGeom = new THREE.SphereGeometry(size, 8, 6);
        const core = new THREE.Mesh(coreGeom, this.createToonMaterial(projData.path.color));
        projData.group.add(core);

        const glow = new THREE.Mesh(
            new THREE.SphereGeometry(size * 1.5, 8, 6),
            this.createGlowMaterial(projData.path.color, shader.glowIntensity)
        );
        projData.group.add(glow);
    }

    // ============================================
    // WEATHER & AMBIENT PARTICLES
    // ============================================

    updateWeather(weather, colors) {
        if (this.weatherSystem) {
            this.scene.remove(this.weatherSystem);
            this.weatherSystem = null;
        }

        if (weather === 'none') return;

        const particleCount = weather === 'rain' ? 800 : weather === 'snow' ? 300 : weather === 'leaves' ? 80 : 50;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const velocities = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 40;
            positions[i * 3 + 1] = Math.random() * 20;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

            if (weather === 'rain') {
                velocities[i * 3] = 0;
                velocities[i * 3 + 1] = -15 - Math.random() * 5;
                velocities[i * 3 + 2] = 0;
            } else if (weather === 'snow') {
                velocities[i * 3] = (Math.random() - 0.5) * 0.5;
                velocities[i * 3 + 1] = -1 - Math.random() * 0.5;
                velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
            } else if (weather === 'leaves') {
                velocities[i * 3] = (Math.random() - 0.5) * 2;
                velocities[i * 3 + 1] = -0.5 - Math.random() * 0.3;
                velocities[i * 3 + 2] = (Math.random() - 0.5) * 2;
            } else { // dust
                velocities[i * 3] = (Math.random() - 0.5) * 0.3;
                velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.1;
                velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
            }
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.userData.velocities = velocities;

        let color = 0xffffff;
        let size = 0.1;
        if (weather === 'rain') { color = 0xaaddff; size = 0.05; }
        else if (weather === 'snow') { color = 0xffffff; size = 0.08; }
        else if (weather === 'leaves') { color = 0xff6633; size = 0.15; }
        else if (weather === 'dust') { color = 0xd4a574; size = 0.04; }

        const material = new THREE.PointsMaterial({
            color: color,
            size: size,
            transparent: true,
            opacity: weather === 'rain' ? 0.6 : 0.8
        });

        this.weatherSystem = new THREE.Points(geometry, material);
        this.weatherSystem.userData.weather = weather;
        this.scene.add(this.weatherSystem);
    }

    updateAmbientParticles(type, colors) {
        if (this.ambientSystem) {
            this.scene.remove(this.ambientSystem);
            this.ambientSystem = null;
        }

        if (type === 'none') return;

        const particleCount = type === 'sparkles' ? 50 : type === 'pollen' ? 40 : 30;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount; i++) {
            positions[i * 3] = (Math.random() - 0.5) * 30;
            positions[i * 3 + 1] = 0.5 + Math.random() * 4;
            positions[i * 3 + 2] = (Math.random() - 0.5) * 30;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        let color = 0xffffff;
        let size = 0.1;
        if (type === 'sparkles') { color = 0xffffaa; size = 0.12; }
        else if (type === 'pollen') { color = 0xffff88; size = 0.06; }
        else if (type === 'fireflies') { color = 0x88ff88; size = 0.15; }

        const material = new THREE.PointsMaterial({
            color: color,
            size: size,
            transparent: true,
            opacity: 0.8,
            blending: THREE.AdditiveBlending
        });

        this.ambientSystem = new THREE.Points(geometry, material);
        this.ambientSystem.userData.type = type;
        this.scene.add(this.ambientSystem);
    }

    // ============================================
    // MATERIALS
    // ============================================

    createToonMaterial(color) {
        const preset = GraphicsPresets[this.currentPresetIndex];
        const shader = preset ? preset.shader : { bands: 4, ambient: 0.35, rimStrength: 0.3 };
        const rendering = preset ? preset.rendering : { specularIntensity: 0, rimColor: null };

        return new THREE.ShaderMaterial({
            uniforms: {
                uBaseColor: { value: new THREE.Color(color) },
                uLightPosition: { value: new THREE.Vector3(10, 20, 10) },
                uAmbient: { value: shader.ambient },
                uBands: { value: shader.bands },
                uRimStrength: { value: shader.rimStrength },
                uRimColor: { value: rendering.rimColor ? new THREE.Color(rendering.rimColor) : new THREE.Color(color) },
                uSpecularIntensity: { value: rendering.specularIntensity },
                uTime: { value: 0 }
            },
            vertexShader: `
                varying vec3 vNormal;
                varying vec3 vPosition;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uBaseColor;
                uniform vec3 uLightPosition;
                uniform float uAmbient;
                uniform float uBands;
                uniform float uRimStrength;
                uniform vec3 uRimColor;
                uniform float uSpecularIntensity;
                varying vec3 vNormal;
                varying vec3 vPosition;

                void main() {
                    vec3 lightDir = normalize(uLightPosition - vPosition);
                    float diff = max(dot(vNormal, lightDir), 0.0);
                    diff = floor(diff * uBands) / uBands;

                    vec3 viewDir = normalize(-vPosition);
                    float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
                    rim = smoothstep(0.6, 1.0, rim) * uRimStrength;

                    // Specular
                    vec3 halfDir = normalize(lightDir + viewDir);
                    float spec = pow(max(dot(vNormal, halfDir), 0.0), 32.0);
                    spec = step(0.5, spec) * uSpecularIntensity;

                    vec3 color = uBaseColor * (uAmbient + diff * (1.0 - uAmbient));
                    color += rim * uRimColor;
                    color += spec * vec3(1.0);

                    gl_FragColor = vec4(color, 1.0);
                }
            `
        });
    }

    createOutlineMaterial(thickness, rendering = null) {
        const preset = GraphicsPresets[this.currentPresetIndex];
        const r = rendering || (preset ? preset.rendering : { outlineColor: 0x000000, outlineStyle: 'solid' });

        let vertexShader = `
            uniform float uOutlineThickness;
            uniform float uTime;
            void main() {
                vec3 pos = position + normal * uOutlineThickness;
        `;

        if (r.outlineStyle === 'sketchy') {
            vertexShader += `
                float noise = sin(position.x * 20.0 + uTime * 2.0) * 0.3 +
                              sin(position.y * 15.0 + uTime * 1.5) * 0.2 +
                              sin(position.z * 25.0 + uTime * 3.0) * 0.2;
                pos += normal * noise * 0.015;
            `;
        }

        vertexShader += `
                gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            }
        `;

        const material = new THREE.ShaderMaterial({
            uniforms: {
                uOutlineThickness: { value: thickness },
                uOutlineColor: { value: new THREE.Color(r.outlineColor) },
                uTime: { value: 0 }
            },
            vertexShader: vertexShader,
            fragmentShader: `
                uniform vec3 uOutlineColor;
                void main() {
                    gl_FragColor = vec4(uOutlineColor, 1.0);
                }
            `,
            side: THREE.BackSide
        });

        // Double outline - add second pass
        if (r.outlineStyle === 'double') {
            material.userData.doubleOutline = true;
        }

        return material;
    }

    createGlowMaterial(color, intensity) {
        return new THREE.ShaderMaterial({
            uniforms: {
                uGlowColor: { value: new THREE.Color(color) },
                uGlowIntensity: { value: intensity },
                uTime: { value: 0 }
            },
            vertexShader: `
                varying vec3 vNormal;
                varying vec3 vPosition;
                uniform float uTime;
                void main() {
                    vNormal = normalize(normalMatrix * normal);
                    vPosition = position;
                    float pulse = 1.0 + 0.1 * sin(uTime * 4.0);
                    vec3 pos = position * pulse;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 uGlowColor;
                uniform float uGlowIntensity;
                uniform float uTime;
                varying vec3 vNormal;
                varying vec3 vPosition;
                void main() {
                    vec3 viewDir = normalize(cameraPosition - vPosition);
                    float fresnel = pow(1.0 - abs(dot(viewDir, vNormal)), 2.0);
                    float pulse = 0.8 + 0.2 * sin(uTime * 5.0);
                    vec3 color = uGlowColor * fresnel * uGlowIntensity * pulse;
                    gl_FragColor = vec4(color, fresnel * 0.8);
                }
            `,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        });
    }

    // ============================================
    // UI & PRESETS
    // ============================================

    setupUI() {
        const presetsList = document.getElementById('presets-list');
        GraphicsPresets.forEach((preset, index) => {
            const card = document.createElement('div');
            card.className = 'preset-card' + (index === 0 ? ' active' : '');

            // Build tags
            let tags = '';
            if (preset.environment.weather !== 'none') {
                tags += `<span class="preset-tag weather">${preset.environment.weather}</span>`;
            }
            if (preset.postProcessing.bloom.enabled) {
                tags += `<span class="preset-tag effect">bloom</span>`;
            }
            if (preset.lighting.timeOfDay !== 'noon') {
                tags += `<span class="preset-tag time">${preset.lighting.timeOfDay}</span>`;
            }

            card.innerHTML = `
                <h3>${preset.name}</h3>
                <p>${preset.description.substring(0, 50)}...</p>
                ${tags ? `<div class="preset-tags">${tags}</div>` : ''}
                <div class="preset-color-dots">
                    <div class="color-dot" style="background: #${preset.colors.hero.toString(16).padStart(6, '0')}"></div>
                    <div class="color-dot" style="background: #${preset.colors.grass.toString(16).padStart(6, '0')}"></div>
                    <div class="color-dot" style="background: #${preset.colors.foliage.toString(16).padStart(6, '0')}"></div>
                    <div class="color-dot" style="background: #${preset.colors.accent.toString(16).padStart(6, '0')}"></div>
                </div>
            `;
            card.addEventListener('click', () => this.applyPreset(index));
            presetsList.appendChild(card);
        });

        document.getElementById('prev-btn').addEventListener('click', () => {
            if (this.currentPresetIndex > 0) this.applyPreset(this.currentPresetIndex - 1);
        });

        document.getElementById('next-btn').addEventListener('click', () => {
            if (this.currentPresetIndex < GraphicsPresets.length - 1) this.applyPreset(this.currentPresetIndex + 1);
        });

        document.getElementById('auto-rotate-btn').addEventListener('click', (e) => {
            this.autoRotate = !this.autoRotate;
            e.target.classList.toggle('active', this.autoRotate);
        });

        document.getElementById('show-effects-btn').addEventListener('click', (e) => {
            this.showEffects = !this.showEffects;
            e.target.classList.toggle('active', this.showEffects);
            this.effects.projectiles.forEach(p => p.group.visible = this.showEffects);
        });

        // Weather toggle button
        const weatherBtn = document.getElementById('show-weather-btn');
        if (weatherBtn) {
            weatherBtn.addEventListener('click', (e) => {
                this.showWeather = !this.showWeather;
                e.target.classList.toggle('active', this.showWeather);
                if (this.weatherSystem) this.weatherSystem.visible = this.showWeather;
                if (this.ambientSystem) this.ambientSystem.visible = this.showWeather;
            });
        }

        document.getElementById('apply-btn').addEventListener('click', () => {
            const preset = GraphicsPresets[this.currentPresetIndex];
            localStorage.setItem('brawl-graphics-preset', JSON.stringify(preset));
            alert(`"${preset.name}" preset saved! Return to game to see changes.`);
        });

        document.getElementById('show-effects-btn').classList.add('active');
        this.showWeather = true;

        // Tab system
        this.setupTabs();

        // Interactive controls
        this.setupControls();
    }

    setupTabs() {
        const tabs = document.querySelectorAll('.tab-btn');
        const panes = document.querySelectorAll('.tab-pane');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                panes.forEach(p => p.classList.remove('active'));
                tab.classList.add('active');
                const pane = document.getElementById(`tab-${tab.dataset.tab}`);
                if (pane) pane.classList.add('active');
            });
        });
    }

    setupControls() {
        // This syncs UI controls with the current preset values
        // Controls are read-only for now (showing preset values)
        // Future: Make controls interactive to create custom presets
    }

    applyPreset(index) {
        this.currentPresetIndex = index;
        const preset = GraphicsPresets[index];
        this.currentSettings = preset;

        // Sky (use time of day)
        const tod = TimeOfDaySettings[preset.lighting.timeOfDay];
        this.scene.background = new THREE.Color(tod.skyColor);

        // Ground
        this.rebuildGround(preset.colors, preset.environment.groundPattern);

        // Rebuild everything
        this.characters.forEach(c => this.rebuildCharacter(c, preset.shapes.character, preset.colors, preset.rendering));
        this.trees.forEach(t => this.rebuildTree(t, preset.shapes.tree, preset.colors, preset.rendering));
        this.rocks.forEach(r => this.rebuildRock(r, preset.shapes.rock, preset.colors, preset.rendering));
        this.bushes.forEach(b => this.rebuildBush(b, preset.colors));
        this.crates.forEach(c => this.rebuildCrate(c, preset.colors, preset.rendering));
        this.collectibles.forEach(c => this.rebuildCollectible(c, preset.colors, preset.shader));
        this.effects.projectiles.forEach(p => this.rebuildProjectile(p, preset.colors, preset.shader));

        // Update walls
        this.walls.forEach(wall => {
            wall.traverse(child => {
                if (child.material && child.material.uniforms) {
                    if (child.material.uniforms.uBaseColor) {
                        child.material.uniforms.uBaseColor.value.setHex(preset.colors.stone);
                        child.material.uniforms.uBands.value = preset.shader.bands;
                        child.material.uniforms.uAmbient.value = preset.shader.ambient;
                        child.material.uniforms.uRimStrength.value = preset.shader.rimStrength;
                    }
                    if (child.material.uniforms.uOutlineColor) {
                        child.material.uniforms.uOutlineColor.value.setHex(preset.rendering.outlineColor);
                    }
                }
            });
        });

        // Lighting
        this.updateLighting(preset);

        // Post-processing
        this.updatePostProcessing(preset.postProcessing);

        // Weather & particles
        this.updateWeather(preset.environment.weather, preset.colors);
        this.updateAmbientParticles(preset.environment.ambientParticles, preset.colors);

        // UI updates
        this.updateUIInfo(preset);
        this.updateActiveCard(index);
        this.updateNavButtons();
    }

    updatePostProcessing(pp) {
        // Update uniforms
        this.vignetteMaterial.uniforms.uIntensity.value = pp.vignette.enabled ? pp.vignette.intensity : 0;
        this.vignetteMaterial.uniforms.uRadius.value = pp.vignette.radius;

        this.colorGradingMaterial.uniforms.uContrast.value = pp.colorGrading.contrast;
        this.colorGradingMaterial.uniforms.uSaturation.value = pp.colorGrading.saturation;
        this.colorGradingMaterial.uniforms.uBrightness.value = pp.colorGrading.brightness;

        this.chromaticMaterial.uniforms.uAmount.value = pp.chromaticAberration;

        this.pixelationMaterial.uniforms.uPixelSize.value = pp.pixelation;

        this.bloomEnabled = pp.bloom.enabled;
        this.bloomStrength = pp.bloom.strength;
    }

    updateUIInfo(preset) {
        // Header info
        document.getElementById('preset-name').textContent = preset.name;
        document.getElementById('preset-desc').textContent = preset.description;

        // Helper to safely set element value/text
        const setVal = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        };
        const setInput = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.value = value;
        };
        const setCheck = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.checked = value;
        };
        const setSelect = (id, value) => {
            const el = document.getElementById(id);
            if (el) el.value = value;
        };
        const setColor = (id, hexValue) => {
            const el = document.getElementById(id);
            if (el) el.value = '#' + hexValue.toString(16).padStart(6, '0');
        };

        // === SHADER TAB ===
        // Cel Shading
        setInput('ctrl-bands', preset.shader.bands);
        setVal('val-bands', preset.shader.bands);
        setInput('ctrl-ambient', preset.shader.ambient * 100);
        setVal('val-ambient', preset.shader.ambient.toFixed(2));

        // Outline
        setInput('ctrl-outline', preset.shader.outlineThickness * 100);
        setVal('val-outline', preset.shader.outlineThickness.toFixed(2));
        setColor('ctrl-outline-color', preset.rendering.outlineColor);
        setSelect('ctrl-outline-style', preset.rendering.outlineStyle);

        // Rim & Specular
        setInput('ctrl-rim', preset.shader.rimStrength * 100);
        setVal('val-rim', preset.shader.rimStrength.toFixed(1));
        setColor('ctrl-rim-color', preset.rendering.rimColor || 0xffffff);
        setInput('ctrl-specular', preset.rendering.specularIntensity * 100);
        setVal('val-specular', preset.rendering.specularIntensity.toFixed(1));

        // Shapes
        setSelect('ctrl-char-shape', preset.shapes.character);
        setSelect('ctrl-tree-shape', preset.shapes.tree);
        setSelect('ctrl-rock-shape', preset.shapes.rock);

        // Color swatches
        const colorPreview = document.getElementById('color-preview');
        if (colorPreview) {
            colorPreview.innerHTML = '';
            ['hero', 'grass', 'foliage', 'stone', 'accent'].forEach(name => {
                const swatch = document.createElement('div');
                swatch.className = 'color-swatch';
                swatch.style.background = '#' + preset.colors[name].toString(16).padStart(6, '0');
                swatch.setAttribute('data-name', name);
                colorPreview.appendChild(swatch);
            });
        }

        // === POST-PROCESSING TAB ===
        // Bloom
        setCheck('ctrl-bloom-enabled', preset.postProcessing.bloom.enabled);
        setInput('ctrl-bloom-strength', preset.postProcessing.bloom.strength * 100);
        setVal('val-bloom-strength', preset.postProcessing.bloom.strength.toFixed(1));
        setInput('ctrl-bloom-radius', preset.postProcessing.bloom.radius * 100);
        setVal('val-bloom-radius', preset.postProcessing.bloom.radius.toFixed(1));
        setInput('ctrl-bloom-threshold', preset.postProcessing.bloom.threshold * 100);
        setVal('val-bloom-threshold', preset.postProcessing.bloom.threshold.toFixed(1));

        // Vignette
        setCheck('ctrl-vignette-enabled', preset.postProcessing.vignette.enabled);
        setInput('ctrl-vignette-intensity', preset.postProcessing.vignette.intensity * 100);
        setVal('val-vignette-intensity', preset.postProcessing.vignette.intensity.toFixed(1));
        setInput('ctrl-vignette-radius', preset.postProcessing.vignette.radius * 100);
        setVal('val-vignette-radius', preset.postProcessing.vignette.radius.toFixed(1));

        // Color Grading
        setInput('ctrl-contrast', preset.postProcessing.colorGrading.contrast * 100);
        setVal('val-contrast', preset.postProcessing.colorGrading.contrast.toFixed(1));
        setInput('ctrl-saturation', preset.postProcessing.colorGrading.saturation * 100);
        setVal('val-saturation', preset.postProcessing.colorGrading.saturation.toFixed(1));
        setInput('ctrl-brightness', preset.postProcessing.colorGrading.brightness * 100);
        setVal('val-brightness', preset.postProcessing.colorGrading.brightness.toFixed(1));

        // Effects
        setInput('ctrl-aberration', preset.postProcessing.chromaticAberration * 1000);
        setVal('val-aberration', preset.postProcessing.chromaticAberration.toFixed(3));
        setInput('ctrl-pixelation', preset.postProcessing.pixelation);
        setVal('val-pixelation', preset.postProcessing.pixelation);

        // === LIGHTING TAB ===
        setSelect('ctrl-time-of-day', preset.lighting.timeOfDay);
        setInput('ctrl-light-angle', preset.lighting.lightAngle);
        setVal('val-light-angle', preset.lighting.lightAngle + '\u00B0');
        setInput('ctrl-light-elevation', preset.lighting.lightElevation);
        setVal('val-light-elevation', preset.lighting.lightElevation + '\u00B0');
        setInput('ctrl-shadow-softness', preset.lighting.shadowSoftness);
        setVal('val-shadow-softness', preset.lighting.shadowSoftness);
        setInput('ctrl-glow', preset.shader.glowIntensity * 100);
        setVal('val-glow', preset.shader.glowIntensity.toFixed(1));

        // === ANIMATION TAB ===
        setInput('ctrl-squash-intensity', preset.animation.squashIntensity * 100);
        setVal('val-squash-intensity', preset.animation.squashIntensity.toFixed(1));
        setInput('ctrl-bounce-amount', preset.animation.bounceAmount * 100);
        setVal('val-bounce-amount', preset.animation.bounceAmount.toFixed(2));
        setInput('ctrl-anim-speed', preset.animation.speed * 100);
        setVal('val-anim-speed', preset.animation.speed.toFixed(1) + 'x');

        // === ENVIRONMENT TAB ===
        setSelect('ctrl-ground-pattern', preset.environment.groundPattern);
        setSelect('ctrl-weather', preset.environment.weather);
        setSelect('ctrl-ambient-particles', preset.environment.ambientParticles);
        setInput('ctrl-prop-density', preset.environment.propDensity * 100);
        setVal('val-prop-density', preset.environment.propDensity.toFixed(1) + 'x');

        // Update effect indicator badges
        this.updateEffectIndicator(preset);
    }

    updateEffectIndicator(preset) {
        const indicator = document.getElementById('effect-indicator');
        if (!indicator) return;

        indicator.innerHTML = '';

        if (preset.lighting.timeOfDay !== 'noon') {
            indicator.innerHTML += `<span class="effect-badge">\u2600 ${preset.lighting.timeOfDay}</span>`;
        }
        if (preset.environment.weather !== 'none') {
            const icons = { rain: '\u{1F327}', snow: '\u2744', leaves: '\u{1F342}', dust: '\u{1F32A}' };
            indicator.innerHTML += `<span class="effect-badge">${icons[preset.environment.weather] || ''} ${preset.environment.weather}</span>`;
        }
        if (preset.postProcessing.bloom.enabled) {
            indicator.innerHTML += `<span class="effect-badge">\u2728 bloom</span>`;
        }
    }

    updateActiveCard(index) {
        document.querySelectorAll('.preset-card').forEach((card, i) => {
            card.classList.toggle('active', i === index);
        });
    }

    updateNavButtons() {
        document.getElementById('prev-btn').disabled = this.currentPresetIndex === 0;
        document.getElementById('next-btn').disabled = this.currentPresetIndex === GraphicsPresets.length - 1;
    }

    onResize() {
        const container = document.getElementById('preview-canvas');
        const aspect = container.clientWidth / container.clientHeight;
        const frustumSize = 18;

        this.camera.left = frustumSize * aspect / -2;
        this.camera.right = frustumSize * aspect / 2;
        this.camera.top = frustumSize / 2;
        this.camera.bottom = frustumSize / -2;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(container.clientWidth, container.clientHeight);

        // Update post-processing resolution
        this.pixelationMaterial.uniforms.uResolution.value.set(container.clientWidth, container.clientHeight);
        this.rt1.setSize(container.clientWidth, container.clientHeight);
        this.rt2.setSize(container.clientWidth, container.clientHeight);
    }

    // ============================================
    // ANIMATION
    // ============================================

    animate() {
        requestAnimationFrame(() => this.animate());

        const deltaTime = this.clock.getDelta();
        const preset = this.currentSettings || GraphicsPresets[0];
        const animSpeed = preset.animation.speed;

        this.time += deltaTime * animSpeed;

        // Camera rotation
        if (this.autoRotate) {
            this.cameraAngle += deltaTime * 0.2;
            const radius = 28;
            this.camera.position.x = Math.cos(this.cameraAngle) * radius;
            this.camera.position.z = Math.sin(this.cameraAngle) * radius;
            this.camera.lookAt(0, 0, 0);
        }

        // Character animations
        const bounceAmount = preset.animation.bounceAmount;
        this.characters.forEach(char => {
            const bob = Math.sin(this.time * 3 + char.bobOffset) * bounceAmount;
            const body = char.group.getObjectByName('body');
            const head = char.group.getObjectByName('head');
            const bodyOutline = char.group.getObjectByName('bodyOutline');
            const headOutline = char.group.getObjectByName('headOutline');

            if (body) body.position.y = body.position.y - (body.userData.lastBob || 0) + bob;
            if (head) head.position.y = head.position.y - (head.userData.lastBob || 0) + bob * 1.2;
            if (bodyOutline) bodyOutline.position.y = body ? body.position.y : bodyOutline.position.y;
            if (headOutline) headOutline.position.y = head ? head.position.y : headOutline.position.y;

            if (body) body.userData.lastBob = bob;
            if (head) head.userData.lastBob = bob * 1.2;

            if (!char.isPlayer) {
                const walk = Math.sin(this.time * 4 + char.walkOffset) * 0.3;
                const leftArm = char.group.getObjectByName('leftArm');
                const rightArm = char.group.getObjectByName('rightArm');
                const leftLeg = char.group.getObjectByName('leftLeg');
                const rightLeg = char.group.getObjectByName('rightLeg');

                if (leftArm) leftArm.rotation.x = walk;
                if (rightArm) rightArm.rotation.x = -walk;
                if (leftLeg) leftLeg.rotation.x = -walk * 0.5;
                if (rightLeg) rightLeg.rotation.x = walk * 0.5;

                char.group.rotation.y += deltaTime * 0.3;
            }

            // Update outline time for sketchy effect
            char.group.traverse(child => {
                if (child.material && child.material.uniforms && child.material.uniforms.uTime) {
                    child.material.uniforms.uTime.value = this.time;
                }
            });
        });

        // Collectible animations
        this.collectibles.forEach(coll => {
            coll.group.rotation.y += deltaTime * 2;
            const floatY = Math.sin(this.time * 3 + coll.floatOffset) * 0.15;
            coll.group.children.forEach(child => {
                if (child.name === 'gem' || child.name === 'heart' || child.name === 'glow') {
                    child.position.y = 1 + floatY;
                }
                if (child.material && child.material.uniforms && child.material.uniforms.uTime) {
                    child.material.uniforms.uTime.value = this.time;
                }
            });
        });

        // Projectile animations
        if (this.showEffects) {
            this.effects.projectiles.forEach(proj => {
                proj.progress += deltaTime * 0.3;
                if (proj.progress > 1) proj.progress = 0;

                const pos = new THREE.Vector3().lerpVectors(proj.path.start, proj.path.end, proj.progress);
                proj.group.position.copy(pos);

                proj.group.children.forEach(child => {
                    if (child.material && child.material.uniforms && child.material.uniforms.uTime) {
                        child.material.uniforms.uTime.value = this.time;
                    }
                });
            });
        }

        // Weather animation
        if (this.weatherSystem) {
            const positions = this.weatherSystem.geometry.attributes.position;
            const velocities = this.weatherSystem.geometry.userData.velocities;
            const weather = this.weatherSystem.userData.weather;

            for (let i = 0; i < positions.count; i++) {
                let x = positions.getX(i) + velocities[i * 3] * deltaTime;
                let y = positions.getY(i) + velocities[i * 3 + 1] * deltaTime;
                let z = positions.getZ(i) + velocities[i * 3 + 2] * deltaTime;

                // Reset particles that fall below ground
                if (y < 0) {
                    y = 20;
                    x = (Math.random() - 0.5) * 40;
                    z = (Math.random() - 0.5) * 40;
                }

                // Add some swirl for leaves
                if (weather === 'leaves') {
                    x += Math.sin(this.time * 2 + i) * 0.02;
                    z += Math.cos(this.time * 2 + i) * 0.02;
                }

                positions.setXYZ(i, x, y, z);
            }
            positions.needsUpdate = true;
        }

        // Ambient particle animation
        if (this.ambientSystem) {
            const positions = this.ambientSystem.geometry.attributes.position;
            const type = this.ambientSystem.userData.type;

            for (let i = 0; i < positions.count; i++) {
                let x = positions.getX(i);
                let y = positions.getY(i);
                let z = positions.getZ(i);

                if (type === 'sparkles') {
                    y += Math.sin(this.time * 2 + i * 0.5) * 0.01;
                } else if (type === 'pollen') {
                    x += Math.sin(this.time + i) * 0.005;
                    y += Math.sin(this.time * 0.5 + i * 0.3) * 0.005;
                    z += Math.cos(this.time + i) * 0.005;
                } else if (type === 'fireflies') {
                    x += Math.sin(this.time * 1.5 + i * 2) * 0.02;
                    y += Math.sin(this.time * 2 + i) * 0.015;
                    z += Math.cos(this.time * 1.5 + i * 2) * 0.02;
                }

                positions.setXYZ(i, x, y, z);
            }
            positions.needsUpdate = true;

            // Pulse opacity for fireflies
            if (type === 'fireflies') {
                this.ambientSystem.material.opacity = 0.5 + Math.sin(this.time * 3) * 0.3;
            }
        }

        // Update grass shader time
        if (this.grassShaderMaterial) {
            this.grassShaderMaterial.uniforms.uTime.value = this.time;
        }

        // Render with post-processing
        this.renderWithPostProcessing();
    }

    renderWithPostProcessing() {
        const pp = this.currentSettings ? this.currentSettings.postProcessing : GraphicsPresets[0].postProcessing;

        // Check if any post-processing is needed
        const needsPostProcessing = pp.vignette.enabled ||
            pp.colorGrading.contrast !== 1.0 ||
            pp.colorGrading.saturation !== 1.0 ||
            pp.colorGrading.brightness !== 1.0 ||
            pp.chromaticAberration > 0 ||
            pp.pixelation > 1;

        if (!needsPostProcessing) {
            this.renderer.render(this.scene, this.camera);
            return;
        }

        // Render scene to texture
        this.renderer.setRenderTarget(this.rt1);
        this.renderer.render(this.scene, this.camera);

        // Apply pixelation
        if (pp.pixelation > 1) {
            this.postQuad.material = this.pixelationMaterial;
            this.pixelationMaterial.uniforms.tDiffuse.value = this.rt1.texture;
            this.renderer.setRenderTarget(this.rt2);
            this.renderer.render(this.postScene, this.postCamera);
            [this.rt1, this.rt2] = [this.rt2, this.rt1];
        }

        // Apply color grading
        if (pp.colorGrading.contrast !== 1.0 || pp.colorGrading.saturation !== 1.0 || pp.colorGrading.brightness !== 1.0) {
            this.postQuad.material = this.colorGradingMaterial;
            this.colorGradingMaterial.uniforms.tDiffuse.value = this.rt1.texture;
            this.renderer.setRenderTarget(this.rt2);
            this.renderer.render(this.postScene, this.postCamera);
            [this.rt1, this.rt2] = [this.rt2, this.rt1];
        }

        // Apply chromatic aberration
        if (pp.chromaticAberration > 0) {
            this.postQuad.material = this.chromaticMaterial;
            this.chromaticMaterial.uniforms.tDiffuse.value = this.rt1.texture;
            this.renderer.setRenderTarget(this.rt2);
            this.renderer.render(this.postScene, this.postCamera);
            [this.rt1, this.rt2] = [this.rt2, this.rt1];
        }

        // Apply vignette (final pass to screen)
        this.postQuad.material = this.vignetteMaterial;
        this.vignetteMaterial.uniforms.tDiffuse.value = this.rt1.texture;
        this.renderer.setRenderTarget(null);
        this.renderer.render(this.postScene, this.postCamera);
    }
}

// Start gallery
window.addEventListener('load', () => {
    window.gallery = new GraphicsGallery();
});
