// ===================================================================
// EL JEFE (BOSS) Y SUS ATAQUES
// ===================================================================
// Todo lo relacionado con el jefe: cómo aparece, su barra de vida,
// las rocas que lanza, y qué pasa cuando le disparan.
// ===================================================================

// NOTA para quien siga aprendiendo con este código: más abajo hay
// DOS funciones llamadas "crearBoss". En JavaScript, cuando dos
// funciones tienen el mismo nombre, la SEGUNDA reemplaza a la
// primera. Eso quiere decir que la primera (la que recibe un
// parámetro "tipo") en realidad nunca se usa; la que sí se usa
// es la segunda, la que no recibe parámetros.

// Versión "vieja" de crearBoss (no se usa, ver nota de arriba)
function crearBoss(tipo) {
    switch (tipo) {
        case "tierra":
            boss = createSprite(random(width * 0.4, -100));
            boss.addAnimation("paracaidas", bosstierra_paracaidas);
            boss.addAnimation("caminar", bosstierra_caminando);
            boss.velocityY = 2;
            boss.cayendo = true;
            boss_tierra_grupo.add(boss);
            break;

        default:
            break;
    }
}

// Versión real que se usa: crea al jefe entrando desde la derecha
// de la pantalla, caminando hacia Bob
function crearBoss() {
    boss = createSprite(width + 200, height * 0.6);
    boss.addAnimation("caminar", bosstierra_caminando);
    boss.scale = 4.5;
    boss.velocityX = -3; // camina hacia la izquierda
    boss.depth = 2;
}

// Se llama en cada frame desde el draw() principal. Controla todo lo
// que pasa mientras el jefe está en pantalla: cuándo deja de
// caminar, cuándo aparece la bazuca para recoger, y cuándo dispara.
function actualizarBoss() {
    // Cuando Bob lleva suficiente tiempo caminando y el jefe todavía
    // no ha aparecido, lo creamos
    if (tiempoTranscurrido > 1000 && !bossActivo) {
        bossActivo = true;
        crearBoss();
    }

    if (bossActivo && boss && bossVida > 0) {
        // El jefe deja de caminar en cuanto llega a su posición final
        if (boss.position.x <= width - boss.width / 2 && !bossEnPantalla) {
            boss.velocity.x = 0;
            bossEnPantalla = true;
        }

        if (bossEnPantalla) {
            // El escenario se detiene por completo mientras se pelea con el jefe
            fondos.forEach(f => f.velocity.x = 0);
            arbustos.forEach(a => a.velocity.x = 0);
            islas_grupo.forEach(i => i.velocity.x = 0);
            escenarioDetenido = true;
            limiteMovimiento = width * 0.6;

            // La primera vez que el jefe está en pantalla, aparece la
            // bazuca que Bob puede recoger para poder atacarlo
            if (!bazoocaEnPantalla) {
                bazoocaEnPantalla = true;
                baz = createSprite(width * 0.3, height * 0.93);
                baz.addImage(aceituna);
                baz.depth = 5;
                baz.scale = 3;
                bazooca_grupo.add(baz);
            }

            if (!perdiste) {
                // Cada cierto número de frames, el jefe ataca: al azar
                // lanza una roca normal o una roca "saltarina" (que rebota)
                tiempoDisparoBoss++;
                if (tiempoDisparoBoss >= intervaloDisparoBoss) {
                    if (random() < 0.5) {
                        rocaBoss();
                    } else {
                        dispararRocaSaltarina();
                    }
                    tiempoDisparoBoss = 0;
                }
                aplicarGravedadRoca();
                aplicarGravedadRocasSaltarinas();
            }
        } else {
            escenarioDetenido = false;
        }
    }
}

// Cuando el jefe de tierra termina de caer en paracaídas y toca el
// suelo, cambia a su animación de caminar
function aterrizar_boss() {
    boss_tierra_grupo.forEach(element => {
        if (element.cayendo == true && element.isTouching(suelo)) {
            element.cayendo = false;
            element.changeAnimation();
        }
    });
}

