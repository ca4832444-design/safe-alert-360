// ======================
// SAFE ALERT 360 APP.JS PRO
// BOTÓN SOS PRENDE Y APAGA
// ======================

// ----------------------
// NAVEGACIÓN
// ----------------------
function ir(id){
  document.querySelectorAll(".screen").forEach(s=>{
    s.classList.remove("active");
  });

  const pantalla = document.getElementById(id);

  if(pantalla){
    pantalla.classList.add("active");
  }
}

function volver(){
  ir("home");
}

window.ir = ir;
window.volver = volver;

// ----------------------
// ROL
// ----------------------
let rolSeleccionado = "usuario";

function seleccionarRol(el, rol){

  document.querySelectorAll(".rol-card").forEach(card=>{
    card.classList.remove("active");
  });

  if(el){
    el.classList.add("active");
  }

  rolSeleccionado = rol;
}

window.seleccionarRol = seleccionarRol;

// ----------------------
// INICIO
// ----------------------
window.addEventListener("DOMContentLoaded",()=>{

  let usuarios =
  JSON.parse(localStorage.getItem("usuarios")) || [];

  if(usuarios.length > 0){
    ir("login");
  }else{
    ir("registro");
  }

  // DNI SOLO NÚMEROS
  const dni = document.getElementById("dni");
  const loginDni = document.getElementById("loginDni");

  if(dni){
    dni.addEventListener("input",()=>{
      dni.value = dni.value.replace(/\D/g,"").slice(0,8);
    });
  }

  if(loginDni){
    loginDni.addEventListener("input",()=>{
      loginDni.value = loginDni.value.replace(/\D/g,"").slice(0,8);
    });
  }

  // ----------------------
  // REGISTRO
  // ----------------------
  window.registrar = function(){

    let usuarios =
    JSON.parse(localStorage.getItem("usuarios")) || [];

    const dni = document.getElementById("dni").value.trim();
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido")?.value.trim() || "";
    const contacto = document.getElementById("contacto").value.trim();

    const error =
    document.getElementById("errorRegistro");

    error.innerText = "";

    if(!dni || !nombre || !contacto){
      error.innerText = "Completa todos los campos";
      return;
    }

    if(dni.length !== 8){
      error.innerText = "DNI inválido";
      return;
    }

    const existe = usuarios.find(u=>u.dni === dni);

    if(existe){
      error.innerText = "DNI ya registrado";
      return;
    }

    usuarios.push({
      dni,
      nombre,
      apellido,
      contacto,
      rol:rolSeleccionado
    });

    localStorage.setItem(
      "usuarios",
      JSON.stringify(usuarios)
    );

    error.style.color = "#00ff88";
    error.innerText = "Registrado ✔";

    setTimeout(()=>{
      error.innerText = "";
      error.style.color = "#ff6666";
      ir("login");
    },1000);
  };

  // ----------------------
  // LOGIN
  // ----------------------
  window.iniciarSesion = function(){

    const dni =
    document.getElementById("loginDni").value.trim();

    const nombre =
    document.getElementById("loginNombre").value.trim();

    const error =
    document.getElementById("errorLogin");

    error.innerText = "";

    let usuarios =
    JSON.parse(localStorage.getItem("usuarios")) || [];

    const user = usuarios.find(u=>
      u.dni === dni &&
      u.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if(user){

      const mostrar =
      document.getElementById("mostrarRol");

      if(mostrar){
        mostrar.innerText =
        "ROL: " + user.rol.toUpperCase();
      }

      ir("home");

    }else{
      error.innerText = "Datos incorrectos";
    }
  };

  // ----------------------
  // CERRAR SESIÓN
  // ----------------------
  window.cerrarSesion = function(){
    ir("login");
  };

  // ======================
  // BOTÓN SOS PRENDER/APAGAR
  // ======================
  const sos = document.getElementById("sosBtn");
  const contador = document.getElementById("contador");
  const estado = document.getElementById("estado");

  let tiempo = 5;
  let intervalo;
  let activo = false;

  if(sos){

    sos.addEventListener("mousedown", iniciar);
    sos.addEventListener("mouseup", cancelar);

    sos.addEventListener("touchstart", iniciar);
    sos.addEventListener("touchend", cancelar);
  }

  function iniciar(){

    tiempo = 5;

    if(activo){
      estado.innerText = "Apagando...";
    }else{
      estado.innerText = "Activando...";
    }

    contador.innerText = tiempo;

    intervalo = setInterval(()=>{

      tiempo--;
      contador.innerText = tiempo;

      if(tiempo <= 0){

        clearInterval(intervalo);

        if(activo){
          apagarSOS();
        }else{
          activarSOS();
        }
      }

    },1000);
  }

  function cancelar(){

    clearInterval(intervalo);
    contador.innerText = "";

    if(activo){
      estado.innerText = "🟢 ACTIVO";
    }else{
      estado.innerText = "Presiona 5 segundos";
    }
  }

  function activarSOS(){

    activo = true;

    sos.classList.remove("off");
    sos.classList.add("active");

    estado.innerText = "🟢 ACTIVO";
    contador.innerText = "";

    if(navigator.vibrate){
      navigator.vibrate([200,100,200]);
    }

    enviarUbicacion();
  }

  function apagarSOS(){

    activo = false;

    sos.classList.remove("active");
    sos.classList.add("off");

    estado.innerText = "🔴 APAGADO";
    contador.innerText = "";
  }

});

// ----------------------
// UBICACIÓN
// ----------------------
function enviarUbicacion(){

  if(!navigator.geolocation){
    alert("GPS no disponible");
    return;
  }

  navigator.geolocation.getCurrentPosition(pos=>{

    const lat = pos.coords.latitude;
    const lon = pos.coords.longitude;

    const link =
    `https://maps.google.com/?q=${lat},${lon}`;

    alert("Ubicación enviada:\n" + link);

  },()=>{

    alert("No se pudo obtener ubicación");

  });

}