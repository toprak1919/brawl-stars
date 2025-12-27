// Cartoony Visual Effects System
// Particles, projectiles, and impact effects

class EffectsSystem {
    constructor(scene) {
        this.scene = scene;
        this.particles = [];
        this.projectiles = [];
        this.impacts = [];
        this.texts = [];
    }

    // Create cartoon-style projectile
    createProjectile(origin, direction, options = {}) {
        const group = new THREE.Group();

        const color = options.color || CartoonPalette.electricYellow;
        const speed = options.speed || 20;
        const size = options.size || 0.2;

        // Main projectile body
        const coreGeom = new THREE.SphereGeometry(size, 8, 6);
        const coreMat = createToonMaterial(color);
        const core = new THREE.Mesh(coreGeom, coreMat);
        group.add(core);

        // Outline
        const outline = new THREE.Mesh(coreGeom, createOutlineMaterial(0.02));
        group.add(outline);

        // Glow effect
        const glowGeom = new THREE.SphereGeometry(size * 1.5, 8, 6);
        const glowMat = createGlowMaterial(color, 2);
        const glow = new THREE.Mesh(glowGeom, glowMat);
        group.add(glow);

        // Trail particles
        const trailGroup = new THREE.Group();
        group.add(trailGroup);

        group.position.copy(origin);
        this.scene.add(group);

        const projectile = {
            mesh: group,
            velocity: direction.clone().normalize().multiplyScalar(speed),
            position: origin.clone(),
            life: 2,
            damage: options.damage || 20,
            owner: options.owner,
            trailGroup: trailGroup,
            trailTimer: 0,
            color: color
        };

        this.projectiles.push(projectile);
        return projectile;
    }