// Dibuja la barra de vida del jefe en la parte de arriba de la
// pantalla (como en muchos juegos de peleas contra jefes)
function dibujarVidaBoss() {
    if (!bossActivo || !bossEnPantalla || !boss) return;

    push(); // guarda el "estilo de dibujo" actual para no afectar el resto del juego
    noStroke();

    // Fondo gris de la barra (representa la vida que ya se perdió)
    fill(100);
    rect(bossBarraX, bossBarraY, bossBarraAncho, bossBarraAlto);

    // map() convierte la vida actual del jefe (de 0 a bossVidaMax) en
    // un ancho de pixeles (de 0 a bossBarraAncho)
    let anchoVida = map(bossVida, 0, bossVidaMax, 0, bossBarraAncho);

    // El color de la barra cambia según cuánta vida le queda al jefe
    if (bossVida > bossVidaMax * 0.5) fill("green");
    else if (bossVida > bossVidaMax * 0.25) fill("orange");
    else fill("red");

    rect(bossBarraX, bossBarraY, anchoVida, bossBarraAlto);

    // Borde negro alrededor de toda la barra
    noFill();
    stroke("black");
    rect(bossBarraX, bossBarraY, bossBarraAncho, bossBarraAlto);

    pop(); // vuelve al estilo de dibujo de antes
}

// Cuando una bala de Bob toca al jefe: le quita vida y lo pone rojo
// un instante (como cuando te golpean en muchos videojuegos)
function daño_disparo_boss(bala, boss) {
    bala.destroy();
    bossVida -= bossDaño;
    boss.tint = color(255, 0, 0); // lo tiñe de rojo
    setTimeout(() => {
    if (bossActivo && boss) {
        boss.tint = color(255);
        }
    }, 100);
    if (bossVida <= 0) {
        console.log("El boss ya fue")
        boss.remove();
        boss=null
        bossActivo=false
        bossEnPantalla = false;
        pasar_nivel = 1; // el jefe fue derrotado
    }
}

// Lanza una roca normal desde la posición del jefe
function rocaBoss() {
    if (boss && bossEnPantalla) {
        roca = createSprite(boss.x - boss.width * 0.5, boss.y, 30, 30);
        roca.velocity.x = random(-6, -10);
        roca.velocity.y = random(-8, -50);
        roca.gravedad = random(1, 2); // qué tan rápido cae (cada roca es un poco distinta)
        roca.lifetime = 400; // desaparece sola después de 400 frames
        roca.shapeColor = "gray";
        rocas_grupo.add(roca);
    }
}

// Aplica gravedad a todas las rocas normales del jefe, para que caigan
function aplicarGravedadRoca() {
    rocas_grupo.forEach(roca => {
        roca.velocity.y += roca.gravedad;
    });
}

// Lanza una roca "saltarina", que rebota varias veces contra el suelo
// antes de desaparecer
function dispararRocaSaltarina() {
    if (boss && bossEnPantalla) {
        roca = createSprite(boss.x - boss.width * 0.5, boss.y, 30, 30);
        roca.addAnimation("saltarin", roca_ani);
        roca.velocity.x = random(-5, -8);
        roca.velocity.y = random(-15, -35);
        roca.gravedad = random(1, 2);
        roca.maxRebotes = random(4, 8); // cuántas veces puede rebotar antes de desaparecer
        roca.rebotes = 0;
        roca.lifetime = 600;
        roca.shapeColor = "red";
        roca.scale = 3;
        rocas_saltarinas.add(roca);
    }
}

// Aplica gravedad a las rocas saltarinas y las hace rebotar cuando
// tocan el suelo
function aplicarGravedadRocasSaltarinas() {
    rocas_saltarinas.forEach(roca => {
        roca.velocity.y += roca.gravedad;
        if (roca.collide(suelo)) {
            roca.y -= 50;
            roca.velocity.y *= -0.7; // rebota perdiendo un poco de fuerza
            roca.rebotes++;
            roca.velocity.x *= 0.9; // se va frenando poco a poco
            if (roca.rebotes >= roca.maxRebotes) {
                roca.remove();
            }
        }
    });
}
