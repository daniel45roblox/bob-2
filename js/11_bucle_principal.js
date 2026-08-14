// ===================================================================
// BUCLE PRINCIPAL DEL JUEGO (draw)
// ===================================================================
// p5.js llama a draw() UNA VEZ POR CADA FRAME (normalmente 60 veces
// por segundo), y ahí es donde pasa "todo": se dibuja el juego, se
// revisan los choques entre sprites, se lee el teclado y se mueve
// cada cosa un poquito. Este archivo se carga AL FINAL en index.html
// porque su función draw() usa funciones definidas en todos los
// demás archivos.
// ===================================================================

function draw() {
    // Cuando el juego arranca, empieza la música (una sola vez)
    if (musica && game_status == 1 && !musica.isPlaying() && noMusic == false) {
        musica.play();
        musica.setVolume(0);
    }

    // Dibuja en pantalla todos los sprites que existen (Bob, enemigos,
    // fondo, balas, etc.) en el orden que indica su "depth"
    drawSprites();

    createEnemies();     // ver 06_enemigos.js
    dibujarVidaBoss();    // ver 07_boss.js
    actualizarBoss(); 
if (pasar_nivel == 1) {
    console.log("Pasamos al nivel 2")
    iniciarNivel2();
    pasar_nivel = 2; // para que esto no se repita cada frame
}


    revisarColisiones();

    if (perdiste == false) {
        controlarJugador(); // ver 04_jugador.js: mueve a Bob según el teclado
    } else {
        // (esta línea no hace nada en realidad: "setVelocityXEach" no
        // es una propiedad que exista en p5play, pero se deja igual
        // que en el código original)
        enemigos_grupo.setVelocityXEach = 0;
    }
}

// Revisa, en cada frame, si algún sprite está "chocando" (collide) o
// "tocando" (overlap) a otro, y llama a la función correspondiente
// cuando eso pasa. Hay que hacer esto cada frame porque p5play no
// avisa solo cuando algo choca: hay que preguntarle todo el tiempo.
function revisarColisiones() {
    enemigos_grupo.collide(suelo, explotar);
    bazooca_grupo.collide(bob, armar);
    bob.collide(suelo, dejardesaltar);
    bob.collide(bordes);
    bob.overlap(enemigos_grupo, destruir);
    bob.overlap(rocas_grupo, daño);
    bob.overlap(rocas_saltarinas, daño);
    balas_grupo.collide(enemigos_grupo, daño_disparo_enemigo);
    bob.collide(islas_grupo, dejardesaltar);
    bob.overlap(btnStart, start);
    bob.overlap(btnSponsor, mostrarSponsors);

    if (boss !== undefined && boss !== null && !boss.removed) {
        balas_grupo.overlap(boss, daño_disparo_boss);
    }
}
