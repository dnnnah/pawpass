# Diseño PawPass V2

## Dirección visual

La portada usa fotografía amplia y tipografía editorial. En las pantallas de gestión, el naranja terracota identifica las acciones principales y el blanco separa formularios, registros y herramientas del fondo crema. Los estados de búsqueda conservan el rojo. La huella acompaña la marca PawPass.

## Tokens

| Token | Valor | Uso |
|---|---|---|
| `brand` | `#b44413` | Acción primaria y marca habitual |
| `brand-deep` | `#87320f` | Enlaces y acciones al pasar el puntero |
| `brand-soft` | `#ffe2cf` | Selección y superficies de estado habitual |
| `ink` | `#30231d` | Texto principal |
| `ink-soft` | `#635147` | Texto secundario |
| `paper` | `#ffffff` | Paneles y campos
| `mineral` | `#fbf8f2` | Lienzo cálido |
| `surface` | `#fcf2e7` | Cabeceras y grupos de campos |
| `line` | `#e2d8cd` | Bordes y separadores |
| `danger` | `#b6323c` | Pérdida, emergencia y alertas críticas |
| `danger-soft` | `#fcebed` | Fondo de estados de urgencia |
| `accent-violet` | `#6651a3` | Acentos decorativos y documentos |
| `accent-cyan` | `#087c9f` | Acentos decorativos, fotos y cuidados |
| `accent-cobalt` | `#3154aa` | Acentos decorativos de mascotas |
| `surface-violet` | `#faf8ff` | Superficie alterna |
| `photo-violet` | `#efebf7` | Fondo de fotografía alterno |
| `line-violet` | `#d5cbed` | Borde de superficie violeta |
| `surface-cobalt` | `#f0f7ff` | Superficie alterna del tablón |
| `line-cobalt` | `#c2d9ed` | Borde de superficie cobalto |

Estados semánticos: informativa usa tinta violeta `#574080` y superficie `#efebf7`; precaución usa tinta azul `#144b6b` y superficie `#e1eef5`; crítica usa tinta roja `#8d2630` y superficie `#fcebed`; al día usa tinta salvia `#345741` y superficie `#e8f0e6`; desconocida usa tinta `#476274` y superficie `#f3f6f8`. Los iconos usan un trazo común y siguen el color del texto o del estado que acompañan.

Las acciones habituales y WhatsApp usan naranja terracota. Rojo se limita a pérdida, emergencia, alertas críticas y errores que requieren corrección. Verde salvia acompaña el carnet y estados como «En casa» y «Al día». El botón de Google puede mostrar su marca oficial multicolor como identidad externa.

## Tipografía y composición

- Nunito Sans Variable autoalojada desde npm. La cursiva de Georgia acompaña el titular de inicio y la fotografía de acceso.
- Título de portada: `clamp(3rem, 1.2rem + 4.5vw, 5.4rem)`, peso 900 e interlineado 0.98. Las cabeceras de página usan títulos amplios y un separador inferior. Cuerpo: 16px/1.55. Etiquetas: 0.92rem y peso 700. Texto de párrafo de hasta 68ch.
- Contenido centrado con ancho máximo de 73rem. La ficha, el carnet y la búsqueda usan columnas de contenido y herramientas en escritorio. Los paneles pasan a una columna en pantallas estrechas.
- Fondo crema, paneles blancos, superficies cálidas y texto oscuro. Las líneas separan cabeceras y secciones. La vista de ejemplo sobre la foto de portada y el menú móvil usan sombras suaves.
- Las fotos funcionales de identificación y búsqueda se muestran completas. Las fotos editoriales de inicio y acceso pueden ajustarse al marco.

## Formas, espacio y movimiento

Radios: estado 10px, campo 9px, botón 12px, tarjeta 16px, marco editorial y ficha QR 28px y píldora 999px. Espaciado base: 0.5rem, 1rem, 1.5rem y 2rem; el carnet usa separación consistente entre sección, registro, formulario y acciones. Conservar espacio suficiente para los contornos de foco.

Las transiciones de controles duran 120ms y respetan `prefers-reduced-motion`. La entrada de la fotografía de portada respeta la preferencia de movimiento reducido.

## Jerarquía de acciones

1. **Primaria:** sólido naranja para tareas habituales; sólido rojo solo para una acción urgente que el rojo identifica.
2. **Secundaria:** contorno azul para acciones comunes y rojo para abrir una confirmación destructiva.
3. **Terciaria:** enlace o texto subrayado, sin relleno.

