// ===================================================================
// VARIABLES GLOBALES
// ===================================================================
// Aquí guardamos todos los "datos" del juego que varias partes del
// código necesitan usar: cuánta vida tiene Bob, si la música está
// sonando, en qué momento aparece el jefe (boss), etc.
//
// Estas variables se llaman "globales" porque no viven adentro de
// ninguna función: viven en todo el archivo, así que cualquier
// función (en cualquiera de los otros archivos .js) puede leerlas
// o cambiarlas. Por eso este archivo se carga PRIMERO en index.html.
// ===================================================================

// --- Vida y "balas" (nota: estas dos no se usan en ningún otro lugar
// del código; puede que hayan quedado de una versión anterior del juego) ---
var vida = 1;
var balas = 30;

// game_status controla en qué "pantalla" está el juego:
// 0 = estamos en el menú principal, 1 = ya estamos jugando
var game_status = 0;

// Lista con los nombres de los enemigos que pueden aparecer.
// random(enemigos_lista) elige uno al azar de esta lista.
var enemigos_lista = ["geometry_rob", "calcuROB", "avion_rob"];

// Cuántos corazones de vida tiene Bob al empezar (3 corazones completos)
var corazones = 3;

// Velocidades posibles para los aviones enemigos (algunas negativas =
// van hacia la izquierda, otras positivas = van hacia la derecha)
var velocidades_avion = [-10, -7, -5, -3, 4, 6, 8, 10, 12];

// Para que la música no se reinicie sola una vez el jugador pierde
var noMusic = false;

// true cuando Bob se queda sin corazones (game over)
var perdiste = false;

// Listas de "sprites" (imágenes) del fondo del bosque y de los
// arbustos. Usamos dos copias de cada imagen para poder moverlas y
// hacer que el fondo parezca infinito (una entra justo cuando la
// otra sale de la pantalla).
var fondos = [];
var arbustos = [];
var arrayFondo = [];

// Qué tan rápido se mueve el escenario hacia la izquierda cuando Bob camina
var scrollSpeed = 5;

// Cuenta cuántos "cuadros" (frames) lleva Bob caminando hacia la
// derecha. Cuando llega a 1000, aparece el jefe.
var tiempoTranscurrido = 0;

// --- Todo lo relacionado con el jefe (boss) ---
var bossActivo = false;       // true en cuanto empieza a aparecer el jefe
var bossEnPantalla = false;   // true cuando el jefe ya llegó a su posición final
var escenarioDetenido = false; // true mientras el fondo deja de moverse (pelea de jefe)
var bazoocaEnPantalla = false; // true cuando ya apareció el arma que Bob puede recoger
var limiteMovimiento = 0;      // desde qué punto de la pantalla empieza a moverse el fondo en vez de Bob

var bossVidaMax = 20;         // vida máxima del jefe
var bossVida = bossVidaMax;   // vida actual del jefe (baja cuando le disparan)
var bossBarraX = 50;          // posición X de la barra de vida del jefe en la pantalla
var bossBarraY = 30;          // posición Y de la barra de vida del jefe en la pantalla
var bossBarraAncho = 400;     // ancho de la barra de vida
var bossBarraAlto = 20;       // alto de la barra de vida
var bossDaño = 0.5;             // cuánta vida le quita cada disparo al jefe
var boss = null;              // aquí se guarda el sprite del jefe una vez se crea

var tiempoDisparoBoss = 0;        // contador para saber cuándo el jefe dispara de nuevo
var intervaloDisparoBoss = 120;   // cada cuántos frames dispara el jefe (piedras)

// Cuando esto vale 1, significa que el jefe fue derrotado y se
// podría pasar al siguiente nivel
var pasar_nivel = 0;

// Referencia al objeto de música (null si no se cargó ningún archivo)
var musica = null;

var nivel_actual = 1;

var enemigos_lista_nivel2 = ["blaster_rob"];

var cooldown = 60

var recordatorio_de_disparo = -1