// ===================================================================
// ENEMIGOS NORMALES
// ===================================================================
// Se encarga de hacer aparecer enemigos cada cierto tiempo, decidir
// qué tipo de enemigo es (robot, calculadora, avión...), y qué pasa
// cuando chocan con Bob, con el piso, o cuando "mueren".
// ===================================================================

// Se llama en cada frame. Cada 55 frames (frameCount % 55 == 0) crea
// un enemigo nuevo, en una posición al azar a la derecha de la pantalla.
function createEnemies() {
    if (game_status === 1 && frameCount % 55 == 0) {
        enemigo = createSprite(random(width * 0.85, width * 2.5), height * 0.85, 50, 50);
        enemigo.depth = 2;

    tipo = random(nivel_actual == 1 ? enemigos_lista : enemigos_lista_nivel2); // elige al azar: geometry_rob, calcuROB o avion_rob
        enemigo.scale = 2;
        enemigo.velocityX = random(-5, -10); // se mueve hacia la izquierda
        enemigo.tipo = tipo;

        switch (tipo) {
            case "geometry_rob":
                enemigo.addAnimation("caminar", geometry_rob_img);
                enemigo.addAnimation("morir", rob_morir_img);
                break;

            case "among_us":
                // (tipo sin usar todavía, no está en enemigos_lista)
                break;

            case "calcuROB":
                enemigo.addAnimation("caminar", calcuROB_IMG);
                break;

                case "blaster_rob":
    enemigo.addAnimation("caminar", blaster_img);
    break;

            case "avion_rob":
                // Los aviones son distintos: vuelan más arriba y después aterrizan
                enemigo.addAnimation("caminar", avion_img);
                enemigo.addAnimation("explotar", avion_explosion_img);
                enemigo.y = random(height * 0.4, height * 0.52);
                enemigo.scale = 0.6;
                enemigo.scale = 0.5; // (esta línea sobrescribe la de arriba)
                enemigo.tiempo = 0;
                enemigo.aterrizando = false;
                enemigo.velocityX = random(velocidades_avion);
                if (enemigo.velocityX > 0) {
                    // si le tocó ir hacia la derecha, aparece del lado
                    // izquierdo de la pantalla y se voltea
                    enemigo.x = 0;
                    enemigo.mirrorX(-1);
                }
                break;

            default:
                break;
        }

        enemigos_grupo.add(enemigo);
    }
}

// Qué pasa cuando Bob choca contra un enemigo (overlap = "se tocan")
function destruir(bob, enemigo) {
    if (enemigo.tipo == "avion_rob") {
        // Los aviones siempre hacen daño y explotan al tocar a Bob
        perderVida();
        explotar(enemigo, bob);
    } else if (bob.getAnimationLabel() != "quieto") {
        // Si Bob se está moviendo (caminando/saltando), lo pisa y lo destruye sin daño
        enemigo.destroy();
    } else {
        // Si Bob está quieto, el enemigo le hace daño
        perderVida();
        enemigo.destroy();
    }
}

// Hace que los aviones, después de un rato volando, empiecen a bajar
function aterrizar() {
    enemigos_grupo.forEach(enemigo => {
        if (enemigo.tipo == "avion_rob") {
            enemigo.tiempo = enemigo.tiempo + 1;
            if (!enemigo.aterrizando && enemigo.tiempo >= 130) {
                enemigo.velocityY = random(2, 10);
                enemigo.aterrizando = true;
            }
        }
    });
}

// Cuando un avión toca el piso: se pone en modo "explotando" y
// desaparece solo después de 40 frames
function explotar(enemigo, suelo) {
    if (enemigo.tipo == "avion_rob") {
        enemigo.changeAnimation("explotar");
        enemigo.velocityX = 0;
        enemigo.lifetime = 40;
        enemigo.depth = 10;
        enemigo.explotando = true;
    }
}
