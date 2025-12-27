// Main Game Controller
// 2.5D Cartoony Brawl Arena Game

class BrawlGame {
    constructor() {
        this.container = document.getElementById('game-container');
        this.loadingScreen = document.getElementById('loading');

        // Game state
        this.score = 0;
        this.isRunning = false;
        this.isPaused = false;

        // Input state
        this.keys = {};
        this.mouse = { x: 0, y: 0, down: false };

        // Time tracking
        this.clock = new THREE.Clock();
        this.time = 0;

        this.init();
    }

    async init() {
        await this.setupScene();
        this.setupCamera();
        this.setupRenderer();
        this.createWorld();
        this.createPlayer();
        this.createEnemies();
        this.setupEffects();
        this.setupControls();
        this.setupUI();

        // Hide loading screen
        setTimeout(() => {
            this.loadingScreen.style.opacity = '0';
            setTimeout(() => {
                this.loadingScreen.style.display = 'none';
            }, 500);
        }, 1000);

        // Start game loop
        this.isRunning = true;
        this.animate();
    }

    async setupScene() {
        this.scene = new THREE.Scene();

        // Sky gradient background
        const skyColor = new THREE.Color(0x87ceeb);
        const groundColor = new THREE.Color(0x98d8c8);
        this.scene.background = skyColor;

        // Optional fog for depth
        this.scene.fog = new THREE.Fog(0x87ceeb, 30, 60);
    }

    setupCamera() {
        // Isometric-style camera for 2.5D look
        const aspect = window.innerWidth / window.innerHeight;
        const frustumSize = 15;

        this.camera = new THREE.OrthographicCamera(
            frustumSize * aspect / -2,
            frustumSize * aspect / 2,
            frustumSize / 2,
            frustumSize / -2,
            0.1,
            100
        );

        // Isometric angle
        this.camera.position.set(15, 20, 15);
        this.camera.lookAt(0, 0, 0);
        this.camera.zoom = 1;
        this.camera.updateProjectionMatrix();

        // Store for smooth camera follow
        this.cameraTarget = new THREE.Vector3();
        this.cameraOffset = new THREE.Vector3(15, 20, 15);
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.2;

        this.container.appendChild(this.renderer.domElement);

        // Handle window resize
        window.addEventListener('resize', () => this.onResize());
    }

    createWorld() {
        this.world = new GameWorld(this.scene);
    }

    createPlayer() {
        this.player = new CartoonCharacter({
            x: 0,
            y: 0,
            z: 0,
            color: CartoonPalette.heroBlue,
            name: 'Hero',
            health: 100,
            speed: 6
        });
        this.scene.add(this.player.group);
    }

    createEnemies() {
        this.enemies = [];

        const enemyConfigs = [
            { color: CartoonPalette.heroRed, x: -8, z: -8 },
            { color: CartoonPalette.heroPurple, x: 8, z: -8 },
            { color: CartoonPalette.heroOrange, x: -8, z: 8 },
            { color: CartoonPalette.heroPink, x: 8, z: 8 },
            { color: CartoonPalette.heroGreen, x: 0, z: 10 }
        ];

        enemyConfigs.forEach(config => {
            const enemy = new EnemyCharacter({
                x: config.x,
                z: config.z,
                color: config.color,
                health: 60,
                speed: 4
            });
            this.enemies.push(enemy);
            this.scene.add(enemy.group);
        });
    }

    setupEffects() {
        this.effects = new EffectsSystem(this.scene);
    }

