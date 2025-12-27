// Cartoony Game World
// Creates vibrant, stylized environment with 2.5D perspective

class GameWorld {
    constructor(scene) {
        this.scene = scene;
        this.objects = [];
        this.obstacles = [];
        this.collectibles = [];
        this.worldSize = 30;

        this.createGround();
        this.createBoundaryWalls();
        this.createProps();
        this.createLighting();
    }

    createGround() {
        // Main ground - checkered pattern for cartoony feel
        const groundSize = this.worldSize;
        const tileSize = 2;
        const tilesPerSide = groundSize / tileSize;

        const groundGroup = new THREE.Group();

        // Base ground
        const baseGeometry = new THREE.PlaneGeometry(groundSize, groundSize);
        const baseMaterial = new THREE.MeshLambertMaterial({
            color: CartoonPalette.grassGreen
        });
        const baseGround = new THREE.Mesh(baseGeometry, baseMaterial);
        baseGround.rotation.x = -Math.PI / 2;
        baseGround.position.y = -0.01;
        baseGround.receiveShadow = true;
        groundGroup.add(baseGround);

        // Checkered tiles for visual interest
        for (let x = 0; x < tilesPerSide; x++) {
            for (let z = 0; z < tilesPerSide; z++) {
                if ((x + z) % 2 === 0) {
                    const tileGeometry = new THREE.PlaneGeometry(tileSize - 0.1, tileSize - 0.1);
                    const tileMaterial = new THREE.MeshLambertMaterial({
                        color: 0x6ab04c
                    });
                    const tile = new THREE.Mesh(tileGeometry, tileMaterial);
                    tile.rotation.x = -Math.PI / 2;
                    tile.position.set(
                        x * tileSize - groundSize / 2 + tileSize / 2,
                        0,
                        z * tileSize - groundSize / 2 + tileSize / 2
                    );
                    tile.receiveShadow = true;
                    groundGroup.add(tile);
                }
            }
        }

        // Decorative grass tufts
        for (let i = 0; i < 50; i++) {
            const tuft = this.createGrassTuft();
            tuft.position.set(
                (Math.random() - 0.5) * (groundSize - 4),
                0,
                (Math.random() - 0.5) * (groundSize - 4)
            );
            tuft.rotation.y = Math.random() * Math.PI * 2;
            groundGroup.add(tuft);
        }

        this.scene.add(groundGroup);
        this.ground = groundGroup;
    }

    createGrassTuft() {
        const group = new THREE.Group();

        const bladeGeometry = new THREE.ConeGeometry(0.05, 0.3, 4);
        const bladeMaterial = new THREE.MeshLambertMaterial({
            color: 0x27ae60
        });

        for (let i = 0; i < 5; i++) {
            const blade = new THREE.Mesh(bladeGeometry, bladeMaterial);
            blade.position.set(
                (Math.random() - 0.5) * 0.2,
                0.15,
                (Math.random() - 0.5) * 0.2
            );
            blade.rotation.x = (Math.random() - 0.5) * 0.5;
            blade.rotation.z = (Math.random() - 0.5) * 0.5;
            group.add(blade);
        }

        return group;
    }

    createBoundaryWalls() {
        const wallHeight = 2;
        const wallThickness = 1;
        const size = this.worldSize;

        const wallMaterial = createToonMaterial(CartoonPalette.stonegray, 0.05);

        // Create stylized walls with battlements
        const createWall = (width, height, depth) => {
            const group = new THREE.Group();

            // Main wall
            const wallGeom = new THREE.BoxGeometry(width, height, depth);
            const wall = new THREE.Mesh(wallGeom, wallMaterial);
            wall.castShadow = true;
            wall.receiveShadow = true;
            group.add(wall);

            // Outline
            const outline = new THREE.Mesh(wallGeom, createOutlineMaterial(0.04));
            group.add(outline);

            // Battlements
            const battlementCount = Math.floor(width / 1.5);
            for (let i = 0; i < battlementCount; i++) {
                const bGeom = new THREE.BoxGeometry(0.6, 0.5, depth + 0.1);
                const battlement = new THREE.Mesh(bGeom, wallMaterial);
                battlement.position.set(
                    (i - battlementCount / 2 + 0.5) * (width / battlementCount),
                    height / 2 + 0.25,
                    0
                );
                battlement.castShadow = true;
                group.add(battlement);

                const bOutline = new THREE.Mesh(bGeom, createOutlineMaterial(0.03));
                bOutline.position.copy(battlement.position);
                group.add(bOutline);
            }

            return group;
        };

        // North wall
        const northWall = createWall(size, wallHeight, wallThickness);
        northWall.position.set(0, wallHeight / 2, -size / 2);
        this.scene.add(northWall);
        this.obstacles.push({
            position: new THREE.Vector3(0, 0, -size / 2),
            size: new THREE.Vector3(size, wallHeight, wallThickness)
        });

        // South wall
        const southWall = createWall(size, wallHeight, wallThickness);
        southWall.position.set(0, wallHeight / 2, size / 2);
        this.scene.add(southWall);
        this.obstacles.push({
            position: new THREE.Vector3(0, 0, size / 2),
            size: new THREE.Vector3(size, wallHeight, wallThickness)
        });

        // East wall
        const eastWall = createWall(size, wallHeight, wallThickness);
        eastWall.rotation.y = Math.PI / 2;
        eastWall.position.set(size / 2, wallHeight / 2, 0);
        this.scene.add(eastWall);
        this.obstacles.push({
            position: new THREE.Vector3(size / 2, 0, 0),
            size: new THREE.Vector3(wallThickness, wallHeight, size)
        });

        // West wall
        const westWall = createWall(size, wallHeight, wallThickness);
        westWall.rotation.y = Math.PI / 2;
        westWall.position.set(-size / 2, wallHeight / 2, 0);
        this.scene.add(westWall);
        this.obstacles.push({
            position: new THREE.Vector3(-size / 2, 0, 0),
            size: new THREE.Vector3(wallThickness, wallHeight, size)
        });
    }

