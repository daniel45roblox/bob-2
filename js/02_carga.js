// ===================================================================
// CARGA DE RECURSOS (preload)
// ===================================================================
// p5.js llama automáticamente a la función preload() ANTES que a
// cualquier otra función del juego. Sirve para cargar todas las
// imágenes, animaciones y sonidos, de forma que cuando el juego
// empiece a dibujar (draw), ya estén listos y no se vea "parpadear"
// nada por estar cargando a medias.
//
// loadAnimation(...) recibe una lista de imágenes (los "cuadros" o
// frames) y arma una animación que se reproduce como una película
// pasando de una imagen a la siguiente.
// ===================================================================

function preload() {
    // --- Animaciones de Bob (el personaje que controlamos) ---
    bob_caminando = loadAnimation("./sprites/sprite_00.png", "./sprites/sprite_01.png", "./sprites/sprite_02.png", "./sprites/sprite_03.png", "./sprites/sprite_04.png", "./sprites/sprite_05.png", "./sprites/sprite_06.png", "./sprites/sprite_07.png", "./sprites/sprite_08.png", "./sprites/sprite_09.png", "./sprites/sprite_10.png", "./sprites/sprite_11.png", "./sprites/sprite_12.png", "./sprites/sprite_13.png", "./sprites/sprite_14.png", "./sprites/sprite_15.png", "./sprites/sprite_16.png", "./sprites/sprite_17.png", "./sprites/sprite_18.png", "./sprites/sprite_19.png");
    bob_quieto = loadAnimation("./sprites/sprite_00.png", "./sprites/sprite_01.png", "./sprites/sprite_02.png", "./sprites/sprite_03.png", "./sprites/sprite_04.png", "./sprites/sprite_05.png");
    bob_corre = loadAnimation("./sprites/sprite_18.png", "./sprites/sprite_19.png");
    bob_salta = loadAnimation("./sprites/BOB saltando 0.png", "./sprites/BOB saltando 1.png", "sprites/BOB saltando 2.png", "./sprites/BOB saltando 3.png", "./sprites/BOB saltando 4.png");
    bob_powerup = loadAnimation("sprites/BOBbasucazo_00.png", "sprites/BOBbasucazo_01.png", "sprites/BOBbasucazo_02.png", "sprites/BOBbasucazo_03.png", "sprites/BOBbasucazo_04.png", "sprites/BOBbasucazo_05.png", "sprites/BOBbasucazo_06.png", "sprites/BOBbasucazo_07.png", "sprites/BOBbasucazo_08.png", "sprites/BOBbasucazo_09.png", "sprites/BOBbasucazo_10.png", "sprites/BOBbasucazo_11.png", "sprites/BOBbasucazo_12.png");
    bob_atacando = loadAnimation("sprites/BOBbasucazo_12.png");
    bob_gameover = loadAnimation("./sprites/game oVer00.png", "./sprites/game oVer01.png", "./sprites/game oVer02.png", "./sprites/game oVer03.png", "./sprites/game oVer04.png", "./sprites/game oVer05.png", "./sprites/game oVer06.png", "./sprites/game oVer07.png", "./sprites/game oVer08.png", "./sprites/game oVer09.png", "./sprites/game oVer10.png", "./sprites/game oVer11.png");

    // --- Fondo del escenario ---
    arrayFondo = ['',"backgroundforest.jpg","./sprites/backgroundtree.png"];
    fondo = loadImage("backgroundforest.jpg");
    fondoNivel2 = loadImage("./sprites/backgroundtree.png");
    arbustosImg = loadImage("./sprites/backgroundarbustos.png");

    // --- Animaciones del jefe (boss) ---
    bosstierra_caminando = loadAnimation("./sprites/boss de tierra0.png", "./sprites/boss de tierra1.png");
    bosstierra_paracaidas = loadAnimation("./sprites/boss de tierra 3.00.png", "./sprites/boss de tierra 3.01.png", "./sprites/boss de tierra 3.02.png", "./sprites/boss de tierra 3.03.png", "./sprites/boss de tierra 3.04.png", "./sprites/boss de tierra 3.05.png", "./sprites/boss de tierra 3.06.png");

    // --- Enemigos normales ---
    geometry_rob_img = loadAnimation("./sprites/geometry_rob.png");
    avion_img = loadAnimation("./sprites/avion0.png", "./sprites/avion1.png", "./sprites/avion2.png", "./sprites/avion3.png");
    avion_explosion_img = loadAnimation("./sprites/avion4.png", "./sprites/avion5.png");
    rob_morir_img = loadAnimation("./sprites/muerte de un enemigo0.png", "./sprites/muerte de un enemigo1.png");
    calcuROB_IMG = loadAnimation("./sprites/calcuROB0.png", "./sprites/calcuROB1.png");

    // --- Corazones de vida y curación ---
    corazon_img = loadAnimation("./sprites/corazon0.png", "./sprites/corazon1.png");
    curacion_img = loadAnimation("./sprites/curacion_un_corazon.png");

    // --- Islas / plataformas flotantes ---
    islas_img = loadAnimation("./sprites/isla-1.png");

    // --- Botones del menú principal ---
    btnStartImg = loadImage("./sprites/btnStart.png");
    btnSkinsImg = loadImage("./sprites/btnSkins.png");
    btnSponsorImg = loadImage("./sprites/btnSponsor.png");

    // --- Sonido ---
    //musica = loadSound("musica.mp3");

    // --- Objetos que dispara el jefe ---
    aceituna = loadImage("./sprites/sprite_aceituna.png"); // la "bazuca" que Bob puede recoger
    roca_ani = loadAnimation("./sprites/roca_0.png", "./sprites/roca_1.png"); // roca que rebota

    // Enemigo nuevo del nivel 2: un robot con blaster
blaster_img = loadAnimation("./sprites/blaster_0.png", "./sprites/blaster_1.png", "./sprites/blaster_2.png", "./sprites/blaster_3.png", "./sprites/blaster_4.png", "./sprites/blaster_5.png", "./sprites/blaster_6.png");

// Peligro del nivel 2: charco de lava animado
lava_img = loadAnimation("./sprites/lava0.png", "./sprites/lava1.png", "./sprites/lava2.png");

// Fondo del nivel 2 (por ahora, el mismo bosque —
// lo cambias por una imagen real cuando la tengas)
    fondo = loadImage(arrayFondo[nivel_actual]);
}