    setupControls() {
        // Keyboard
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;

            if (e.code === 'Space') {
                this.useSuperPower();
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Mouse
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        document.addEventListener('mousedown', (e) => {
            if (e.button === 0) {
                this.mouse.down = true;
                this.attack();
            }
        });

        document.addEventListener('mouseup', (e) => {
            if (e.button === 0) {
                this.mouse.down = false;
            }
        });

        // Prevent context menu
        document.addEventListener('contextmenu', (e) => e.preventDefault());
    }

    setupUI() {
        this.healthBar = document.getElementById('health-fill');
        this.scoreDisplay = document.getElementById('score-display');
        this.powerBar = document.getElementById('power-fill');
    }

    getMouseWorldPosition() {
        // Raycasting to get mouse position on ground plane
        const raycaster = new THREE.Raycaster();
        raycaster.setFromCamera(new THREE.Vector2(this.mouse.x, this.mouse.y), this.camera);

        const groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
        const intersection = new THREE.Vector3();
        raycaster.ray.intersectPlane(groundPlane, intersection);

        return intersection;
    }

    handleInput(deltaTime) {
        const moveDir = new THREE.Vector3();

        // WASD movement
        if (this.keys['KeyW'] || this.keys['ArrowUp']) moveDir.z -= 1;
        if (this.keys['KeyS'] || this.keys['ArrowDown']) moveDir.z += 1;
        if (this.keys['KeyA'] || this.keys['ArrowLeft']) moveDir.x -= 1;
        if (this.keys['KeyD'] || this.keys['ArrowRight']) moveDir.x += 1;

        if (moveDir.length() > 0) {
            moveDir.normalize();

            // Rotate movement to match camera angle (isometric)
            const angle = Math.PI / 4; // 45 degrees
            const rotatedDir = new THREE.Vector3(
                moveDir.x * Math.cos(angle) - moveDir.z * Math.sin(angle),
                0,
                moveDir.x * Math.sin(angle) + moveDir.z * Math.cos(angle)
            );

            // Check collision before moving
            const newPos = this.player.position.clone().add(
                rotatedDir.clone().multiplyScalar(this.player.speed * deltaTime)
            );

            if (!this.world.checkCollision(newPos, 0.5)) {
                this.player.move(rotatedDir);
            }

            // Create dust puffs occasionally
            if (Math.random() < 0.1) {
                this.effects.createDustPuff(
                    this.player.position.clone().add(new THREE.Vector3(0, 0.1, 0))
                );
            }
        }

        // Keep player in bounds
        const bounds = this.world.worldSize / 2 - 1;
        this.player.position.x = Math.max(-bounds, Math.min(bounds, this.player.position.x));
        this.player.position.z = Math.max(-bounds, Math.min(bounds, this.player.position.z));
    }

    attack() {
        const targetPos = this.getMouseWorldPosition();
        const attack = this.player.attack(targetPos);

        if (attack) {
            // Create projectile
            this.effects.createProjectile(
                attack.origin,
                attack.direction,
                {
                    color: CartoonPalette.electricYellow,
                    damage: attack.damage,
                    owner: this.player,
                    speed: 25
                }
            );
        }
    }

    useSuperPower() {
        const superAttack = this.player.superAttack();

        if (superAttack) {
            // Create explosion effect
            this.effects.createExplosion(superAttack.origin, {
                color: CartoonPalette.electricYellow,
                radius: superAttack.radius
            });

            // Damage enemies in radius
            this.enemies.forEach(enemy => {
                const dist = enemy.position.distanceTo(superAttack.origin);
                if (dist < superAttack.radius) {
                    const killed = enemy.takeDamage(superAttack.damage);
                    this.effects.createFloatingText(
                        enemy.position.clone().add(new THREE.Vector3(0, 2, 0)),
                        '-' + superAttack.damage,
                        CartoonPalette.healthRed
                    );

                    if (killed) {
                        this.onEnemyKilled(enemy);
                    }
                }
            });
        }
    }

    updateCamera() {
        // Smooth camera follow
        this.cameraTarget.lerp(this.player.position, 0.1);

        this.camera.position.x = this.cameraTarget.x + this.cameraOffset.x;
        this.camera.position.y = this.cameraOffset.y;
        this.camera.position.z = this.cameraTarget.z + this.cameraOffset.z;

        this.camera.lookAt(this.cameraTarget);
    }

    updateEnemies(deltaTime) {
        this.enemies.forEach(enemy => {
            if (enemy.health > 0) {
                enemy.updateAI(deltaTime, this.player.position);
                enemy.update(deltaTime, this.time);

                // Enemy attack
                if (enemy.aiState === 'attack' && enemy.attackCooldown <= 0) {
                    const attack = enemy.attack(this.player.position);
                    if (attack) {
                        this.effects.createProjectile(
                            attack.origin,
                            attack.direction,
                            {
                                color: CartoonPalette.fireOrange,
                                damage: attack.damage * 0.5,
                                owner: enemy,
                                speed: 15
                            }
                        );
                    }
                }
            }
        });
    }

    checkCollisions() {
        // Projectile vs characters
        const allTargets = [this.player, ...this.enemies];
        const hits = this.effects.checkProjectileCollisions(allTargets);

        hits.forEach(hit => {
            if (hit.target === this.player) {
                const killed = this.player.takeDamage(hit.damage);
                this.effects.createFloatingText(
                    this.player.position.clone().add(new THREE.Vector3(0, 2, 0)),
                    '-' + Math.round(hit.damage),
                    CartoonPalette.healthRed
                );

                if (killed) {
                    this.gameOver();
                }
            } else {
                const killed = hit.target.takeDamage(hit.damage);
                this.effects.createFloatingText(
                    hit.target.position.clone().add(new THREE.Vector3(0, 2, 0)),
                    '-' + Math.round(hit.damage),
                    CartoonPalette.healthRed
                );

                // Add power on hit
                this.player.power = Math.min(this.player.maxPower, this.player.power + 5);

                if (killed) {
                    this.onEnemyKilled(hit.target);
                }
            }
        });

        // Collectibles
        const collectible = this.world.checkCollectible(this.player.position, 0.8);
        if (collectible) {
            if (collectible.type === 'health') {
                this.player.heal(collectible.value);
                this.effects.createHealEffect(this.player.position.clone());
                this.effects.createFloatingText(
                    this.player.position.clone().add(new THREE.Vector3(0, 2, 0)),
                    '+' + collectible.value,
                    CartoonPalette.healGreen
                );
            } else if (collectible.type === 'power') {
                this.player.power = Math.min(this.player.maxPower, this.player.power + collectible.value);
                this.effects.createPowerEffect(this.player.position.clone());
                this.effects.createFloatingText(
                    this.player.position.clone().add(new THREE.Vector3(0, 2, 0)),
                    '+POWER',
                    CartoonPalette.goldYellow
                );
            }
        }
    }

    onEnemyKilled(enemy) {
        this.score += 100;

        // Remove from scene after death animation
        setTimeout(() => {
            this.scene.remove(enemy.group);

            const index = this.enemies.indexOf(enemy);
            if (index > -1) {
                this.enemies.splice(index, 1);
            }

            // Respawn enemy after delay
            setTimeout(() => {
                this.respawnEnemy();
            }, 3000);
        }, 500);
    }

    respawnEnemy() {
        const colors = [
            CartoonPalette.heroRed,
            CartoonPalette.heroPurple,
            CartoonPalette.heroOrange,
            CartoonPalette.heroPink,
            CartoonPalette.heroGreen
        ];

        const angle = Math.random() * Math.PI * 2;
        const dist = 10 + Math.random() * 5;

        const enemy = new EnemyCharacter({
            x: Math.cos(angle) * dist,
            z: Math.sin(angle) * dist,
            color: colors[Math.floor(Math.random() * colors.length)],
            health: 60 + this.score / 100,
            speed: 4 + this.score / 500
        });

        this.enemies.push(enemy);
        this.scene.add(enemy.group);

        // Spawn effect
        this.effects.createExplosion(enemy.position.clone(), {
            color: CartoonPalette.heroCyan,
            radius: 1
        });
    }

    updateUI() {
        // Health bar
        const healthPercent = (this.player.health / this.player.maxHealth) * 100;
        this.healthBar.style.width = healthPercent + '%';

        // Change color based on health
        if (healthPercent < 25) {
            this.healthBar.style.background = 'linear-gradient(90deg, #c0392b, #e74c3c)';
        } else if (healthPercent < 50) {
            this.healthBar.style.background = 'linear-gradient(90deg, #f39c12, #f1c40f)';
        } else {
            this.healthBar.style.background = 'linear-gradient(90deg, #ff4757, #ff6b81)';
        }

        // Score
        this.scoreDisplay.textContent = 'Score: ' + this.score;

        // Power bar
        const powerPercent = (this.player.power / this.player.maxPower) * 100;
        this.powerBar.style.width = powerPercent + '%';

        if (powerPercent >= 100) {
            this.powerBar.style.background = 'linear-gradient(90deg, #00d2d3, #48dbfb)';
            this.powerBar.style.boxShadow = '0 0 15px #00d2d3';
        } else {
            this.powerBar.style.background = 'linear-gradient(90deg, #ffd700, #ffed4a)';
            this.powerBar.style.boxShadow = 'none';
        }
    }

    gameOver() {
        this.isRunning = false;

        // Show game over
        const gameOver = document.createElement('div');
        gameOver.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 40px 60px;
            border-radius: 20px;
            text-align: center;
            z-index: 1000;
            font-family: 'Segoe UI', sans-serif;
        `;
        gameOver.innerHTML = `
            <h1 style="font-size: 48px; margin-bottom: 20px; color: #ff4757;">GAME OVER</h1>
            <p style="font-size: 24px; margin-bottom: 30px;">Final Score: ${this.score}</p>
            <button onclick="location.reload()" style="
                background: linear-gradient(90deg, #667eea, #764ba2);
                border: none;
                color: white;
                padding: 15px 40px;
                font-size: 20px;
                border-radius: 30px;
                cursor: pointer;
                transition: transform 0.2s;
            " onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'">
                Play Again
            </button>
        `;
        document.body.appendChild(gameOver);
    }

    onResize() {
        const aspect = window.innerWidth / window.innerHeight;
        const frustumSize = 15;

        this.camera.left = frustumSize * aspect / -2;
        this.camera.right = frustumSize * aspect / 2;
        this.camera.top = frustumSize / 2;
        this.camera.bottom = frustumSize / -2;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        if (!this.isRunning) return;

        requestAnimationFrame(() => this.animate());

        const deltaTime = Math.min(this.clock.getDelta(), 0.1);
        this.time += deltaTime;

        // Update game
        this.handleInput(deltaTime);
        this.player.update(deltaTime, this.time);
        this.updateEnemies(deltaTime);
        this.world.update(this.time);
        this.effects.update(deltaTime, this.time);
        this.checkCollisions();
        this.updateCamera();
        this.updateUI();

        // Render
        this.renderer.render(this.scene, this.camera);
    }
}

// Start game when page loads
window.addEventListener('load', () => {
    window.game = new BrawlGame();
});
