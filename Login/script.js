// Icono de ojo
function activarOjo(idBoton, idCampo) {
  const boton = document.getElementById(idBoton);
  const campo = document.getElementById(idCampo);
  const icono = boton.querySelector('i');

  boton.addEventListener('click', function () {
    const visible = campo.type === 'text';

    icono.classList.toggle('bi-eye');
    icono.classList.toggle('bi-eye-slash');

    campo.type = visible ? 'password' : 'text';
    boton.setAttribute('aria-label', visible ? 'Mostrar contraseña' : 'Ocultar contraseña');
  });
}

// Apartados
const loginForm = document.getElementById('login-form');
const emailInput = document.getElementById('log-email');
const passwordInput = document.getElementById('log-password');

activarOjo('btnVerContrasena', 'log-password');

// Validacion
const valCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Al escribir se limpia el error anterior
[emailInput, passwordInput].forEach(function (campo) {
  campo.addEventListener('input', function () {
    campo.setCustomValidity('');
  });
});

function validarCampo(campo, esValido, mensaje) {
  campo.setCustomValidity(esValido ? '' : mensaje);

  const feedback = campo.parentElement.querySelector('.invalid-feedback');
  if (feedback && !esValido) {
    feedback.textContent = mensaje;
  }
}

// Envio del formulario
loginForm.addEventListener('submit', function (e) {
  e.preventDefault();
  loginForm.classList.add('was-validated');

  const usuario = emailInput.value.trim();
  const clave = passwordInput.value;

  const esUsuarioBase = usuario === 'admin' || usuario === 'cliente';

  validarCampo(
    emailInput,
    esUsuarioBase || valCorreo.test(usuario),
    usuario === ''
      ? 'Ingresa tu usuario o correo.'
      : 'Ingresa un usuario válido (admin o cliente) o un correo.'
  );

  validarCampo(
    passwordInput,
    clave !== '',
    'Ingresa tu contraseña.'
  );

  if (!loginForm.checkValidity()) return;

  //  Verificar usuarios predefinidos
  if (usuario === 'admin' && clave === '1234') {
    localStorage.setItem('sesionIniciada', 'true');
    localStorage.setItem('usuarioActivo', 'admin');
    localStorage.setItem('rolUsuario', 'admin');
    alert('Sesión iniciada como administrador.');
    window.location.href = '../index.html';
    return;
  }

  if (usuario === 'cliente' && clave === '4321') {
    localStorage.setItem('sesionIniciada', 'true');
    localStorage.setItem('usuarioActivo', 'cliente');
    localStorage.setItem('rolUsuario', 'cliente');
    alert('Sesión iniciada como cliente.');
    window.location.href = '../index.html';
    return;
  }

  //  Verificar cuenta creada desde Registro
  const usuarioGuardado = JSON.parse(localStorage.getItem('usuarioRegistrado') || 'null');
  if (
    usuarioGuardado &&
    usuarioGuardado.correo === usuario &&
    usuarioGuardado.password === clave
  ) {
    localStorage.setItem('sesionIniciada', 'true');
    localStorage.setItem('usuarioActivo', usuarioGuardado.correo);
    localStorage.setItem('rolUsuario', 'cliente');
    alert('Inicio de sesión exitoso.');
    window.location.href = '../index.html';
    return;
  }

  alert('Usuario o contraseña incorrectos.');
});