# Panel de validación por expertos — Fase 0 (Your Silent Words)

Dos formularios para que un panel de psicólogos/psiquiatras valide, sin
coste y sin datos de pacientes, la configuración interna del sistema:

1. **Indicadores** — horizonte temporal de los 58 indicadores clínicos
   repartidos en 13 marcos teóricos.
2. **Protocolos** — si el peso que el sistema asigna a cada categoría
   clínica dentro de los 4 protocolos de intervención (EMDR, Barlow, Norton,
   Worden) es clínicamente razonable.

## Cómo funciona

- HTML/JS puro, sin build, publicado con GitHub Pages.
- Datos guardados en Firebase Realtime Database, mediante llamadas REST
  directas (`fetch`) — sin el SDK de Firebase.
- Acceso mediante un **código individual por profesional**, generado desde
  `admin.html` (solo para uso interno, no se comparte el enlace). El código
  es la identidad del profesional: la primera vez que se usa pide nombre de
  usuario y, opcionalmente, número de colegiado; las siguientes veces carga
  directamente el progreso guardado, desde cualquier dispositivo.
- Cada formulario tiene dos estados: **borrador** (editable, con botones
  Guardar/Limpiar) y **enviado** (bloqueado tras confirmar en un aviso de
  que ya no podrá modificarse).

## Estructura

- `js/config.js` — URL de la base de datos.
- `js/db.js` — helpers para leer/escribir en Realtime Database por REST.
- `database.rules.json` — reglas de seguridad (copiar en la consola de
  Firebase → Realtime Database → Reglas).
- `admin.html` — generador de códigos (uso interno).
- `index.html` — entrada con código + alta de nombre/colegiado.
- `indicadores.html` / `protocolos.html` — los dos formularios.
