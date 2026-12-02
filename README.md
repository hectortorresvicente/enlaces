# Enlaces HTV — Tarjeta digital con QR

**Proyecto correcto:** la página de enlaces, NO el porfolio profesional.

**Web existente:** https://hectortorresvicente.github.io/enlaces/  
**Repositorio existente:** https://github.com/hectortorresvicente/enlaces

Este paquete sustituye el contenido del repositorio `enlaces` SIN cambiar su nombre ni dirección. El porfolio profesional **solo aparece como una tarjeta/enlace**.

## Qué contiene

- `index.html`: estructura semántica HTML, sin CSS ni JavaScript incrustado.
- `assets/css/styles.css`: todos los estilos del diseño turquesa original, extraídos sin rediseño.
- `assets/js/enlaces.js`: datos configurables de la tarjeta (nombre, bio, enlaces); edita **este** para añadir webs.
- `assets/js/icons.js`: iconos SVG de las tarjetas.
- `assets/js/links.js`: crea las tarjetas y grupos de enlaces.
- `assets/js/actions.js`: botones para compartir y mostrar el QR.
- `assets/js/main.js`: punto de entrada, conecta los módulos.
- `assets/img/qr-enlaces.png`: QR que muestra la página.
- `assets/img/qr-enlaces-negro.png`: versión negra sobre blanco para imprimir.
- `assets/img/qr-enlaces.svg`: QR vectorial para impresión.
- `assets/img/favicon.svg`: icono del navegador; se conserva el de la versión de referencia.
- `tests/`: comprobaciones y capturas del cambio de estructura.
- `.nojekyll`: permite servir el sitio estático tal como está.

## Diseño y contenido conservados

Se ha partido del archivo `index.html` de la última **versión turquesa sin cabecera** preparada en este chat y del archivo `enlaces.js` posterior con la tarjeta **Portafolio profesional**. Se mantiene la cabecera sin «Conectemos», la frase «Mis redes, proyectos y datos de contacto en un único lugar», los botones y el QR.

## Cómo sustituir el repositorio actual

1. Entra en https://github.com/hectortorresvicente/enlaces
2. Haz primero una copia de seguridad: `Code` → `Download ZIP`.
3. Descomprime este ZIP EN TU ORDENADOR.
4. Asegúrate de subir **el contenido** del ZIP, no la carpeta contenedora: `index.html` debe aparecer en la raíz y `assets` debe conservar sus subcarpetas.
5. En GitHub: `Add file` → `Upload files` → selecciona/arrastra archivos y carpetas. Confirma con `Commit changes`.
6. Si quedan archivos viejos en la raíz (`enlaces.js`, `favicon.svg`, `qr-enlaces.png`), puedes retirarlos **después** de verificar la versión nueva, porque ahora están en `assets/`. No borres el repositorio.
7. Si la publicación ya estaba activada en `Settings` → `Pages`, NO la configures de nuevo. Mantén `main` / `/(root)` y deja `Custom domain` vacío.
8. Revisa https://hectortorresvicente.github.io/enlaces/ (Ctrl+F5 para descartar caché).

**No renombres el repositorio.** Si mantienes la URL `/enlaces/`, el QR impreso seguirá funcionando.

## Cómo añadir nuevos enlaces

Edita `assets/js/enlaces.js` y añade un nuevo objeto dentro de `enlaces: [...]`. Debe tener `grupo`, `titulo`, `detalle`, `url` e `icono`. Grupos permitidos: `redes`, `contacto`, `paginas`; iconos: `instagram`, `linkedin`, `github`, `correo`, `telefono`, `web`. Guarda con `Commit changes`.

## Diseño técnico

La división sigue separación de responsabilidades (SRP, uno de los principios SOLID) y JavaScript modular nativo, sin frameworks ni dependencias. Los cinco principios SOLID no se pueden certificar por la separación física de archivos; aquí se aplica modularidad proporcional a una web pequeña.

## Límites / comprobación

Las pruebas contrastan el paquete reorganizado con los archivos de referencia recuperados de este chat. Si has cambiado manualmente el repositorio de GitHub después de esos archivos, no se incorporan automáticamente esas modificaciones: compara con tu ZIP de respaldo antes de sustituirlo.

## Previsualizar en local

Al utilizar módulos JavaScript, **no basta con abrir `index.html` con doble clic**: algunos navegadores bloquean módulos desde `file://`. Publica en GitHub Pages o inicia un servidor local desde la carpeta del proyecto (si tienes Python instalado): `py -m http.server 8000` y abre `http://localhost:8000`. También sirve la extensión Live Server de VS Code.

## Validación efectuada

- El HTML mantiene literalmente la misma estructura visible que el último HTML turquesa de referencia, salvo las rutas de archivos extraídos.
- El CSS contiene exactamente las mismas reglas de la referencia.
- Todos los JavaScript superaron `node --check`.
- Prueba de integración con DOM simulado: seis enlaces, destinos, apertura/cierre de QR, compartir dirección.
- Los dos QR PNG se decodificaron y contienen la URL correcta.
- No se ha completado una comparación visual en navegador dentro de este entorno por una restricción de acceso del navegador. Se recomienda probar tras publicar.
