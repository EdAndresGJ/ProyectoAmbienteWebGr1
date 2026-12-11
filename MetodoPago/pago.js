// Solo un cliente con un servicio elegido puede estar en esta página
const haySesion = localStorage.getItem('sesionIniciada') === 'true';
const esCliente = haySesion && localStorage.getItem('rolUsuario') === 'cliente';
const servicio = JSON.parse(localStorage.getItem('servicioSeleccionado') || 'null');

if (!esCliente) {

  window.location.replace(haySesion ? '../index.html' : '../Login/index.html');

} else if (!servicio) {

  window.location.replace('../index.html#servicios');

} else {

  document.getElementById('servicio-nombre').textContent =
    servicio.especialidad + ' - ' + servicio.nombre;

  // Verificar si el profesional tiene un precio establecido
  document.getElementById('servicio-precio').textContent =
    servicio.precio == null
      ? 'Consultar precio'
      : '₡' + servicio.precio.toLocaleString('de-DE') +
        (servicio.unidad ? ' / ' + servicio.unidad : '');

}

// Con sesión iniciada se muestra "Cerrar sesión"
if (haySesion) {
  const acciones = document.querySelector('.header-actions');

  acciones.innerHTML = '<button type="button" class="btn btn-danger text-nowrap">Cerrar sesión</button>';

  acciones.firstChild.addEventListener('click', function () {

    ['sesionIniciada', 'usuarioActivo', 'servicioSeleccionado'].forEach(function (clave) {
      localStorage.removeItem(clave);
    });

    localStorage.setItem('rolUsuario', 'sin-rol');

    window.location.href = '../Login/index.html';

  });
}

// Cambiar entre métodos de pago
const metodoBtns = document.querySelectorAll('.metodo-btn');
const formSinpe = document.getElementById('form-sinpe');
const formTarjeta = document.getElementById('form-tarjeta');
const formEfectivo = document.getElementById('form-efectivo');

metodoBtns.forEach(function (btn) {

  btn.addEventListener('click', function () {

    metodoBtns.forEach(function (b) {
      b.classList.remove('active');
    });

    btn.classList.add('active');

    const metodo = btn.getAttribute('data-metodo');

    formSinpe.style.display = 'none';
    formTarjeta.style.display = 'none';
    formEfectivo.style.display = 'none';

    formSinpe.classList.remove('was-validated');
    formTarjeta.classList.remove('was-validated');

    if (metodo === 'sinpe') {

      formSinpe.style.display = 'block';

    } else if (metodo === 'tarjeta') {

      formTarjeta.style.display = 'block';

    } else {

      formEfectivo.style.display = 'block';

    }

  });

});

// Modal de éxito
function mostrarExito(titulo, metodo, mensaje) {

  // Verificar que exista un cliente y un servicio seleccionado
  if (!esCliente || !servicio) return;

  // Evitar confirmar pagos sin un precio establecido
  if (servicio.precio == null) {

    alert('Debes acordar el precio con el profesional antes de confirmar el pago.');

    return;

  }

  // Se guarda la contratación (nunca los datos de la tarjeta)
  const contrataciones = JSON.parse(
    localStorage.getItem('contrataciones') || '[]'
  );

  contrataciones.push(Object.assign({}, servicio, {
    cliente: localStorage.getItem('usuarioActivo'),
    metodo: metodo,
    fecha: new Date().toISOString()
  }));

  localStorage.setItem(
    'contrataciones',
    JSON.stringify(contrataciones)
  );

  localStorage.removeItem('servicioSeleccionado');

  document.getElementById('modal-exito-titulo').textContent = titulo;

  document.getElementById('modal-exito-msg').textContent = mensaje;

  const modal = new bootstrap.Modal(
    document.getElementById('modal-exito')
  );

  modal.show();

}

// Validación SINPE
const telefonoInput = document.getElementById('sinpe-telefono');

// Solo permitir números en el campo teléfono
telefonoInput.addEventListener('input', function () {

  this.value = this.value.replace(/\D/g, '');

});

formSinpe.addEventListener('submit', function (e) {

  e.preventDefault();

  formSinpe.classList.add('was-validated');

  const telefono = telefonoInput.value.trim();

  const nombre = document.getElementById('sinpe-nombre').value.trim();

  const msg = document.getElementById('sinpe-telefono-msg');

  // Validación: exactamente 8 dígitos
  if (telefono.length !== 8) {

    telefonoInput.setCustomValidity('invalido');

    msg.textContent = 'El número debe tener exactamente 8 dígitos.';

  } else {

    telefonoInput.setCustomValidity('');

  }

  if (!formSinpe.checkValidity()) return;

  mostrarExito(
    '¡Pago confirmado!',
    'SINPE Móvil',
    'Pago con SINPE Móvil confirmado. Número: ' + telefono
  );

});

// Validación Tarjeta
const tarjetaNumero = document.getElementById('tarjeta-numero');

// Formatear número de tarjeta con espacios cada 4 dígitos
tarjetaNumero.addEventListener('input', function () {

  let val = this.value.replace(/\D/g, '').substring(0, 16);

  this.value = val.replace(/(.{4})/g, '$1 ').trim();

});

// Formatear vencimiento MM/AA
const tarjetaVence = document.getElementById('tarjeta-vence');

tarjetaVence.addEventListener('input', function () {

  let val = this.value.replace(/\D/g, '').substring(0, 4);

  if (val.length >= 3) {

    val = val.substring(0, 2) + '/' + val.substring(2);

  }

  this.value = val;

});

// Solo números en CVV
document.getElementById('tarjeta-cvv').addEventListener('input', function () {

  this.value = this.value.replace(/\D/g, '');

});

formTarjeta.addEventListener('submit', function (e) {

  e.preventDefault();

  formTarjeta.classList.add('was-validated');

  const numero = tarjetaNumero.value.replace(/\s/g, '');

  const nombre = document.getElementById('tarjeta-nombre').value.trim();

  const vence = tarjetaVence.value.trim();

  const cvv = document.getElementById('tarjeta-cvv').value.trim();

  // Validar 16 dígitos
  if (numero.length !== 16) {

    tarjetaNumero.setCustomValidity('invalido');

  } else {

    tarjetaNumero.setCustomValidity('');

  }

  // Validar formato MM/AA
  const venceRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

  if (!venceRegex.test(vence)) {

    tarjetaVence.setCustomValidity('invalido');

  } else {

    tarjetaVence.setCustomValidity('');

  }

  // Validar CVV 3 dígitos
  if (cvv.length !== 3) {

    document.getElementById('tarjeta-cvv').setCustomValidity('invalido');

  } else {

    document.getElementById('tarjeta-cvv').setCustomValidity('');

  }

  if (!formTarjeta.checkValidity()) return;

  mostrarExito(
    '¡Pago confirmado!',
    'Tarjeta',
    'Pago con tarjeta confirmado. Contratación registrada con éxito.'
  );

});

// Efectivo
document.getElementById('btn-confirmar-efectivo').addEventListener('click', function () {

  mostrarExito(
    '¡Contratación confirmada!',
    'Efectivo',
    'El pago se realiza al profesional al momento del servicio.'
  );

});