    createProps() {
        // Create various cartoony props scattered around

        // Rocks
        for (let i = 0; i < 8; i++) {
            const rock = this.createRock();
            const pos = this.getRandomPosition(2);
            rock.position.copy(pos);
            rock.rotation.y = Math.random() * Math.PI * 2;
            this.scene.add(rock);
            this.obstacles.push({
                position: pos,
                radius: 0.8
            });
        }

        // Trees
        for (let i = 0; i < 6; i++) {
            const tree = this.createTree();
            const pos = this.getRandomPosition(3);
            tree.position.copy(pos);
            this.scene.add(tree);
            this.obstacles.push({
                position: pos,
                radius: 0.5
            });
        }

        // Bushes
        for (let i = 0; i < 12; i++) {
            const bush = this.createBush();
            const pos = this.getRandomPosition(1.5);
            bush.position.copy(pos);
            this.scene.add(bush);
        }

        // Crates
        for (let i = 0; i < 5; i++) {
            const crate = this.createCrate();
            const pos = this.getRandomPosition(2);
            crate.position.copy(pos);
            crate.rotation.y = Math.random() * Math.PI * 2;
            this.scene.add(crate);
            this.obstacles.push({
                position: pos,
                radius: 0.6
            });
        }

        // Power-up gems
        for (let i = 0; i < 4; i++) {
            const gem = this.createGem();
            const pos = this.getRandomPosition(1);
            gem.position.copy(pos);
            gem.userData.type = 'power';
            this.scene.add(gem);
            this.collectibles.push({
                mesh: gem,
                position: pos,
                type: 'power',
                value: 25,
                collected: false
            });
        }

        // Health pickups
        for (let i = 0; i < 3; i++) {
            const heart = this.createHeart();
            const pos = this.getRandomPosition(1);
            heart.position.copy(pos);
            this.scene.add(heart);
            this.collectibles.push({
                mesh: heart,
                position: pos,
                type: 'health',
                value: 30,
                collected: false
            });
        }
    }

    getRandomPosition(minDistFromCenter = 0) {
        const maxDist = this.worldSize / 2 - 3;
        let x, z;

        do {
            x = (Math.random() - 0.5) * (this.worldSize - 6);
            z = (Math.random() - 0.5) * (this.worldSize - 6);
        } while (Math.sqrt(x * x + z * z) < minDistFromCenter);

        return new THREE.Vector3(x, 0, z);
    }

    createRock() {
        const group = new THREE.Group();

        // Irregular rock shape using dodecahedron
        const rockGeom = new THREE.DodecahedronGeometry(0.7, 0);
        // Randomize vertices for more natural look
        const positions = rockGeom.attributes.position;
        for (let i = 0; i < positions.count; i++) {
            positions.setXYZ(
                i,
                positions.getX(i) * (0.8 + Math.random() * 0.4),
                positions.getY(i) * (0.6 + Math.random() * 0.4),
                positions.getZ(i) * (0.8 + Math.random() * 0.4)
            );
        }
        rockGeom.computeVertexNormals();

        const rock = new THREE.Mesh(rockGeom, createToonMaterial(0x7f8c8d));
        rock.position.y = 0.4;
        rock.castShadow = true;
        group.add(rock);

        // Outline
        const outline = new THREE.Mesh(rockGeom, createOutlineMaterial(0.04));
        outline.position.copy(rock.position);
        group.add(outline);

        return group;
    }

