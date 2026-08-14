// ===================================================================
// ARMAS Y PROYECTILES DE BOB
// ===================================================================
// La "bazuca" que Bob puede recoger frente al jefe, y las balas que
// dispara con ella.
// ===================================================================

// Crea una bala que sale desde Bob, hacia el lado al que está mirando
function bazooca() {
    bala = createSprite(bob.x, bob.y, -20, 20, 5);
    if (bob.mirrorX() === 1) {
        bala.velocity.x = 20; // Bob mira a la derecha: la bala va a la derecha
    } else {
        bala.velocity.x = -20; // Bob mira a la izquierda: la bala va a la izquierda
    }
    bala.lifetime = 60;
    balas_grupo.add(bala);
}

// Cuando Bob toca el sprite de la bazuca en el piso: la recoge
// (desaparece del suelo y Bob queda en modo "powerup")
function armar(bazooca, bob) {
    bazooca.destroy();
    bob.powerup = true;
}

// Cuando una bala de Bob toca a un enemigo normal: ambos desaparecen
function daño_disparo_enemigo(bala, enemigo) {
    bala.destroy();
    enemigo.destroy();
}
