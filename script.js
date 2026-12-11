// Si no hay sesión activa, asegurar que el rol sea "sin-rol"
if (localStorage.getItem("sesionIniciada") !== "true") {
  localStorage.setItem("rolUsuario", "sin-rol");
}

function esSinRol() {
  return localStorage.getItem("sesionIniciada") !== "true" ||
    localStorage.getItem("rolUsuario") === "sin-rol";
}

// Datos de ejemplo
const servicios = [
  {
    id: 1,
    nombre: "Carlos M.",
    especialidad: "Jardinería y chapia",
    categorias: ["Chapear", "Jardinería"],
    puntuacion: "4.9",
    resenas: 32,
    descripcion: "Realizo trabajos de chapear, limpieza de terrenos, mantenimiento de jardines y áreas verdes.",
    precio: 15000,
    unidad: "por jornada",
    imagen: "chapear.jpg",
    avatar: "avatar-carlos.jpg"
  },
  {
    id: 2,
    nombre: "Luis R.",
    especialidad: "Pintura en general",
    categorias: ["Pintura", "Pintura de techos"],
    puntuacion: "4.8",
    resenas: 27,
    descripcion: "Pintura de interiores y exteriores, techos, paredes y acabados de calidad.",
    precio: 18000,
    unidad: "por día",
    imagen: "pintura.jpg",
    avatar: "avatar-luis.jpg"
  },
  {
    id: 3,
    nombre: "Andrés G.",
    especialidad: "Pintura de techos",
    categorias: ["Pintura", "Impermeabilización"],
    puntuacion: "4.7",
    resenas: 19,
    descripcion: "Pintura de techos, impermeabilización y mantenimiento en general.",
    precio: 20000,
    unidad: "por día",
    imagen: "viviendas.jpg",
    avatar: "avatar-andres.jpg"
  },
  {
    id: 4,
    nombre: "José A.",
    especialidad: "Plomería",
    categorias: ["Plomería", "Reparaciones"],
    puntuacion: "4.9",
    resenas: 42,
    descripcion: "Instalación y reparación de tuberías, lavamanos, sanitarios y más.",
    precio: 16000,
    unidad: "por servicio",
    imagen: "plomeria.jpg",
    avatar: "avatar-jose.jpg"
  },
  {
    id: 5,
    nombre: "Diego L.",
    especialidad: "Electricidad",
    categorias: ["Electricidad", "Instalaciones"],
    puntuacion: "4.8",
    resenas: 36,
    descripcion: "Instalación y reparación eléctrica, cableado, luminarias y tableros.",
    precio: 17000,
    unidad: "por servicio",
    imagen: "electricidad.jpg",
    avatar: "avatar-diego.jpg"
  },
  {
    id: 6,
    nombre: "María F.",
    especialidad: "Limpieza del hogar",
    categorias: ["Limpieza", "Hogar"],
    puntuacion: "4.9",
    resenas: 21,
    descripcion: "Limpieza profunda y mantenimiento de casas, apartamentos y oficinas.",
    precio: 12000,
    unidad: "por servicio",
    imagen: "limpieza.jpg",
    avatar: "avatar-maria.jpg"
  },
  {
    id: 7,
    nombre: "Ricardo S.",
    especialidad: "Carpintería",
    categorias: ["Carpintería", "Muebles"],
    puntuacion: "4.7",
    resenas: 15,
    descripcion: "Fabricación y reparación de muebles, puertas, repisas y más.",
    precio: 22000,
    unidad: "por servicio",
    imagen: "carpinteria.jpg",
    avatar: "avatar-ricardo.jpg"
  },
  {
    id: 8,
    nombre: "Kevin P.",
    especialidad: "Hombre de mantenimiento",
    categorias: ["Otros", "Mantenimiento"],
    puntuacion: "4.6",
    resenas: 12,
    descripcion: "Pequeñas reparaciones, instalación de repisas, montaje de muebles y más.",
    precio: 14000,
    unidad: "por servicio",
    imagen: "mantenimiento.jpg",
    avatar: "avatar-kevin.jpg"
  }
];

// Imágenes de los servicios según la especialidad del profesional
const imagenesEspecialidades = {
  "Chapear": "chapear.jpg",
  "Pintura": "pintura.jpg",
  "Plomería": "plomeria.jpg",
  "Electricidad": "electricidad.jpg",
  "Limpieza": "limpieza.jpg",
  "Carpintería": "carpinteria.jpg",
  "Jardinería": "chapear.jpg",
  "Otros": "mantenimiento.jpg"
};

