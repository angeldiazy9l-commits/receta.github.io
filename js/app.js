let recetas = JSON.parse(localStorage.getItem("recetas")) || [];

// 🔊 Crear sonido UNA sola vez
const sonidoClick = new Audio("../audio/minecraft_click.mp3");

function reproducirSonido() {
  sonidoClick.currentTime = 0;
  sonidoClick.play().catch(error => {
    console.log("Error al reproducir:", error);
  });
}

function guardarReceta() {
  reproducirSonido(); // 🔊 suena al guardar

  const titulo = document.getElementById("titulo").value;
  const ingredientes = document.getElementById("ingredientes").value;
  const preparacion = document.getElementById("preparacion").value;

  const nuevaReceta = {
    titulo,
    ingredientes,
    preparacion
  };

  recetas.push(nuevaReceta);

  localStorage.setItem("recetas", JSON.stringify(recetas));

  mostrarRecetas();
}

function mostrarRecetas() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  recetas.forEach((receta, index) => {
    lista.innerHTML += `
      <div>
        <h3>${receta.titulo}</h3>
        <p><strong>Ingredientes:</strong> ${receta.ingredientes}</p>
        <p><strong>Preparación:</strong> ${receta.preparacion}</p>
        <button onclick="borrarReceta(${index})">Eliminar</button>
        <hr>
      </div>
    `;
  });
}

function borrarReceta(index) {
  reproducirSonido(); // 🔊 suena al eliminar

  recetas.splice(index, 1);
  localStorage.setItem("recetas", JSON.stringify(recetas));
  mostrarRecetas();
}

mostrarRecetas();