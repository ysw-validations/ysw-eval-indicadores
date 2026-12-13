// Helpers REST sobre Firebase Realtime Database. Sin SDK, mismo patrón que
// charlas-ia/tarde-prompting. Todas las funciones devuelven una Promise.

function dbGet(path) {
  return fetch(FB_URL + '/' + path + '.json', { cache: 'no-store' }).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  });
}

function dbSet(path, data) {
  return fetch(FB_URL + '/' + path + '.json', {
    method: 'PUT',
    body: JSON.stringify(data)
  }).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  });
}

function dbUpdate(path, data) {
  return fetch(FB_URL + '/' + path + '.json', {
    method: 'PATCH',
    body: JSON.stringify(data)
  }).then(function (r) {
    if (!r.ok) throw new Error('http ' + r.status);
    return r.json();
  });
}

function codigoValido(codigo) {
  return dbGet('codigos_validos/' + encodeURIComponent(codigo)).then(function (v) {
    return v === true;
  });
}

// Uso interno (admin.html): genera un código corto y lo registra como válido.
function generarCodigo() {
  var codigo = Math.random().toString(36).slice(2, 8).toUpperCase();
  return dbSet('codigos_validos/' + codigo, true).then(function () {
    return codigo;
  });
}

function obtenerPerfil(codigo) {
  return dbGet('profesionales/' + encodeURIComponent(codigo) + '/perfil');
}

function guardarPerfil(codigo, perfil) {
  return dbSet('profesionales/' + encodeURIComponent(codigo) + '/perfil', perfil);
}

// section: "indicadores" | "protocolos"
function obtenerFormulario(codigo, section) {
  return dbGet('profesionales/' + encodeURIComponent(codigo) + '/' + section);
}

function guardarBorrador(codigo, section, respuestas) {
  return dbUpdate('profesionales/' + encodeURIComponent(codigo) + '/' + section, {
    estado: 'borrador',
    respuestas: respuestas,
    actualizado_en: Date.now()
  });
}

function enviarFormulario(codigo, section, respuestas) {
  return dbUpdate('profesionales/' + encodeURIComponent(codigo) + '/' + section, {
    estado: 'enviado',
    respuestas: respuestas,
    enviado_en: Date.now()
  });
}
