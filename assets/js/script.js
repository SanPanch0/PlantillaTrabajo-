/* ==========================================================
   PORTAFOLIO PERSONALIZADO - Zidane Giovany Ramos Cruz
   script.js | Funcionalidades adicionales sobre la plantilla
   ========================================================== */

"use strict";

/* Marca que JavaScript está activo (habilita las animaciones reveal) */
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {

  /* ========================================================
     FUNCIONALIDAD 1 - VALIDACIÓN DEL FORMULARIO DE CONTACTO
     ======================================================== */
  function configurarFormulario() {
    const formulario = document.querySelector("#formulario-contacto");
    if (!formulario) return;

    const mensajeExito = document.querySelector("#mensaje-exito");

    formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      mensajeExito.classList.remove("visible");

      const campos = {
        nombre: formulario.querySelector("#campo-nombre"),
        correo: formulario.querySelector("#campo-correo"),
        asunto: formulario.querySelector("#campo-asunto"),
        mensaje: formulario.querySelector("#campo-mensaje")
      };

      const validacion = {
        nombre: validarNombre(campos.nombre.value),
        correo: validarCorreo(campos.correo.value),
        asunto: validarAsunto(campos.asunto.value),
        mensaje: validarMensaje(campos.mensaje.value)
      };

      const formularioValido = Object.values(validacion).every((valido) => valido);

      if (formularioValido) {
        mensajeExito.classList.add("visible");
        formulario.reset();
      } else {
        mostrarErrores(campos, validacion);
      }
    });

    // Limpia el error mientras el usuario escribe de nuevo
    formulario.querySelectorAll("input, textarea").forEach((campo) => {
      campo.addEventListener("input", () => {
        const clave = campo.getAttribute("id").replace("campo-", "");
        const contenedor = campo.closest(".field");
        contenedor.classList.remove("invalido");
        const error = document.querySelector(`#error-${clave}`);
        if (error) {
          error.classList.remove("visible");
          error.textContent = "";
        }
      });
    });
  }

  function validarNombre(valor) {
    return valor.trim().length >= 3;
  }

  function validarCorreo(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valor.trim());
  }

  function validarAsunto(valor) {
    return valor.trim().length >= 3;
  }

  function validarMensaje(valor) {
    return valor.trim().length >= 10;
  }

  function mostrarErrores(campos, validacion) {
    const mensajes = {
      nombre: "El nombre debe tener al menos 3 caracteres.",
      correo: "Ingresa un correo electrónico válido.",
      asunto: "El asunto debe tener al menos 3 caracteres.",
      mensaje: "El mensaje debe tener al menos 10 caracteres."
    };

    Object.keys(campos).forEach((clave) => {
      const campo = campos[clave];
      const error = document.querySelector(`#error-${clave}`);
      const contenedor = campo.closest(".field");

      if (validacion[clave]) {
        contenedor.classList.remove("invalido");
        error.classList.remove("visible");
        error.textContent = "";
      } else {
        contenedor.classList.add("invalido");
        error.textContent = mensajes[clave];
        error.classList.add("visible");
      }
    });
  }

  /* ========================================================
     FUNCIONALIDAD 2 - BOTÓN VOLVER ARRIBA
     ======================================================== */
  function configurarBotonArriba() {
    const boton = document.querySelector("#boton-arriba");
    if (!boton) return;

    window.addEventListener("scroll", () => {
      boton.classList.toggle("visible", window.scrollY > 400);
    });

    boton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ========================================================
     FUNCIONALIDAD 3 - ANIMACIONES AL HACER SCROLL (reveal)
     ======================================================== */
  function configurarReveal() {
    const elementos = document.querySelectorAll(".reveal");
    if (!elementos.length) return;

    if (!("IntersectionObserver" in window)) {
      elementos.forEach((elemento) => elemento.classList.add("is-visible"));
      return;
    }

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("is-visible");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elementos.forEach((elemento) => observador.observe(elemento));

    // Respaldo por scroll: revela cualquier elemento ya superado por el
    // viewport, incluso si el usuario salta directamente (anclas, botón arriba).
    let pendiente = false;

    window.addEventListener("scroll", () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        elementos.forEach((elemento) => {
          if (elemento.classList.contains("is-visible")) return;
          if (elemento.getBoundingClientRect().top < window.innerHeight * 0.9)
            elemento.classList.add("is-visible");
        });
        pendiente = false;
      });
    });
  }

  /* ========================================================
     FUNCIONALIDAD 4 - RESALTAR SECCIÓN ACTIVA EN EL NAV
     ======================================================== */
  function configurarScrollspy() {
    const ids = ["inicio", "sobre-mi", "habilidades", "proyectos", "contacto"];
    const enlaces = document.querySelectorAll(".links li");

    window.addEventListener("scroll", () => {
      const posicion = window.scrollY + window.innerHeight * 0.4;
      let activo = ids[0];

      ids.forEach((id) => {
        const elemento = document.getElementById(id);
        if (!elemento) return;
        const top = elemento.getBoundingClientRect().top + window.scrollY;
        if (top <= posicion) activo = id;
      });

      enlaces.forEach((li) => {
        const enlace = li.querySelector("a");
        const destino = enlace ? enlace.getAttribute("href").replace("#", "") : "";
        li.classList.toggle("active", destino === activo);
      });
    });
  }

  /* ========================================================
     FUNCIONALIDAD 5 - AÑO ACTUAL EN EL FOOTER
     ======================================================== */
  function mostrarAnioActual() {
    const anio = document.querySelector("#anio-actual");
    if (anio) anio.textContent = new Date().getFullYear();
  }

  /* ========================================================
     INICIALIZACIÓN
     ======================================================== */
  configurarFormulario();
  configurarBotonArriba();
  configurarReveal();
  configurarScrollspy();
  mostrarAnioActual();

});