Botones de al menos 48px de alto; radios 12px, peso 700 y padding aproximado `0.75rem 1.1rem`. Hover oscurece el primario y matiza el secundario. Al pulsar, desplazamiento de 1px. Deshabilitado con opacidad 0.58. Foco visible de 3px con separación de 3px.

WhatsApp se muestra primero como acción naranja de marca, incluso durante una pérdida; llamada va después como contorno. El rojo de emergencia no recolorea WhatsApp. Cuando está disponible, la ubicación es información textual; nunca se solicita la ubicación actual del visitante.

## Controles y navegación

- Campos blancos con borde visible, etiqueta persistente encima, ayuda o error debajo, altura mínima de 48px y foco accesible. Los controles de contraseña tienen nombres accesibles para mostrar/ocultar.
- Teléfono: país/lada separado del número nacional; durante edición solo dígitos, al perder foco formato legible, por ejemplo `55 1234 5678`.
- Recompensa de pérdida: solo dígitos; no convertir silenciosamente texto, signos o decimales.
- Registro: requisitos de 8–72 caracteres, mayúscula, número y carácter especial; confirmación de coincidencia antes de envío. Los indicadores incluyen texto y anuncios accesibles. La palomita verde se limita a la validación de contraseña y el error de coincidencia usa rojo.
- La cabecera muestra los destinos principales en escritorio y los agrupa en el menú en pantallas estrechas. Escape cierra el menú y devuelve el foco al botón. La navegación privada de cada mascota enlaza a Ficha, Carnet, Búsqueda y Pawgram.
- El pie global presenta la marca y enlaces legales.
- Las tarjetas de mascota priorizan foto, nombre, especie y estado; ofrecen «Editar ficha» como acción principal y enlaces directos a la ficha pública y al reporte.

## Accesibilidad y responsive

WCAG 2.2 AA es el objetivo: contraste de texto 4.5:1, contraste de gráficos y controles necesarios 3:1, navegación completa por teclado, orden lógico, foco visible, nombres/instrucciones/errores comprensibles, objetivos táctiles adecuados, ampliación y reflujo a 320 CSS px, zoom de texto al 200% y movimiento reducido. No comunicar estado solo con color: combinar etiqueta, símbolo e icono con tono.

Las imágenes informativas tienen texto alternativo útil; las decorativas se ocultan a tecnologías de asistencia. Los carteles ofrecen una descripción textual equivalente y el QR conserva URL/código legibles. Formularios asocian errores con campos y anuncian resultados. Cargas, errores y resultados de mutación muestran estado visible.

La navegación se adapta a pantallas estrechas sin scroll horizontal; botones se apilan cuando hace falta. La navegación del editor puede envolver y mantiene objetivos de 48px. El índice lateral del carnet se fija bajo la cabecera en escritorio. En pantallas estrechas pasa encima de los registros.

## Uso por superficie

- **Inicio:** portada fotográfica con acceso directo a una ficha QR de demostración, el registro y la demo.
- **Alta:** el progreso señala Ficha QR, Detalles y Contacto. Los datos básicos y el permiso de publicación tienen grupos separados.
- **Mis mascotas:** estado y datos esenciales primero, con acciones claras para ficha, edición y pérdida.
- **QR:** foto y nombre, WhatsApp naranja primero, llamada secundaria, después alertas autorizadas. Si está perdida, franja con texto claro y tono rojo.
- **Pérdida y tablón:** rojo solo para estado activo y alertas críticas; campos opcionales plegables al crear una alerta, ubicación escrita y filtros de especie automáticos. El cartel es una superficie de exportación separada y advierte que el teléfono será visible.
- **Carnet:** bloques privados por categoría, conteo y acciones agrupadas; estado de dosis con tono, símbolo y texto. Sin impresión ni PDF clínico.
- **Pawgram:** contenido social optativo con fotos completas y descripción accesible; no trasladar los colores ni permisos de rescate a su contrato de publicación.
- **Demo:** avisos visibles de ficción y ausencia de acciones reales; los estados de pérdida se distinguen como simulados.

## Identidad y decisiones aprobadas

El logo combina el nombre PawPass y la huella naranja. La jerarquía de acciones y los indicadores de estado se conservan en escritorio y móvil.
