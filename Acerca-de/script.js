if (localStorage.getItem("sesionIniciada") !== "true") {
  localStorage.setItem("rolUsuario", "sin-rol");
}

function actualizarBotonSesion(rutaLogin) {
  const sesionActiva = localStorage.getItem("sesionIniciada") === "true";
  const headerActions = document.querySelector(".header-actions");

  if (!headerActions) return;

  const existente = headerActions.querySelector(".btn-cerrar-sesion");
  if (existente) existente.remove();

  const btnLogin = headerActions.querySelector(".btn-login");
  const btnRegistro = headerActions.querySelector(".btn-gold");

  if (!sesionActiva) {
    if (btnLogin) btnLogin.hidden = false;
    if (btnRegistro) btnRegistro.hidden = false;
    return;
  }

  if (btnLogin) btnLogin.hidden = true;
  if (btnRegistro) btnRegistro.hidden = true;

  const btnCerrar = document.createElement("button");
  btnCerrar.type = "button";
  btnCerrar.className = "btn btn-danger text-nowrap btn-cerrar-sesion";
  btnCerrar.textContent = "Cerrar sesión";

  btnCerrar.addEventListener("click", function () {
    localStorage.removeItem("sesionIniciada");
    localStorage.removeItem("usuarioActivo");
    localStorage.setItem("rolUsuario", "sin-rol");
    window.location.href = rutaLogin;
  });

  headerActions.appendChild(btnCerrar);
}

actualizarBotonSesion("../Login/index.html");