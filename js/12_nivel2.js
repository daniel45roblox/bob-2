// Se llama una sola vez, justo cuando el jefe del nivel 1 muere.
function iniciarNivel2() {
    console.log("Estamos en nivel 2")
    nivel_actual = 2;
    corazones=3
    bazoocaEnPantalla=false
    bossVida=bossVidaMax
    bob.powerup=false

    vidas.forEach(corazon => {
        if (corazon && !corazon.removed) {
            corazon.remove();
        }
    });
    for (let i = 0; i < corazones; i++) {
        crearCorazon(i);
    }

    bazooca_grupo.forEach(bazuca => bazuca.remove());
    balas_grupo.forEach(bala => bala.remove());
    fondoNivel2.resize(width, height);
    arbustosImg.invisible = true;
    arbustosImg.height=0;
    // Cambiamos la imagen de las dos piezas de fondo que ya
    // existen (mismo truco de siempre: no creamos sprites
    // nuevos, solo les cambiamos la imagen)
    fondos.forEach(f => {
        f.addImage("nivel2", fondoNivel2);
        f.changeImage("nivel2");
    });
    // El jefe ya no existe: dejamos que el escenario
    // vuelva a moverse
    escenarioDetenido = false;
    limiteMovimiento = width * 0.5;

    // Reiniciamos el contador de tiempo para que el
    // nivel 2 dure lo suyo
    tiempoTranscurrido = 0;
    reiniciarvariables ()
}