    createTree() {
        const group = new THREE.Group();

        // Trunk
        const trunkGeom = new THREE.CylinderGeometry(0.15, 0.2, 1.2, 8);
        const trunk = new THREE.Mesh(trunkGeom, createToonMaterial(0x8b4513));
        trunk.position.y = 0.6;
        trunk.castShadow = true;
        group.add(trunk);

        // Trunk outline
        const trunkOutline = new THREE.Mesh(trunkGeom, createOutlineMaterial(0.03));
        trunkOutline.position.copy(trunk.position);
        group.add(trunkOutline);

        // Foliage - stacked spheres for cartoony look
        const foliageMaterial = createToonMaterial(0x27ae60);

        const foliage1 = new THREE.Mesh(
            new THREE.SphereGeometry(0.8, 12, 8),
            foliageMaterial
        );
        foliage1.position.y = 1.5;
        foliage1.scale.y = 0.8;
        foliage1.castShadow = true;
        group.add(foliage1);

        const foliage2 = new THREE.Mesh(
            new THREE.SphereGeometry(0.6, 12, 8),
            foliageMaterial
        );
        foliage2.position.y = 2.1;
        foliage2.castShadow = true;
        group.add(foliage2);

        const foliage3 = new THREE.Mesh(
            new THREE.SphereGeometry(0.4, 12, 8),
            foliageMaterial
        );
        foliage3.position.y = 2.5;
        foliage3.castShadow = true;
        group.add(foliage3);

        // Shadow
        const shadowGeom = new THREE.CircleGeometry(0.8, 16);
        const shadowMat = new THREE.MeshBasicMaterial({
            color: 0x000000,
            transparent: true,
            opacity: 0.3
        });
        const shadow = new THREE.Mesh(shadowGeom, shadowMat);
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = 0.01;
        group.add(shadow);

        return group;
    }

    createBush() {
        const group = new THREE.Group();

        const bushMaterial = createToonMaterial(0x2ecc71);

        // Multiple overlapping spheres
        for (let i = 0; i < 4; i++) {
            const size = 0.3 + Math.random() * 0.2;
            const sphere = new THREE.Mesh(
                new THREE.SphereGeometry(size, 8, 6),
                bushMaterial
            );
            sphere.position.set(
                (Math.random() - 0.5) * 0.4,
                size * 0.8,
                (Math.random() - 0.5) * 0.4
            );
            sphere.castShadow = true;
            group.add(sphere);
        }

        return group;
    }

    createCrate() {
        const group = new THREE.Group();

        const crateGeom = new THREE.BoxGeometry(0.8, 0.8, 0.8);
        const crate = new THREE.Mesh(crateGeom, createToonMaterial(0xd35400));
        crate.position.y = 0.4;
        crate.castShadow = true;
        group.add(crate);

        // Outline
        const outline = new THREE.Mesh(crateGeom, createOutlineMaterial(0.04));
        outline.position.copy(crate.position);
        group.add(outline);

        // Crate details - cross pattern
        const stripGeom = new THREE.BoxGeometry(0.82, 0.1, 0.1);
        const stripMat = new THREE.MeshLambertMaterial({ color: 0x8b4513 });

        const strip1 = new THREE.Mesh(stripGeom, stripMat);
        strip1.position.set(0, 0.4, 0.35);
        group.add(strip1);

        const strip2 = new THREE.Mesh(stripGeom, stripMat);
        strip2.position.set(0, 0.4, -0.35);
        group.add(strip2);

        return group;
    }

