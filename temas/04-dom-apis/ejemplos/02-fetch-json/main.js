const lista = document.querySelector("#recursos");

fetch("./datos.json")
  .then((respuesta) => respuesta.json())
  .then((recursos) => {
    recursos.forEach((recurso) => {
      const item = document.createElement("li");
      item.textContent = `${recurso.tema}: ${recurso.titulo}`;
      lista.appendChild(item);
    });
  })
  .catch((error) => {
    lista.textContent = "No se pudieron cargar los recursos.";
    console.error(error);
  });
