// ===================================================================
// EL ESCENARIO (fondo que se mueve)
// ===================================================================
// Estas funciones se encargan de mover el fondo, los arbustos y las
// explosiones hacia la izquierda para simular que Bob avanza, y de
// reciclar las piezas del fondo para que el escenario parezca
// infinito sin tener que dibujar miles de imágenes.
// ===================================================================

// Mueve un arreglo de sprites (por ejemplo "fondos" o "arbustos") hacia
// la izquierda. Cuando la primera pieza sale completamente de la
// pantalla, la manda al final de la fila para que se pueda reutilizar.
function moverEscena(objeto) {
    if (escenarioDetenido) return; // no se mueve nada durante la pelea con el jefe
    if (objeto.length < 2) return; // se necesitan al menos 2 piezas para reciclar

    objeto.forEach(f => (f.position.x -= scrollSpeed));

    primero = objeto[0];
    segundo = objeto[1];
    if (primero.position.x <= -width / 2) {
        // La primera pieza ya salió de la pantalla: la ponemos justo
        // después de la segunda, y la pasamos al final de la lista
        primero.position.x = segundo.position.x + width;
        objeto.push(objeto.shift());
    }
}

// Mueve las explosiones de los aviones enemigos junto con el escenario
function moverExplosiones() {
    if (!escenarioDetenido) {
        enemigos_grupo.forEach(enemy => {
            if (enemy.explotando) {
                enemy.position.x -= scrollSpeed;
            }
        });
    }
}

// Reservado para mover las islas junto con el escenario (todavía no
// implementado del todo)
function moverIslas() {
    islas_grupo.forEach(isla => {
        // isla.x = escena2.x - isla.distancia
    });
}

function reiniciarvariables() {
    if (pasar_nivel == 1) {
        corazones = 3;
        balas = 30;
        tiempoTranscurrido = 0;
        bazoocaEnPantalla = false;
        bossVidaMax = 20;
    }
}