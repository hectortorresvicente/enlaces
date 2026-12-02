# Portfolio HTV — versión modular conservadora

## Objetivo

Versión **estructuralmente separada** del HTML de referencia `Portfolio_Hector_Torres_Vicente_Con_Chatbot_IA.html` recuperado de tus archivos.
No se han modificado los textos, clases, IDs, lógica del chatbot ni comportamiento del menú.

**IMPORTANTE:** No se ha podido cotejar esta copia con la última revisión en vivo de `Porfolio_HTV`. Antes de sustituir la web original, verifica visualmente ambas y utiliza primero un repositorio nuevo.

## Estructura

```text
Porfolio_HTV_refactor/
├── index.html                 # Contenido semántico / estructura
├── assets/
│   ├── css/
│   │   ├── site.css           # Diseño original, sin alterar reglas
│   │   └── chatbot.css        # Estilos originales del asistente
│   └── js/
│       ├── navigation.js      # Menú, scroll y navegación
│       └── chatbot.js         # Asistente local y Puter opcional
├── tests/
│   └── test_structure.py      # Tests estáticos simples
├── .nojekyll                  # Publicación estática sin Jekyll
└── README.md
```

## Principios de diseño y SOLID

- **SRP (Responsabilidad única)**: HTML = contenido, CSS = presentación, JavaScript separado entre navegación y asistente.
- **OCP (Abierto/cerrado)**: estructura organizada para ampliar estilos o funciones sin editar todo en un archivo. No se ha reescrito ni garantizado OCP de todas las funciones internas.
- **LSP e ISP**: aplican a jerarquías y contratos de tipos; no hay herencia de clases que refactorizar en esta web. No se agregan abstracciones artificiales.
- **DIP**: el asistente ya distingue respuestas locales de servicio online opcional, pero permanece su implementación original sin nuevos adaptadores, para evitar regresiones.

**Decisión de seguridad y estabilidad**: esta entrega es una extracción sin reingeniería funcional. Una refactorización más profunda del chatbot requeriría una batería de pruebas más amplia y aprobación aparte.

## Cómo ver y probar localmente

- Abre `index.html` con el navegador, o ejecuta desde la carpeta del proyecto: `python -m http.server 8000`.
- Con servidor local, entra en `http://localhost:8000/`.
- Comprueba: menú, enlaces internos, desplazamiento, móvil, botones y el chatbot en **modo local**.
- La **IA online** usa un servicio externo y **requiere consentimiento**; su disponibilidad no está garantizada.

## Cómo subir a un REPOSITORIO NUEVO sin tocar la web actual

1. Abre https://github.com/new e introduce `Porfolio_HTV_refactor` como nombre sugerido. Selecciona **Public** si usas GitHub Free.
2. En la pantalla del nuevo repositorio, selecciona **uploading an existing file** o **Add file → Upload files**.
3. Descomprime este ZIP y sube **todos los archivos y carpetas que contiene**, no el ZIP. `index.html` debe estar en la raíz y deben conservarse las rutas de `assets/`.
4. Pulsa **Commit changes**.
5. Ve a **Settings → Pages**, selecciona `Deploy from a branch`, rama `main`, carpeta `/(root)` y pulsa **Save**. Deja **Custom domain** vacío.
6. Cuando se publique, la dirección prevista será: `https://hectortorresvicente.github.io/Porfolio_HTV_refactor/`.
7. Solo si la versión nueva funciona igual, decide si quieres actualizar también el repositorio original `Porfolio_HTV` (conserva su URL).

El enlace de la tarjeta digital actual al porfolio antiguo **no cambia** en esta prueba.

## Tests

```bash
python -m unittest discover -s tests -v
node --check assets/js/navigation.js
node --check assets/js/chatbot.js
```

Si la web se abre como `file://`, algunas funciones de terceros pueden bloquearse por seguridad del navegador; publica con Pages o usa el servidor local.

## Qué se ha conservado

- Mismo contenido y texto de todas las secciones.
- Mismos nombres de clases/IDs y orden del DOM.
- Mismas declaraciones CSS, divididas en dos archivos en el mismo orden.
- Los dos scripts tienen **exactamente** el mismo código y orden de ejecución que en el HTML original.
- No se han añadido frameworks, bibliotecas nuevas, build tools, estadísticas ni funcionalidades.

## Qué queda pendiente de validar antes de migrar

- Igualdad con la versión **actualmente publicada** en GitHub: no pudo descargarse desde este entorno.
- Disponibilidad real del proveedor IA online (solo con consentimiento).
- Prueba manual en dispositivos/navegadores de destino.

## Plan de reversión

Conserva el repositorio original y no lo cambies. El archivo fuente original se entrega también como copia de seguridad independiente, fuera del ZIP de publicación.
