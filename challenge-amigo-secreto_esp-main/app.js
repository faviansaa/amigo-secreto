// Array para almacenar los nombres
const listaDeAmigos = [];

// Función para agregar un nombre
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  if (nombre === "") {
    alert("Por favor, ingresa un nombre válido.");
    return;
  }

  listaDeAmigos.push(nombre);
  mostrarLista();
  input.value = "";
}

// Función para mostrar la lista en pantalla
function mostrarLista() {
  const ul = document.getElementById("listaAmigos");
  ul.innerHTML = "";

  listaDeAmigos.forEach((amigo) => {
    const li = document.createElement("li");
    li.textContent = amigo;
    ul.appendChild(li);
  });
}

// Función para sortear un amigo aleatoriamente
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  if (listaDeAmigos.length === 0) {
    alert("La lista está vacía. Agrega al menos un nombre.");
    return;
  }

  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSorteado = listaDeAmigos[indiceAleatorio];

  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
}
