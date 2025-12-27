// Cartoony Character System
// Creates distinctive, expressive 2.5D characters

class CartoonCharacter {
    constructor(options = {}) {
        this.position = new THREE.Vector3(
            options.x || 0,
            options.y || 0,
            options.z || 0
        );
        this.rotation = 0;
        this.health = options.health || 100;
        this.maxHealth = this.health;
        this.speed = options.speed || 5;
        this.color = options.color || CartoonPalette.heroBlue;
        this.name = options.name || 'Brawler';
        this.scale = options.scale || 1;

        this.velocity = new THREE.Vector3();
        this.isMoving = false;
        this.isAttacking = false;
        this.attackCooldown = 0;
        this.power = 0;
        this.maxPower = 100;

        // Animation state
        this.bobOffset = Math.random() * Math.PI * 2;
        this.squashStretch = 1;
        this.targetSquash = 1;

        this.group = new THREE.Group();
        this.createMesh();
    }

    createMesh() {
        // Main body - rounded cube shape for cartoony feel
        const bodyGeometry = new THREE.SphereGeometry(0.5, 16, 12);
        bodyGeometry.scale(1, 1.2, 0.8);

        const bodyMaterial = createToonMaterial(this.color);
        this.body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        this.body.position.y = 0.8;
        this.body.castShadow = true;

        // Body outline
        const bodyOutline = new THREE.Mesh(
            bodyGeometry,
            createOutlineMaterial(0.04)
        );
        bodyOutline.position.copy(this.body.position);
        this.bodyOutline = bodyOutline;

        // Head - big and expressive (cartoony proportions)
        const headGeometry = new THREE.SphereGeometry(0.45, 16, 12);
        const headMaterial = createToonMaterial(CartoonPalette.skinLight);
        this.head = new THREE.Mesh(headGeometry, headMaterial);
        this.head.position.y = 1.7;
        this.head.castShadow = true;

        // Head outline
        const headOutline = new THREE.Mesh(
            headGeometry,
            createOutlineMaterial(0.035)
        );
        headOutline.position.copy(this.head.position);
        this.headOutline = headOutline;

        // Eyes - big cartoony eyes
        const eyeGeometry = new THREE.SphereGeometry(0.12, 12, 8);
        const eyeWhiteMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const pupilGeometry = new THREE.SphereGeometry(0.06, 8, 6);
        const pupilMaterial = new THREE.MeshBasicMaterial({ color: 0x000000 });

        // Left eye
        this.leftEye = new THREE.Group();
        const leftEyeWhite = new THREE.Mesh(eyeGeometry, eyeWhiteMaterial);
        const leftPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        leftPupil.position.z = 0.08;
        this.leftEye.add(leftEyeWhite);
        this.leftEye.add(leftPupil);
        this.leftEye.position.set(-0.15, 1.75, 0.35);

        // Right eye
        this.rightEye = new THREE.Group();
        const rightEyeWhite = new THREE.Mesh(eyeGeometry, eyeWhiteMaterial);
        const rightPupil = new THREE.Mesh(pupilGeometry, pupilMaterial);
        rightPupil.position.z = 0.08;
        this.rightEye.add(rightEyeWhite);
        this.rightEye.add(rightPupil);
        this.rightEye.position.set(0.15, 1.75, 0.35);

        // Eyebrows for expression
        const eyebrowGeometry = new THREE.BoxGeometry(0.18, 0.04, 0.05);
        const eyebrowMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });

        this.leftEyebrow = new THREE.Mesh(eyebrowGeometry, eyebrowMaterial);
        this.leftEyebrow.position.set(-0.15, 1.92, 0.38);
        this.leftEyebrow.rotation.z = 0.1;

        this.rightEyebrow = new THREE.Mesh(eyebrowGeometry, eyebrowMaterial);
        this.rightEyebrow.position.set(0.15, 1.92, 0.38);
        this.rightEyebrow.rotation.z = -0.1;

        // Mouth
        const mouthGeometry = new THREE.TorusGeometry(0.08, 0.02, 8, 16, Math.PI);
        const mouthMaterial = new THREE.MeshBasicMaterial({ color: 0x333333 });
        this.mouth = new THREE.Mesh(mouthGeometry, mouthMaterial);
        this.mouth.position.set(0, 1.58, 0.4);
        this.mouth.rotation.x = Math.PI;

        // Arms - stubby cartoony arms
        const armGeometry = new THREE.CapsuleGeometry(0.12, 0.3, 8, 8);
        const armMaterial = createToonMaterial(this.color);

        this.leftArm = new THREE.Mesh(armGeometry, armMaterial);
        this.leftArm.position.set(-0.55, 0.9, 0);
        this.leftArm.rotation.z = 0.5;
        this.leftArm.castShadow = true;

        this.rightArm = new THREE.Mesh(armGeometry, armMaterial);
        this.rightArm.position.set(0.55, 0.9, 0);
        this.rightArm.rotation.z = -0.5;
        this.rightArm.castShadow = true;

        // Hands - round cartoon hands
        const handGeometry = new THREE.SphereGeometry(0.12, 8, 6);
        const handMaterial = createToonMaterial(CartoonPalette.skinLight);

        this.leftHand = new THREE.Mesh(handGeometry, handMaterial);
        this.leftHand.position.set(-0.7, 0.7, 0);

        this.rightHand = new THREE.Mesh(handGeometry, handMaterial);
        this.rightHand.position.set(0.7, 0.7, 0);

        // Legs - short stubby legs
        const legGeometry = new THREE.CapsuleGeometry(0.1, 0.25, 8, 8);
        const legMaterial = createToonMaterial(this.color);

        this.leftLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.leftLeg.position.set(-0.2, 0.2, 0);
        this.leftLeg.castShadow = true;

        this.rightLeg = new THREE.Mesh(legGeometry, legMaterial);
        this.rightLeg.position.set(0.2, 0.2, 0);
        this.rightLeg.castShadow = true;

        // Feet - big cartoon feet
        const footGeometry = new THREE.BoxGeometry(0.18, 0.1, 0.28);
        footGeometry.translate(0, 0, 0.05);
        const footMaterial = createToonMaterial(0x333333);

        this.leftFoot = new THREE.Mesh(footGeometry, footMaterial);
        this.leftFoot.position.set(-0.2, 0.05, 0);

        this.rightFoot = new THREE.Mesh(footGeometry, footMaterial);
        this.rightFoot.position.set(0.2, 0.05, 0);

        // Shadow under character
        const shadowGeometry = new THREE.CircleGeometry(0.5, 16);
        const shadowMaterial = new THREE.MeshBasicMaterial({
            color: 0x000000,
            transparent: true,
            opacity: 0.3
        });
        this.shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
        this.shadow.rotation.x = -Math.PI / 2;
        this.shadow.position.y = 0.01;

        // Add all parts to group
        this.group.add(this.body);
        this.group.add(this.bodyOutline);
        this.group.add(this.head);
        this.group.add(this.headOutline);
        this.group.add(this.leftEye);
        this.group.add(this.rightEye);
        this.group.add(this.leftEyebrow);
        this.group.add(this.rightEyebrow);
        this.group.add(this.mouth);
        this.group.add(this.leftArm);
        this.group.add(this.rightArm);
        this.group.add(this.leftHand);
        this.group.add(this.rightHand);
        this.group.add(this.leftLeg);
        this.group.add(this.rightLeg);
        this.group.add(this.leftFoot);
        this.group.add(this.rightFoot);
        this.group.add(this.shadow);

        // Apply initial position and scale
        this.group.position.copy(this.position);
        this.group.scale.setScalar(this.scale);
    }

    update(deltaTime, time) {
        // Idle bobbing animation
        const bob = Math.sin(time * 3 + this.bobOffset) * 0.05;
        this.body.position.y = 0.8 + bob;
        this.head.position.y = 1.7 + bob * 1.2;
        this.headOutline.position.y = 1.7 + bob * 1.2;
        this.bodyOutline.position.y = 0.8 + bob;

        // Eye following (looking forward with slight wobble)
        const eyeWobble = Math.sin(time * 2) * 0.02;
        this.leftEye.position.y = 1.75 + bob * 1.2;
        this.rightEye.position.y = 1.75 + bob * 1.2;

        // Walking animation
        if (this.isMoving) {
            const walkCycle = Math.sin(time * 12);
            this.leftLeg.rotation.x = walkCycle * 0.5;
            this.rightLeg.rotation.x = -walkCycle * 0.5;
            this.leftArm.rotation.x = -walkCycle * 0.3;
            this.rightArm.rotation.x = walkCycle * 0.3;
            this.leftFoot.position.z = Math.max(0, walkCycle * 0.1);
            this.rightFoot.position.z = Math.max(0, -walkCycle * 0.1);

            // Excited eyebrows while moving
            this.leftEyebrow.rotation.z = 0.2;
            this.rightEyebrow.rotation.z = -0.2;
        } else {
            // Return to idle pose
            this.leftLeg.rotation.x *= 0.9;
            this.rightLeg.rotation.x *= 0.9;
            this.leftArm.rotation.x *= 0.9;
            this.rightArm.rotation.x *= 0.9;
            this.leftEyebrow.rotation.z = 0.1;
            this.rightEyebrow.rotation.z = -0.1;
        }

        // Squash and stretch
        this.squashStretch += (this.targetSquash - this.squashStretch) * 0.2;
        this.body.scale.y = this.squashStretch;
        this.body.scale.x = 1 + (1 - this.squashStretch) * 0.5;
        this.body.scale.z = 1 + (1 - this.squashStretch) * 0.5;

        // Update shader time uniforms
        if (this.body.material.uniforms) {
            this.body.material.uniforms.uTime.value = time;
        }
        if (this.head.material.uniforms) {
            this.head.material.uniforms.uTime.value = time;
        }

        // Attack cooldown
        if (this.attackCooldown > 0) {
            this.attackCooldown -= deltaTime;
        }

        // Power regeneration
        if (this.power < this.maxPower) {
            this.power += deltaTime * 10;
        }

        // Apply velocity
        this.position.add(this.velocity.clone().multiplyScalar(deltaTime));
        this.group.position.copy(this.position);

        // Friction
        this.velocity.multiplyScalar(0.9);
    }

    move(direction) {
        this.velocity.add(direction.multiplyScalar(this.speed * 0.1));
        this.isMoving = direction.length() > 0.01;

        if (this.isMoving) {
            // Face movement direction
            this.rotation = Math.atan2(direction.x, direction.z);
            this.group.rotation.y = this.rotation;
        }
    }

    attack(targetPosition) {
        if (this.attackCooldown > 0) return null;

        this.isAttacking = true;
        this.attackCooldown = 0.5;

        // Attack squash animation
        this.targetSquash = 0.7;
        setTimeout(() => {
            this.targetSquash = 1.2;
            setTimeout(() => {
                this.targetSquash = 1;
                this.isAttacking = false;
            }, 100);
        }, 50);

        // Calculate attack direction
        const attackDir = new THREE.Vector3()
            .subVectors(targetPosition, this.position)
            .normalize();

        return {
            origin: this.position.clone().add(new THREE.Vector3(0, 1, 0)),
            direction: attackDir,
            damage: 20,
            owner: this
        };
    }

    superAttack() {
        if (this.power < this.maxPower) return null;

        this.power = 0;
        this.targetSquash = 0.5;

        setTimeout(() => {
            this.targetSquash = 1.5;
            setTimeout(() => {
                this.targetSquash = 1;
            }, 150);
        }, 100);

        return {
            origin: this.position.clone(),
            radius: 3,
            damage: 50,
            owner: this
        };
    }

    takeDamage(amount) {
        this.health -= amount;

        // Flash red
        const originalColor = this.body.material.uniforms.uBaseColor.value.clone();
        this.body.material.uniforms.uBaseColor.value.setHex(0xff0000);

        setTimeout(() => {
            this.body.material.uniforms.uBaseColor.value.copy(originalColor);
        }, 100);

        // Hurt squash
        this.targetSquash = 0.6;
        setTimeout(() => {
            this.targetSquash = 1;
        }, 150);

        return this.health <= 0;
    }

    heal(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
    }
}

