// ===================================================================
// MENÚ PRINCIPAL Y PANTALLAS DE INFORMACIÓN
// ===================================================================

// Crea el menú principal: un <div> de HTML con el título del juego,
// y dos sprites que funcionan como botones ("Start" y "Sponsor")
function crearMenuPrincipal() {
    menu = createDiv();
    menu.center();
    menu.id("menu");

    title = createImg("./sprites/title.png");

    btnStart = createSprite(width * 0.3, height * 0.80 - 150);
    btnStart.addImage(btnStartImg);

    btnSponsor = createSprite(width * 0.7, height * 0.8 - 150);
    btnSponsor.addImage(btnSponsorImg);

    title.parent("menu"); // pone la imagen del título dentro del div del menú
}

// Se llama cuando Bob toca el botón de "Start": esconde el menú y
// arranca el juego de verdad
function start() {
    menu.hide();
    btnStart.destroy();
    btnSponsor.destroy();
    game_status = 1;
}

// Se llama cuando Bob toca el botón de "Sponsor": esconde el menú y
// muestra la información de los patrocinadores
function mostrarSponsors() {
    menu.hide();
    document.getElementById("info").style.display = "block";
}

// Cierra la pantalla de información y vuelve a mostrar el menú
function cerrarCreditos() {
    menu.show();
    document.getElementById("info").style.display = "none";
}