    createGem() {
        const group = new THREE.Group();

        // Diamond/gem shape
        const gemGeom = new THREE.OctahedronGeometry(0.3, 0);
        const gemMat = createGlowMaterial(CartoonPalette.electricYellow, 2);

        const gem = new THREE.Mesh(gemGeom, gemMat);
        gem.position.y = 0.8;
        group.add(gem);

        // Inner solid gem
        const innerGemMat = createToonMaterial(CartoonPalette.goldYellow);
        const innerGem = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.2, 0),
            innerGemMat
        );
        innerGem.position.y = 0.8;
        group.add(innerGem);

        // Outline
        const outline = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.22, 0),
            createOutlineMaterial(0.02)
        );
        outline.position.y = 0.8;
        group.add(outline);

        group.userData.floatOffset = Math.random() * Math.PI * 2;

        return group;
    }

    createHeart() {
        const group = new THREE.Group();

        // Heart shape using custom geometry
        const heartShape = new THREE.Shape();
        const x = 0, y = 0;
        heartShape.moveTo(x, y + 0.25);
        heartShape.bezierCurveTo(x, y + 0.25, x - 0.25, y, x - 0.25, y);
        heartShape.bezierCurveTo(x - 0.25, y - 0.25, x, y - 0.35, x, y - 0.35);
        heartShape.bezierCurveTo(x, y - 0.35, x + 0.25, y - 0.25, x + 0.25, y);
        heartShape.bezierCurveTo(x + 0.25, y, x, y + 0.25, x, y + 0.25);

        const extrudeSettings = {
            depth: 0.15,
            bevelEnabled: true,
            bevelSegments: 2,
            steps: 1,
            bevelSize: 0.05,
            bevelThickness: 0.05
        };

        const heartGeom = new THREE.ExtrudeGeometry(heartShape, extrudeSettings);
        const heart = new THREE.Mesh(heartGeom, createToonMaterial(CartoonPalette.healthRed));
        heart.position.y = 0.8;
        heart.rotation.z = Math.PI;
        heart.rotation.y = Math.PI / 2;
        heart.scale.setScalar(1.5);
        group.add(heart);

        // Glow effect
        const glowHeart = new THREE.Mesh(heartGeom, createGlowMaterial(0xff6b6b, 1.5));
        glowHeart.position.copy(heart.position);
        glowHeart.rotation.copy(heart.rotation);
        glowHeart.scale.setScalar(1.6);
        group.add(glowHeart);

        group.userData.floatOffset = Math.random() * Math.PI * 2;

        return group;
    }

    createLighting() {
        // Bright, even lighting for cartoony look

        // Ambient light - strong for flat cartoony feel
        const ambient = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambient);

        // Main directional light (sun)
        const sun = new THREE.DirectionalLight(0xfff5e6, 0.8);
        sun.position.set(10, 15, 10);
        sun.castShadow = true;
        sun.shadow.mapSize.width = 2048;
        sun.shadow.mapSize.height = 2048;
        sun.shadow.camera.near = 0.5;
        sun.shadow.camera.far = 50;
        sun.shadow.camera.left = -20;
        sun.shadow.camera.right = 20;
        sun.shadow.camera.top = 20;
        sun.shadow.camera.bottom = -20;
        sun.shadow.bias = -0.0001;
        this.scene.add(sun);

        // Fill light from opposite side
        const fill = new THREE.DirectionalLight(0x9ec5ff, 0.3);
        fill.position.set(-10, 10, -10);
        this.scene.add(fill);

        // Rim light for extra pop
        const rim = new THREE.DirectionalLight(0xffccaa, 0.2);
        rim.position.set(0, 5, -15);
        this.scene.add(rim);
    }

    update(time) {
        // Animate collectibles
        this.collectibles.forEach(collectible => {
            if (!collectible.collected) {
                // Float animation
                const floatY = 0.8 + Math.sin(time * 3 + collectible.mesh.userData.floatOffset) * 0.2;
                collectible.mesh.children.forEach(child => {
                    if (child.position.y > 0.5) {
                        child.position.y = floatY;
                    }
                });

                // Rotation
                collectible.mesh.rotation.y += 0.02;

                // Update glow shader time
                collectible.mesh.children.forEach(child => {
                    if (child.material && child.material.uniforms && child.material.uniforms.uTime) {
                        child.material.uniforms.uTime.value = time;
                    }
                });
            }
        });
    }

    checkCollision(position, radius = 0.5) {
        for (const obstacle of this.obstacles) {
            if (obstacle.radius) {
                // Circular obstacle
                const dist = position.distanceTo(obstacle.position);
                if (dist < obstacle.radius + radius) {
                    return true;
                }
            } else if (obstacle.size) {
                // Box obstacle
                const halfSize = obstacle.size.clone().multiplyScalar(0.5);
                if (
                    position.x > obstacle.position.x - halfSize.x - radius &&
                    position.x < obstacle.position.x + halfSize.x + radius &&
                    position.z > obstacle.position.z - halfSize.z - radius &&
                    position.z < obstacle.position.z + halfSize.z + radius
                ) {
                    return true;
                }
            }
        }
        return false;
    }

    checkCollectible(position, radius = 0.5) {
        for (const collectible of this.collectibles) {
            if (!collectible.collected) {
                const dist = position.distanceTo(collectible.position);
                if (dist < radius + 0.5) {
                    collectible.collected = true;
                    collectible.mesh.visible = false;
                    return collectible;
                }
            }
        }
        return null;
    }
}

window.GameWorld = GameWorld;
