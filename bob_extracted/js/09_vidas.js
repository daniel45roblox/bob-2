// ===================================================================
// CORAZONES DE VIDA (interfaz)
// ===================================================================

// Dibuja un corazón de vida en la parte de arriba de la pantalla.
// "i" es la posición del corazón en la fila (0 = el primero, 1 = el
// segundo, etc.), para que no queden todos encimados.
function crearCorazon(i) {
    corazon = createSprite(width * 0.4 + (i * 50), 100);
    corazon.addAnimation("corazon", corazon_img);
    corazon.pause(); // no necesita animarse, solo mostrar el primer cuadro
    vidas.add(corazon);
}