    // Create super attack explosion
    createExplosion(position, options = {}) {
        const color = options.color || CartoonPalette.fireOrange;
        const radius = options.radius || 3;

        // Shockwave ring
        const ringGeom = new THREE.RingGeometry(0.1, 0.3, 32);
        const ringMat = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 1,
            side: THREE.DoubleSide
        });
        const ring = new THREE.Mesh(ringGeom, ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.copy(position);
        ring.position.y = 0.1;
        this.scene.add(ring);

        // Explosion particles
        for (let i = 0; i < 20; i++) {
            const angle = (i / 20) * Math.PI * 2;
            const particleGeom = new THREE.SphereGeometry(0.15 + Math.random() * 0.1, 6, 4);
            const particleMat = new THREE.MeshBasicMaterial({
                color: new THREE.Color(color).offsetHSL(0, 0, Math.random() * 0.3),
                transparent: true,
                opacity: 1
            });
            const particle = new THREE.Mesh(particleGeom, particleMat);
            particle.position.copy(position);
            particle.position.y = 0.5 + Math.random() * 0.5;
            this.scene.add(particle);

            this.particles.push({
                mesh: particle,
                velocity: new THREE.Vector3(
                    Math.cos(angle) * (2 + Math.random() * 2),
                    3 + Math.random() * 2,
                    Math.sin(angle) * (2 + Math.random() * 2)
                ),
                life: 0.8 + Math.random() * 0.4,
                gravity: true,
                fadeOut: true,
                shrink: true
            });
        }

        // Central flash
        const flashGeom = new THREE.SphereGeometry(0.5, 12, 8);
        const flashMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 1
        });
        const flash = new THREE.Mesh(flashGeom, flashMat);
        flash.position.copy(position);
        flash.position.y = 1;
        this.scene.add(flash);

        this.impacts.push({
            ring: ring,
            flash: flash,
            maxRadius: radius,
            currentRadius: 0.1,
            life: 0.5,
            maxLife: 0.5
        });

        return { position, radius };
    }

    // Create hit impact effect
    createHitEffect(position, color = CartoonPalette.healthRed) {
        // Star burst particles
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const particleGeom = new THREE.TetrahedronGeometry(0.1);
            const particleMat = new THREE.MeshBasicMaterial({
                color: color,
                transparent: true,
                opacity: 1
            });
            const particle = new THREE.Mesh(particleGeom, particleMat);
            particle.position.copy(position);
            this.scene.add(particle);

            this.particles.push({
                mesh: particle,
                velocity: new THREE.Vector3(
                    Math.cos(angle) * 3,
                    2 + Math.random(),
                    Math.sin(angle) * 3
                ),
                life: 0.4,
                gravity: true,
                fadeOut: true,
                spin: true
            });
        }

        // Impact flash
        const flashGeom = new THREE.SphereGeometry(0.3, 8, 6);
        const flashMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            transparent: true,
            opacity: 1
        });
        const flash = new THREE.Mesh(flashGeom, flashMat);
        flash.position.copy(position);
        this.scene.add(flash);

        this.particles.push({
            mesh: flash,
            velocity: new THREE.Vector3(),
            life: 0.15,
            fadeOut: true,
            grow: true,
            growRate: 3
        });
    }

    // Create heal effect
    createHealEffect(position) {
        // Rising plus signs and sparkles
        for (let i = 0; i < 6; i++) {
            const plusGeom = this.createPlusGeometry(0.1);
            const plusMat = new THREE.MeshBasicMaterial({
                color: CartoonPalette.healGreen,
                transparent: true,
                opacity: 1
            });
            const plus = new THREE.Mesh(plusGeom, plusMat);
            plus.position.copy(position);
            plus.position.x += (Math.random() - 0.5) * 0.8;
            plus.position.z += (Math.random() - 0.5) * 0.8;
            plus.position.y += Math.random() * 0.5;
            this.scene.add(plus);

            this.particles.push({
                mesh: plus,
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 0.5,
                    2 + Math.random(),
                    (Math.random() - 0.5) * 0.5
                ),
                life: 1 + Math.random() * 0.5,
                fadeOut: true,
                spin: true
            });
        }
    }

    createPlusGeometry(size) {
        const shape = new THREE.Shape();
        const s = size;
        const w = size * 0.3;

        shape.moveTo(-w, s);
        shape.lineTo(w, s);
        shape.lineTo(w, w);
        shape.lineTo(s, w);
        shape.lineTo(s, -w);
        shape.lineTo(w, -w);
        shape.lineTo(w, -s);
        shape.lineTo(-w, -s);
        shape.lineTo(-w, -w);
        shape.lineTo(-s, -w);
        shape.lineTo(-s, w);
        shape.lineTo(-w, w);
        shape.closePath();

        return new THREE.ExtrudeGeometry(shape, {
            depth: size * 0.2,
            bevelEnabled: false
        });
    }

    // Create power pickup effect
    createPowerEffect(position) {
        // Spinning stars
        for (let i = 0; i < 8; i++) {
            const starGeom = new THREE.OctahedronGeometry(0.12);
            const starMat = new THREE.MeshBasicMaterial({
                color: CartoonPalette.goldYellow,
                transparent: true,
                opacity: 1
            });
            const star = new THREE.Mesh(starGeom, starMat);
            star.position.copy(position);
            this.scene.add(star);

            const angle = (i / 8) * Math.PI * 2;
            this.particles.push({
                mesh: star,
                velocity: new THREE.Vector3(
                    Math.cos(angle) * 2,
                    3,
                    Math.sin(angle) * 2
                ),
                life: 0.8,
                fadeOut: true,
                spin: true
            });
        }
    }

    // Floating damage/heal text
    createFloatingText(position, text, color = 0xffffff) {
        // Create canvas for text
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 128;
        canvas.height = 64;

        ctx.fillStyle = 'transparent';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = 'bold 40px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        // Outline
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 6;
        ctx.strokeText(text, 64, 32);

        // Fill
        ctx.fillStyle = '#' + new THREE.Color(color).getHexString();
        ctx.fillText(text, 64, 32);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            opacity: 1
        });
        const sprite = new THREE.Sprite(material);
        sprite.position.copy(position);
        sprite.position.y += 2;
        sprite.scale.set(1.5, 0.75, 1);
        this.scene.add(sprite);

        this.texts.push({
            sprite: sprite,
            velocity: new THREE.Vector3(0, 2, 0),
            life: 1,
            maxLife: 1
        });
    }

    // Create trail particle for projectiles
    createTrailParticle(position, color) {
        const particleGeom = new THREE.SphereGeometry(0.08, 4, 4);
        const particleMat = new THREE.MeshBasicMaterial({
            color: color,
            transparent: true,
            opacity: 0.8
        });
        const particle = new THREE.Mesh(particleGeom, particleMat);
        particle.position.copy(position);
        this.scene.add(particle);

        this.particles.push({
            mesh: particle,
            velocity: new THREE.Vector3(
                (Math.random() - 0.5) * 0.5,
                (Math.random() - 0.5) * 0.5,
                (Math.random() - 0.5) * 0.5
            ),
            life: 0.3,
            fadeOut: true,
            shrink: true
        });
    }

    // Create dust puff (for running, landing, etc)
    createDustPuff(position, color = 0xd4a574) {
        for (let i = 0; i < 5; i++) {
            const dustGeom = new THREE.SphereGeometry(0.1 + Math.random() * 0.1, 6, 4);
            const dustMat = new THREE.MeshBasicMaterial({
                color: color,
                transparent: true,
                opacity: 0.6
            });
            const dust = new THREE.Mesh(dustGeom, dustMat);
            dust.position.copy(position);
            dust.position.y = 0.1;
            this.scene.add(dust);

            this.particles.push({
                mesh: dust,
                velocity: new THREE.Vector3(
                    (Math.random() - 0.5) * 2,
                    0.5 + Math.random() * 0.5,
                    (Math.random() - 0.5) * 2
                ),
                life: 0.5 + Math.random() * 0.3,
                fadeOut: true,
                grow: true,
                growRate: 1.5
            });
        }
    }

    update(deltaTime, time) {
        // Update particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.life -= deltaTime;

            if (p.life <= 0) {
                this.scene.remove(p.mesh);
                if (p.mesh.geometry) p.mesh.geometry.dispose();
                if (p.mesh.material) p.mesh.material.dispose();
                this.particles.splice(i, 1);
                continue;
            }

            // Apply velocity
            p.mesh.position.add(p.velocity.clone().multiplyScalar(deltaTime));

            // Gravity
            if (p.gravity) {
                p.velocity.y -= 10 * deltaTime;
            }

            // Ground collision
            if (p.mesh.position.y < 0.05) {
                p.mesh.position.y = 0.05;
                p.velocity.y *= -0.3;
                p.velocity.x *= 0.8;
                p.velocity.z *= 0.8;
            }

            // Fade out
            if (p.fadeOut && p.mesh.material.opacity !== undefined) {
                p.mesh.material.opacity = p.life / (p.life + deltaTime * 2);
            }

            // Shrink
            if (p.shrink) {
                const scale = p.life / (p.life + deltaTime);
                p.mesh.scale.setScalar(scale);
            }

            // Grow
            if (p.grow) {
                const scale = 1 + (1 - p.life) * (p.growRate || 1);
                p.mesh.scale.setScalar(scale);
            }

            // Spin
            if (p.spin) {
                p.mesh.rotation.x += deltaTime * 5;
                p.mesh.rotation.y += deltaTime * 7;
            }
        }

        // Update projectiles
        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const proj = this.projectiles[i];
            proj.life -= deltaTime;

            if (proj.life <= 0) {
                this.scene.remove(proj.mesh);
                this.projectiles.splice(i, 1);
                continue;
            }

            // Move projectile
            proj.position.add(proj.velocity.clone().multiplyScalar(deltaTime));
            proj.mesh.position.copy(proj.position);

            // Trail particles
            proj.trailTimer -= deltaTime;
            if (proj.trailTimer <= 0) {
                this.createTrailParticle(proj.position.clone(), proj.color);
                proj.trailTimer = 0.03;
            }

            // Update glow shader
            proj.mesh.children.forEach(child => {
                if (child.material && child.material.uniforms && child.material.uniforms.uTime) {
                    child.material.uniforms.uTime.value = time;
                }
            });
        }

        // Update impacts
        for (let i = this.impacts.length - 1; i >= 0; i--) {
            const impact = this.impacts[i];
            impact.life -= deltaTime;

            if (impact.life <= 0) {
                this.scene.remove(impact.ring);
                this.scene.remove(impact.flash);
                this.impacts.splice(i, 1);
                continue;
            }

            const progress = 1 - (impact.life / impact.maxLife);

            // Expand ring
            impact.currentRadius = impact.maxRadius * progress;
            impact.ring.scale.setScalar(impact.currentRadius * 5);
            impact.ring.material.opacity = 1 - progress;

            // Expand and fade flash
            impact.flash.scale.setScalar(1 + progress * 2);
            impact.flash.material.opacity = 1 - progress;
        }

        // Update floating texts
        for (let i = this.texts.length - 1; i >= 0; i--) {
            const t = this.texts[i];
            t.life -= deltaTime;

            if (t.life <= 0) {
                this.scene.remove(t.sprite);
                t.sprite.material.dispose();
                this.texts.splice(i, 1);
                continue;
            }

            t.sprite.position.add(t.velocity.clone().multiplyScalar(deltaTime));
            t.velocity.y *= 0.98; // Slow down
            t.sprite.material.opacity = t.life / t.maxLife;
        }
    }

    // Check projectile collisions
    checkProjectileCollisions(targets) {
        const hits = [];

        for (let i = this.projectiles.length - 1; i >= 0; i--) {
            const proj = this.projectiles[i];

            for (const target of targets) {
                if (target === proj.owner) continue;

                const dist = proj.position.distanceTo(target.position);
                if (dist < 0.8) {
                    hits.push({
                        projectile: proj,
                        target: target,
                        damage: proj.damage
                    });

                    // Create hit effect
                    this.createHitEffect(proj.position.clone());

                    // Remove projectile
                    this.scene.remove(proj.mesh);
                    this.projectiles.splice(i, 1);
                    break;
                }
            }
        }

        return hits;
    }
}

window.EffectsSystem = EffectsSystem;
