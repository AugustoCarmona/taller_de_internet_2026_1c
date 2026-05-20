const btnLogin       = document.getElementById("btnLogin");
const btnSalir       = document.getElementById("btnSalir");
const inputUsuario   = document.getElementById("usuario");
const inputPassword  = document.getElementById("password");
const mensaje        = document.getElementById("mensaje");

const zonaLogin      = document.getElementById("zonaLogin");
const zonaBienvenida = document.getElementById("zonaBienvenida");

const nombre = document.getElementById("nombre");
const email  = document.getElementById("email");
const foto   = document.getElementById("foto");

//  Cuando arranca la página, ¿hay un token guardado?
//  Si ya hay token, el usuario ya se logueó antes -> pedimos sus datos.
const tokenGuardado = localStorage.getItem("token");
if (tokenGuardado) {
  obtenerDatosDelUsuario(tokenGuardado);
}


//  Cuando el usuario hace click en "Ingresar", mandamos
//  usuario + password a la API. Si está bien, nos devuelve un token.
btnLogin.addEventListener("click", function () {

  const datos = {
    username: inputUsuario.value,
    password: inputPassword.value
  };

  fetch("https://dummyjson.com/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  })
    .then(function (respuesta) {
      if (!respuesta.ok) {  // error 400 por credenciales inexistentes
        throw new Error("Usuario o contraseña incorrectos");
      }
      return respuesta.json();
    })
    .then(function (data) {
      console.log("Respuesta del login:", data);
      localStorage.setItem("token", data.accessToken);  // guardar al navegador
      mostrarBienvenida(data);
    })
    .catch(function (error) {  // otros errores
      mensaje.textContent = error.message;
    });
});

/*
 * Pedir datos del usuario logueado (endpoint protegido)
 * Mandamos el token en el header "Authorization" para
 * demostrarle a la API que estamos logueados.
 * 
*/
function obtenerDatosDelUsuario(token) {
  fetch("https://dummyjson.com/auth/me", {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token
    }
  })
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("Token inválido o vencido");
      }
      return respuesta.json();
    })
    .then(function (data) {
      mostrarBienvenida(data);
    })
    .catch(function (error) {
      console.log("Error:", error.message);
      localStorage.removeItem("token");  // si el token no sirve, lo borramos y mostramos el login otra vez
    });
}

function mostrarBienvenida(data) {
  zonaLogin.hidden      = true;
  zonaBienvenida.hidden = false;

  nombre.textContent = data.firstName + " " + data.lastName;
  email.textContent  = data.email;
  foto.src           = data.image;
}


//  cerrar sesion
btnSalir.addEventListener("click", function () {
  localStorage.removeItem("token");
  zonaLogin.hidden      = false;
  zonaBienvenida.hidden = true;
  mensaje.textContent   = "";
});