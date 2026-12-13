// ===================================================================
// EL JUGADOR (Bob)
// ===================================================================
// Todo lo que tiene que ver con controlar a Bob: leer el teclado,
// hacerlo caminar/saltar/atacar, quitarle vida cuando lo golpean,
// y lo que pasa cuando aterriza sobre el piso o una isla.
// ===================================================================

// Se llama en cada frame desde el draw() principal (ver
// 07_bucle_principal.js) SOLO cuando el jugador todavía no ha perdido.
// Lee las teclas que están presionadas y mueve/anima a Bob según
// corresponda.
function controlarJugador() {
    bob.velocityY = 5; // "gravedad": empuja a Bob hacia abajo todo el tiempo

    // --- Flecha izquierda: caminar hacia la izquierda ---
    if (keyDown(LEFT_ARROW)) {
        bob.x = bob.x - 5;
        if (!bob.saltando) {
            bob.changeAnimation("correr");
            bob.mirrorX(-1); // voltea el sprite para que mire a la izquierda
        }
    }

    // --- Flecha derecha: caminar hacia la derecha ---
    if (keyDown(RIGHT_ARROW)) {
        tiempoTranscurrido++; // cuenta el tiempo caminando (activa al jefe más adelante)

        if (game_status == 1 && bob.x >= limiteMovimiento) {
            // Bob ya llegó al límite de la pantalla: en vez de seguir
            // moviendo a Bob, movemos el ESCENARIO hacia atrás para dar
            // la sensación de que Bob sigue avanzando
            moverEscena(fondos);
            moverEscena(arbustos);
            moverExplosiones();

            enemigos_grupo.forEach(enemigo => {
                if (enemigo.tipo != "avion_rob" && enemigo.velocityX < 0) {
                    enemigo.velocityX = random(-10, -15);
                }
            });
        } else {
            // Todavía no llega al límite: se mueve normalmente Bob
            bob.x = bob.x + 5.5;
            enemigos_grupo.forEach(enemigo => {
                if (enemigo.tipo != "avion_rob" && enemigo.velocityX < 0) {
                    enemigo.velocityX = random(-5, -10);
                }
            });
        }

        if (!bob.saltando) {
            bob.changeAnimation("correr");
            bob.mirrorX(1); // voltea el sprite para que mire a la derecha
        }
    }

    // --- Barra espaciadora (código 32): saltar ---
    // keyWentDown solo es true en el frame exacto en que se presiona la
    // tecla (no se repite mientras se mantiene apretada)
    if (keyWentDown(32) && !bob.saltando) {
        bob.changeAnimation("saltar");
        bob.velocityY = -100; // impulso hacia arriba
        bob.saltando = true;
    }

    // --- Si no se está moviendo ni saltando ni en modo powerup, queda quieto ---
    if (!keyIsDown(LEFT_ARROW) && !keyIsDown(RIGHT_ARROW) && !bob.saltando && !bob.powerup) {
        bob.changeAnimation("quieto");
    }

    // --- Tecla "z": disparar la bazuca (solo si Bob ya la recogió y va a tener cooldown) ---
    if (keyWentDown("z") && bob.powerup && frameCount - recordatorio_de_disparo >=cooldown) {
        bazooca();
        recordatorio_de_disparo = frameCount
        bob.changeAnimation("atacar");
        bob.animation.changeFrame(0);
        bob.atacando = false;
    }

    // Cuando termina la animación de ataque, Bob puede volver a moverse normal
    if (bob.getAnimationLabel() == "atacar" && bob.animation.getFrame() == bob.animation.getLastFrame()) {
        bob.atacando = false;
        
    }

    moverIslas();
    aterrizar();
}

// Se ejecuta cuando Bob toca el suelo o una isla: deja de estar "saltando"
function dejardesaltar(bob, suelo) {
    if (!bob.atacando) {
        bob.changeAnimation("quieto");
    }
    bob.saltando = false;
}

// Le quita media vida (medio corazón) a Bob. Se llama cuando lo toca
// un enemigo o una roca del jefe.
function perderVida() {
    corazones = corazones - 0.5;
    if (vidas.length > 0) {
        if (corazones % 1 == 0) {
            // corazones es un número entero: se perdió un corazón completo
            vidas[corazones].destroy();
        } else if (vidas[corazones - 0.5]) {
            // corazones quedó "a la mitad": mostramos el corazón partido
            vidas[corazones - 0.5].animation.changeFrame(1);
        }

        if (vidas.length == 0) {
            // Ya no quedan corazones: game over
            bob.changeAnimation("gameover");
            bob.scale = 2;
            bob.lifetime = 45; // el sprite de Bob desaparece solo después de 45 frames
            if (musica) musica.stop();
            noMusic = true;
            perdiste = true;
        }
    }
}

// Cuando una roca del jefe golpea a Bob: pierde vida y la roca desaparece
function daño(bob, roca) {
    perderVida();
    roca.remove();
}