// Avatar genérico para profesionales que todavía no tienen fotografía
const avatarGenerico = "data:image/svg+xml," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#e2e8f0"/><circle cx="32" cy="23" r="12" fill="#64748b"/><path d="M10 64v-8a22 22 0 0 1 44 0v8" fill="#64748b"/></svg>'
);

// Evitar que los datos del formulario se interpreten como código HTML
function escaparHTML(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caracter => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caracter]);
}

// Recuperar los profesionales registrados y agregarlos a Inicio y Servicios
const cantidadServiciosIniciales = servicios.length;

function cargarProfesionalesRegistrados() {

  // Eliminar los profesionales cargados anteriormente para evitar duplicados
  servicios.splice(cantidadServiciosIniciales);

  try {

    // Obtener los profesionales almacenados en localStorage
    const profesionalesRegistrados = JSON.parse(
      localStorage.getItem("profesionalesRegistrados") || "[]"
    );

    if (!Array.isArray(profesionalesRegistrados)) return;

    // Agregar cada profesional registrado al arreglo de servicios
    profesionalesRegistrados.forEach(profesional => {

      servicios.push({
        id: profesional.id,
        nombre: profesional.nombre,
        especialidad: profesional.especialidad,
        categorias: [profesional.especialidad],
        descripcion: profesional.descripcion,
        puntuacion: "Nuevo",
        resenas: 0,
        precio: null,
        unidad: "",
        imagen: imagenesEspecialidades[profesional.especialidad] || "mantenimiento.jpg",
        avatar: null,
        ubicacion: profesional.ubicacion,
        telefono: profesional.telefono,
        correo: profesional.correo
      });

    });

  } catch (error) {

    console.error(
      "No se pudieron cargar los profesionales registrados:",
      error
    );

  }
}

// Obtener la fotografía original o el avatar genérico
function obtenerAvatar(servicio) {
  return servicio.avatar
    ? "assets/images/" + servicio.avatar
    : avatarGenerico;
}

const grid = document.getElementById("services-grid");
const searchInput = document.getElementById("search-input");
const counter = document.getElementById("results-count");
const activeFilter = document.getElementById("active-filter");
const filterLabel = document.getElementById("filter-label");
const emptyState = document.getElementById("empty-state");
const categoryButtons = [...document.querySelectorAll(".category-card")];
const profileModal = document.getElementById("profile-modal");

let selectedCategory = "";

