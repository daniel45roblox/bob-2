// ===================================================================
// CONFIGURACIÓN INICIAL (setup)
// ===================================================================
// p5.js llama a setup() UNA sola vez, justo después de preload(),
// para preparar todo lo que se necesita antes de empezar a jugar:
// crear el lienzo (canvas), poner a Bob en su posición inicial,
// crear los grupos de enemigos, los corazones, las islas, etc.
// ===================================================================

function setup() {
    // Crea el lienzo donde se dibuja todo el juego, del tamaño de la ventana
    createCanvas(windowWidth, windowHeight);

    // Ajusta el tamaño de las imágenes de fondo para que llenen la pantalla
    fondo.resize(width, height);
    arbustosImg.resize(width, height);

    // Creamos DOS copias del fondo y de los arbustos, una al lado de la
    // otra. Así, cuando la primera se sale de la pantalla por la
    // izquierda, la movemos detrás de la segunda y parece un fondo
    // infinito (ver moverEscena() en 06_escenario.js).
    for (let i = 0; i < 2; i++) {
        const x = width * i + width / 2;

        const f = createSprite(x, height / 2);
        f.addImage(fondo);
        f.depth = 1; // depth = "profundidad": entre más bajo, más al fondo se dibuja
        if (i === 1) {
            f.mirrorX(-1); // la segunda copia va espejada para que no se note la unión
        }
        fondos.push(f);

        const a = createSprite(x, height / 2);
        a.addImage(arbustosImg);
        a.depth = 3;
        if (i === 1) {
            a.mirrorX(-1);
        }
        arbustos.push(a);
    }

    // Bordes invisibles en los cuatro lados de la pantalla, para que
    // Bob no se salga del área visible
    bordes = createEdgeSprites();

    // --- Creamos a Bob y le agregamos todas sus animaciones ---
    bob = createSprite(400, height * 0.80);
    bob.saltando = false;
    bob.powerup = false; // true cuando Bob recogió la bazuca
    bob.addAnimation("caminar", bob_caminando);
    bob.addAnimation("correr", bob_corre);
    bob.addAnimation("quieto", bob_quieto);
    bob.addAnimation("saltar", bob_salta);
    bob.addAnimation("powerup", bob_powerup);
    bob.addAnimation("atacar", bob_atacando);
    bob.addAnimation("gameover", bob_gameover);

    // Un sprite invisible que actúa como "el piso" para que Bob no
    // se caiga por la pantalla
    suelo = createSprite(width * 0.5, height * 0.9, width, 10);
    suelo.visible = false;

    bob.debug = 0; // debug = 0 significa que no se dibujan las líneas de colisión
    bob.depth = 2;

    // Prepara los botones de "Start" y "Sponsor" en el menú principal
    crearMenuPrincipal();

    // --- Grupos ---
    // Un Group() en p5play es como una "caja" que agrupa varios sprites
    // parecidos, para poder revisar colisiones o moverlos todos a la vez
    // en lugar de uno por uno.
    boss_tierra_grupo = new Group();
    enemigos_grupo = new Group();
    bazooca_grupo = new Group();
    vidas = new Group();
    balas_grupo = new Group();
    rocas_grupo = new Group();
    rocas_saltarinas = new Group();

    // Dibuja los corazones de vida al principio (uno por cada punto en "corazones")
    for (let i = 0; i < corazones; i++) {
        crearCorazon(i);
    }

    // --- Islas / plataformas flotantes ---
    islas_grupo = new Group();
    for (let num_islas = 0; num_islas <= 4; num_islas++) {
        xrandom = random(width, width * 2);
        plataforma = createSprite(xrandom, random(height * 0.5, height * 0.75));
        plataforma.addAnimation("isla", islas_img);
        plataforma.debug = 0;
        plataforma.depth = 6;
        // setCollider define la forma invisible que se usa para detectar
        // choques: un rectángulo más chico que la imagen completa de la isla
        plataforma.setCollider("rectangle", 0, 30, 100, 30);
        islas_grupo.add(plataforma);
    }

    // A partir de qué posición en X empieza a moverse el fondo (scroll)
    // en lugar de mover a Bob hacia la derecha
    limiteMovimiento = width * 0.5;
}
