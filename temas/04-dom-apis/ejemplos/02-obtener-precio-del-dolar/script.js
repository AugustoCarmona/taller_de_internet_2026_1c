const formulario = document.getElementById("formulario");
const inputFecha = document.getElementById("fecha");
const resultado = document.getElementById("resultado");

function mostrarCotizacion(datos, titulo) {
  resultado.innerHTML = `
    <h2>${titulo}</h2>
    <p><strong>Dólar Oficial:</strong>
       compra $${datos.oficial.value_buy} / venta $${datos.oficial.value_sell}</p>
    <p><strong>Dólar Blue:</strong>
       compra $${datos.blue.value_buy} / venta $${datos.blue.value_sell}</p>
  `;
}

function obtenerUltimaCotizacion() {
  fetch('https://api.bluelytics.com.ar/v2/latest')
      .then((respuesta) => respuesta.json())
      .then((datos) => {
          mostrarCotizacion(datos, 'Última cotización del dolar')
      })
};

function obtenerCotizacionHistorica(fecha) {
  fetch(`https://api.bluelytics.com.ar/v2/historical?day=${fecha}`)
    .then((respuesta) => respuesta.json())
    .then((datos) => {
        mostrarCotizacion(datos, `Cotización del dolar para el día ${fecha}`)
    })
    .catch((e)=> {
      resultado.innerHTML = '<p>Error en la llamada</p>';
      console.log("Hubo un error en la llamada:", e);
    })
};

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  console.log(inputFecha.value);

  inputFecha.value === '' ? alert("Faltó el valor de la fecha.") : obtenerCotizacionHistorica(fecha = inputFecha.value)
});

obtenerUltimaCotizacion();