function normalize(text) {
  return text.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Mostrar un mensaje cuando el profesional no ha indicado un precio
function formatPrice(amount) {

  if (amount == null) {
    return "Consultar precio";
  }

  return "₡" + new Intl.NumberFormat("de-DE", {
    maximumFractionDigits: 0
  }).format(amount);
}

function renderCard(servicio) {

  return `
    <div class="col-12 col-sm-6 col-xl-3">
      <article class="card service-card h-100">

        <img class="card-img-top service-image"
          src="assets/images/${servicio.imagen}"
          alt="Trabajo de ${escaparHTML(servicio.especialidad.toLowerCase())}"
          loading="lazy">

        <div class="card-body service-body d-flex flex-column">

          <div class="profile-row d-flex align-items-center">

            <img class="profile-avatar"
              src="${obtenerAvatar(servicio)}"
              alt=""
              loading="lazy">

            <div>

              <h3 class="profile-name">
                ${escaparHTML(servicio.nombre)}
              </h3>

              <p class="profile-specialty">
                ${escaparHTML(servicio.especialidad)}
              </p>

            </div>

          </div>

          <p class="rating">

            <span class="rating-star" aria-hidden="true">★</span>

            <span class="rating-number">
              ${servicio.puntuacion}
            </span>

            <span class="rating-total">
              (${servicio.resenas} reseñas)
            </span>

          </p>

          <p class="card-description">
            ${escaparHTML(servicio.descripcion)}
          </p>

          <div class="tag-row d-flex flex-wrap mt-auto">

            ${servicio.categorias.map(cat => `
              <span class="badge rounded-pill service-tag">
                ${escaparHTML(cat)}
              </span>
            `).join("")}

          </div>

          <div class="card-bottom d-flex justify-content-between align-items-center flex-wrap">

            <div class="price">

              <strong>
                ${formatPrice(servicio.precio)}
              </strong>

              ${servicio.unidad
                ? `<span> / ${servicio.unidad}</span>`
                : ""}

            </div>

            <button
              class="btn btn-navy"
              type="button"
              data-bs-toggle="modal"
              data-bs-target="#profile-modal"
              data-profile="${escaparHTML(servicio.id)}"
              aria-label="Ver perfil de ${escaparHTML(servicio.nombre)}">

              Ver perfil

            </button>

          </div>

        </div>

      </article>
    </div>`;
}

function renderServices() {

  const keyword = normalize(searchInput.value);

  const results = servicios.filter(servicio => {

    const categoryMatches =
      !selectedCategory ||
      servicio.categorias.includes(selectedCategory);

    const searchable = normalize([
      servicio.nombre,
      servicio.especialidad,
      servicio.descripcion,
      ...servicio.categorias
    ].join(" "));

    return categoryMatches &&
      (!keyword || searchable.includes(keyword));

  });

  grid.innerHTML = results.map(renderCard).join("");

  grid.hidden = results.length === 0;

  emptyState.hidden = results.length !== 0;

  counter.textContent = (selectedCategory || keyword)
    ? `${results.length} ${results.length === 1
      ? "servicio encontrado"
      : "servicios encontrados"}`
    : "";

  const labels = [];

  if (selectedCategory) {
    labels.push(selectedCategory);
  }

  if (keyword) {
    labels.push(`“${searchInput.value.trim()}”`);
  }

  activeFilter.hidden = labels.length === 0;

  filterLabel.textContent = labels.join(" · ");

  categoryButtons.forEach(button => {

    button.setAttribute(
      "aria-pressed",
      String(button.dataset.category === selectedCategory)
    );

  });
}

function resetFilters() {

  selectedCategory = "";

  searchInput.value = "";

  renderServices();

}

categoryButtons.forEach(button => {

  button.addEventListener("click", () => {

    selectedCategory =
      selectedCategory === button.dataset.category
        ? ""
        : button.dataset.category;

    renderServices();

    document.getElementById("profesionales").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

});

searchInput.addEventListener("input", renderServices);

document.getElementById("search-form").addEventListener("submit", event => {

  event.preventDefault();

  document.getElementById("profesionales").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

});

document.getElementById("show-all").addEventListener(
  "click",
  resetFilters
);

document.getElementById("clear-filter").addEventListener(
  "click",
  resetFilters
);

document.getElementById("empty-reset").addEventListener(
  "click",
  resetFilters
);

profileModal.addEventListener("show.bs.modal", event => {

  if (esSinRol()) {

    event.preventDefault();

    window.location.href = "Registro/index.html";

    return;

  }

  const button = event.relatedTarget;

  const service = servicios.find(
    item => String(item.id) === button?.dataset.profile
  );

  if (!service) {

    event.preventDefault();

    return;

  }

  document.getElementById("profile-content").innerHTML = `

    <img class="dialog-cover"
      src="assets/images/${service.imagen}"
      alt="Trabajo de ${escaparHTML(service.especialidad)}">

    <div class="dialog-details">

      <div class="dialog-profile">

        <img src="${obtenerAvatar(service)}" alt="">

        <div>

          <h2 id="profile-modal-title">
            ${escaparHTML(service.nombre)}
          </h2>

          <p>
            ${escaparHTML(service.especialidad)}
          </p>

        </div>

      </div>

      <p class="dialog-rating">

        <span class="rating-star" aria-hidden="true">★</span>

        <strong>
          ${service.puntuacion}
        </strong>

        · ${service.resenas} reseñas

      </p>

      <p>
        ${escaparHTML(service.descripcion)}
      </p>

      ${service.ubicacion
        ? `<p>Ubicación: ${escaparHTML(service.ubicacion)}</p>`
        : ""}

      ${service.telefono
        ? `<p>Teléfono: ${escaparHTML(service.telefono)}</p>`
        : ""}

      ${service.correo
        ? `<p>Correo: ${escaparHTML(service.correo)}</p>`
        : ""}

      <div class="dialog-tags">

        ${service.categorias.map(cat => `
          <span class="badge rounded-pill service-tag">
            ${escaparHTML(cat)}
          </span>
        `).join("")}

      </div>

      <div class="dialog-price">

        <strong>
          ${formatPrice(service.precio)}
        </strong>

        ${service.unidad
          ? `<span>/ ${service.unidad}</span>`
          : ""}

      </div>

      <!-- Botón para contratar al profesional -->
      <div class="mt-3">

        <button
          type="button"
          id="btn-contratar"
          class="btn btn-gold w-100">

          Contratar

        </button>

      </div>

    </div>`;

  // Agregar el evento al botón Contratar después de generar el perfil
  const btnContratar = document.getElementById("btn-contratar");

  btnContratar.addEventListener("click", function (event) {

    event.preventDefault();

    event.stopPropagation();

    contratarProfesional(service);

  });

});

// Guardar el profesional seleccionado y redirigir a métodos de pago
function contratarProfesional(service) {

  // Verificar que exista una sesión activa
  if (esSinRol()) {

    window.location.href = "./Registro/index.html";

    return;

  }

  // Verificar que el usuario sea un cliente
  if (localStorage.getItem("rolUsuario") !== "cliente") {

    alert("Solamente los clientes pueden contratar servicios.");

    return;

  }

  // Guardar los datos del profesional seleccionado en localStorage
  localStorage.setItem(
    "servicioSeleccionado",
    JSON.stringify({
      id: service.id,
      nombre: service.nombre,
      especialidad: service.especialidad,
      descripcion: service.descripcion,
      precio: service.precio,
      unidad: service.unidad,
      imagen: service.imagen,
      telefono: service.telefono || "",
      correo: service.correo || ""
    })
  );

  // Obtener la ruta de la página de métodos de pago
  const rutaPago = new URL(
    "./MetodoPago/index.html",
    window.location.href
  );

  // Redirigir al usuario a la página de métodos de pago
  window.location.assign(rutaPago.href);

}

document.querySelectorAll("#menu-principal .nav-link").forEach(link => {

  link.addEventListener("click", () => {

    const menu = document.getElementById("menu-principal");

    if (window.innerWidth < 992 && window.bootstrap) {

      bootstrap.Collapse.getOrCreateInstance(menu, {
        toggle: false
      }).hide();

    }

  });

});

// Botón rojo de Cerrar sesión arriba a la derecha
function actualizarBotonSesion(rutaLogin) {

  const sesionActiva =
    localStorage.getItem("sesionIniciada") === "true";

  const headerActions =
    document.querySelector(".header-actions");

  if (!headerActions) return;

  const existente =
    headerActions.querySelector(".btn-cerrar-sesion");

  if (existente) existente.remove();

  const btnLogin =
    headerActions.querySelector(".btn-login");

  const btnRegistro =
    headerActions.querySelector(".btn-gold");

  if (!sesionActiva) {

    if (btnLogin) btnLogin.hidden = false;

    if (btnRegistro) btnRegistro.hidden = false;

    return;

  }

  if (btnLogin) btnLogin.hidden = true;

  if (btnRegistro) btnRegistro.hidden = true;

  const btnCerrar = document.createElement("button");

  btnCerrar.type = "button";

  btnCerrar.className =
    "btn btn-danger text-nowrap btn-cerrar-sesion";

  btnCerrar.textContent = "Cerrar sesión";

  btnCerrar.addEventListener("click", function () {

    localStorage.removeItem("sesionIniciada");

    localStorage.removeItem("usuarioActivo");

    localStorage.removeItem("servicioSeleccionado");

    localStorage.setItem("rolUsuario", "sin-rol");

    window.location.href = rutaLogin;

  });

  headerActions.appendChild(btnCerrar);

}

// Cargar los profesionales registrados antes de mostrar las tarjetas
cargarProfesionalesRegistrados();

renderServices();

actualizarBotonSesion("Login/index.html");

// Actualizar las tarjetas si se registra, edita o elimina desde otra pestaña
window.addEventListener("storage", event => {

  if (
    event.key === "profesionalesRegistrados" ||
    event.key === null
  ) {

    cargarProfesionalesRegistrados();

    renderServices();

  }

});

// Actualizar al regresar a Inicio mediante el historial del navegador
window.addEventListener("pageshow", () => {

  cargarProfesionalesRegistrados();

  renderServices();

});