// Enemy AI character
class EnemyCharacter extends CartoonCharacter {
    constructor(options = {}) {
        super({
            ...options,
            color: options.color || CartoonPalette.heroRed
        });

        this.target = null;
        this.aiState = 'idle';
        this.stateTimer = 0;
        this.attackRange = 4;
        this.detectRange = 10;
    }

    updateAI(deltaTime, playerPosition) {
        const distToPlayer = this.position.distanceTo(playerPosition);

        this.stateTimer -= deltaTime;

        switch (this.aiState) {
            case 'idle':
                if (distToPlayer < this.detectRange) {
                    this.aiState = 'chase';
                } else if (this.stateTimer <= 0) {
                    // Random wander
                    this.stateTimer = 2 + Math.random() * 2;
                    this.wanderDirection = new THREE.Vector3(
                        Math.random() - 0.5,
                        0,
                        Math.random() - 0.5
                    ).normalize();
                }
                if (this.wanderDirection) {
                    this.move(this.wanderDirection.clone().multiplyScalar(0.3));
                }
                break;

            case 'chase':
                if (distToPlayer > this.detectRange * 1.5) {
                    this.aiState = 'idle';
                } else if (distToPlayer < this.attackRange) {
                    this.aiState = 'attack';
                    this.stateTimer = 0.5;
                } else {
                    // Move toward player
                    const dir = new THREE.Vector3()
                        .subVectors(playerPosition, this.position)
                        .normalize();
                    this.move(dir.multiplyScalar(0.6));
                }
                break;

            case 'attack':
                if (this.stateTimer <= 0) {
                    this.aiState = 'chase';
                }
                // Face player
                const lookDir = new THREE.Vector3()
                    .subVectors(playerPosition, this.position);
                this.rotation = Math.atan2(lookDir.x, lookDir.z);
                this.group.rotation.y = this.rotation;
                break;
        }
    }
}

// Export
window.CartoonCharacter = CartoonCharacter;
window.EnemyCharacter = EnemyCharacter;
