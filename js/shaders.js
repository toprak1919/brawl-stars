// Cartoony Cel-Shading Shaders for 2.5D Game
// Creates distinctive bold, colorful graphics

const ToonShader = {
    uniforms: {
        'tDiffuse': { value: null },
        'uBaseColor': { value: new THREE.Color(0xff6b6b) },
        'uLightPosition': { value: new THREE.Vector3(5, 10, 7) },
        'uAmbient': { value: 0.4 },
        'uOutlineThickness': { value: 0.03 },
        'uOutlineColor': { value: new THREE.Color(0x000000) },
        'uTime': { value: 0 }
    },

    vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec2 vUv;

        void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `,

    fragmentShader: `
        uniform vec3 uBaseColor;
        uniform vec3 uLightPosition;
        uniform float uAmbient;
        uniform float uTime;

        varying vec3 vNormal;
        varying vec3 vPosition;
        varying vec2 vUv;

        void main() {
            vec3 lightDir = normalize(uLightPosition - vPosition);
            float diff = max(dot(vNormal, lightDir), 0.0);

            // Cel-shading steps - creates that cartoony banded look
            float bands = 4.0;
            diff = floor(diff * bands) / bands;

            // Add rim lighting for extra pop
            vec3 viewDir = normalize(-vPosition);
            float rim = 1.0 - max(dot(viewDir, vNormal), 0.0);
            rim = smoothstep(0.6, 1.0, rim);

            vec3 color = uBaseColor * (uAmbient + diff * (1.0 - uAmbient));
            color += rim * 0.3 * uBaseColor;

            // Slight color variation for more interest
            color += 0.05 * sin(uTime * 2.0 + vPosition.y * 5.0);

            gl_FragColor = vec4(color, 1.0);
        }
    `
};

// Outline shader for that bold cartoon outline effect
const OutlineShader = {
    uniforms: {
        'uOutlineThickness': { value: 0.05 },
        'uOutlineColor': { value: new THREE.Color(0x000000) }
    },

    vertexShader: `
        uniform float uOutlineThickness;

        void main() {
            vec3 pos = position + normal * uOutlineThickness;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
    `,

    fragmentShader: `
        uniform vec3 uOutlineColor;

        void main() {
            gl_FragColor = vec4(uOutlineColor, 1.0);
        }
    `
};

// Glow shader for special effects and power-ups
const GlowShader = {
    uniforms: {
        'uGlowColor': { value: new THREE.Color(0xffff00) },
        'uGlowIntensity': { value: 1.5 },
        'uTime': { value: 0 }
    },

    vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        uniform float uTime;

        void main() {
            vNormal = normalize(normalMatrix * normal);
            vPosition = position;

            // Pulsing effect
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
    `
};

// Create toon material with outline
function createToonMaterial(color, outlineThickness = 0.03) {
    const material = new THREE.ShaderMaterial({
        uniforms: {
            uBaseColor: { value: new THREE.Color(color) },
            uLightPosition: { value: new THREE.Vector3(5, 10, 7) },
            uAmbient: { value: 0.35 },
            uTime: { value: 0 }
        },
        vertexShader: ToonShader.vertexShader,
        fragmentShader: ToonShader.fragmentShader
    });

    material.userData.outlineThickness = outlineThickness;
    return material;
}

// Create outline material
function createOutlineMaterial(thickness = 0.03, color = 0x000000) {
    return new THREE.ShaderMaterial({
        uniforms: {
            uOutlineThickness: { value: thickness },
            uOutlineColor: { value: new THREE.Color(color) }
        },
        vertexShader: OutlineShader.vertexShader,
        fragmentShader: OutlineShader.fragmentShader,
        side: THREE.BackSide
    });
}

// Create glowing material for effects
function createGlowMaterial(color = 0xffff00, intensity = 1.5) {
    return new THREE.ShaderMaterial({
        uniforms: {
            uGlowColor: { value: new THREE.Color(color) },
            uGlowIntensity: { value: intensity },
            uTime: { value: 0 }
        },
        vertexShader: GlowShader.vertexShader,
        fragmentShader: GlowShader.fragmentShader,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
    });
}

// Cartoon color palette - vibrant and distinctive
const CartoonPalette = {
    // Character colors
    heroRed: 0xff4757,
    heroBlue: 0x3498db,
    heroGreen: 0x2ecc71,
    heroYellow: 0xf1c40f,
    heroPurple: 0x9b59b6,
    heroOrange: 0xe67e22,
    heroPink: 0xff6b9d,
    heroCyan: 0x00d2d3,

    // Environment colors
    grassGreen: 0x7bed9f,
    dirtBrown: 0xcd853f,
    stonegray: 0x95a5a6,
    waterBlue: 0x74b9ff,
    sandYellow: 0xffeaa7,

    // Effect colors
    fireOrange: 0xff7f50,
    iceBlue: 0x81ecec,
    electricYellow: 0xfdcb6e,
    poisonGreen: 0xa3de83,
    shadowPurple: 0x6c5ce7,
    healGreen: 0x55efc4,

    // UI colors
    healthRed: 0xff4757,
    energyBlue: 0x5352ed,
    goldYellow: 0xffd700,

    // Skin tones (for cartoony characters)
    skinLight: 0xffccaa,
    skinMedium: 0xd4a574,
    skinDark: 0x8b5a2b
};

// Export for other modules
window.ToonShader = ToonShader;
window.OutlineShader = OutlineShader;
window.GlowShader = GlowShader;
window.createToonMaterial = createToonMaterial;
window.createOutlineMaterial = createOutlineMaterial;
window.createGlowMaterial = createGlowMaterial;
window.CartoonPalette = CartoonPalette;
