// CATÁLOGO DE AG CASA. Cada bloque { } es un mueble.
// Para agregar uno: copia un bloque, cambia los datos y pon sus fotos en la carpeta casa/fotos.
// precio: escribe el valor entre comillas, por ejemplo "$ 850". Vacío muestra "Precio por definir".
// Mientras diga true, la tienda avisa que abre pronto y no muestra precios. Para abrirla, cambia a false.
window.PROXIMAMENTE = true;
window.WHATSAPP = "593983317227";
window.PRODUCTOS = [
  { id: "dintel", nombre: "Dintel", tipo: "Muebles de TV", ejemplo: true, precio: "",
    frase: "Mueble de TV bajo con tres puertas y zócalo retirado.",
    texto: "El tablero apoya sobre los costados como un dintel sobre sus muros. El zócalo queda atrás, en sombra, y el mueble parece separarse del piso.",
    ancho: 200, fondo: 45, alto: 50, materiales: "Madera color nogal, zócalo oscuro", acabados: ["Nogal", "Roble oscuro"],
    guarda: "Tres módulos con puerta", combina: ["nivel", "umbral"] },
  { id: "alero", nombre: "Alero", tipo: "Muebles de TV", ejemplo: true, precio: "",
    frase: "Una repisa larga sobre un bloque de piedra y un cajonero.",
    texto: "El tablero sale más allá de sus apoyos, igual que un alero. A un lado guarda; al otro, la piedra sostiene.",
    ancho: 180, fondo: 40, alto: 31, materiales: "Madera color nogal y piedra clara", acabados: ["Nogal", "Roble oscuro"],
    guarda: "Dos cajones", combina: ["cota", "plano"] },
  { id: "nivel", nombre: "Nivel", tipo: "Mesas de centro", ejemplo: true, precio: "",
    frase: "Dos mesas redondas a distinta altura, una de madera y una de piedra.",
    texto: "Se usan juntas, una sobre el borde de la otra, o separadas cuando llega gente. Cada una se sostiene en una sola base.",
    ancho: 124, fondo: 98, alto: 42, materiales: "Madera color nogal y piedra clara", acabados: ["Nogal y piedra", "Todo nogal"],
    guarda: "Sin almacenamiento", combina: ["dintel", "plano"] },
  { id: "cota", nombre: "Cota", tipo: "Mesas de centro", ejemplo: true, precio: "",
    frase: "Mesa rectangular con una repisa de piedra entre sus dos apoyos.",
    texto: "Arriba queda libre para el día a día. Abajo, la repisa recibe libros y revistas.",
    ancho: 120, fondo: 70, alto: 34.5, materiales: "Madera color nogal y piedra clara", acabados: ["Nogal", "Roble oscuro"],
    guarda: "Repisa inferior", combina: ["alero", "umbral"] },
  { id: "umbral", nombre: "Umbral", tipo: "Consolas", ejemplo: true, precio: "",
    frase: "Consola de entrada en forma de pórtico, con dos cajones.",
    texto: "Lo primero que se ve al entrar y lo último que se toca al salir: llaves, correo y nada más a la vista.",
    ancho: 130, fondo: 35, alto: 80, materiales: "Madera color nogal", acabados: ["Nogal", "Roble oscuro"],
    guarda: "Dos cajones", combina: ["plano", "dintel"] },
  { id: "plano", nombre: "Plano", tipo: "Consolas", ejemplo: true, precio: "",
    frase: "Tablero de piedra sobre dos columnas de madera.",
    texto: "Una línea clara y delgada sobre dos cilindros. Funciona en un recibidor o detrás de un sofá.",
    ancho: 110, fondo: 32, alto: 78, materiales: "Piedra clara y madera color nogal", acabados: ["Nogal", "Roble oscuro"],
    guarda: "Repisa inferior", combina: ["umbral", "nivel"] }
];
