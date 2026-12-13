// Sesión ligera: el código vive en sessionStorage (se olvida al cerrar la
// pestaña/navegador) — no es "recordar para siempre", es solo evitar
// reescribir el código al pasar de index.html a menu.html/formularios
// dentro de la misma visita.

function guardarSesion(codigo) {
  sessionStorage.setItem('ysw_codigo', codigo);
}

function codigoSesion() {
  return sessionStorage.getItem('ysw_codigo');
}

function cerrarSesion() {
  sessionStorage.removeItem('ysw_codigo');
  window.location.href = 'index.html';
}

// Para usar al principio de menu.html / indicadores.html / protocolos.html.
// Si no hay sesión, redirige a index.html y devuelve null.
function requerirSesion() {
  var c = codigoSesion();
  if (!c) {
    window.location.href = 'index.html';
    return null;
  }
  return c;
}
