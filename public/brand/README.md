# Daniel Turizo · dt fluida

Monograma vectorial reconstruido a partir del concepto B aprobado. Todos los SVG comparten la misma silueta, un viewBox de 116 × 116 y margen de protección incorporado. No dependen de fuentes ni imágenes incrustadas.

| Archivo             | Uso                                                                                                          |
| ------------------- | ------------------------------------------------------------------------------------------------------------ |
| dt-black.svg        | Símbolo oscuro, fondo transparente; fondos claros.                                                           |
| dt-white.svg        | Símbolo blanco, fondo transparente; fondos oscuros.                                                          |
| dt-on-light.svg     | Símbolo oscuro sobre fondo blanco incluido.                                                                  |
| dt-on-dark.svg      | Símbolo blanco sobre fondo oscuro incluido.                                                                  |
| dt-adaptive.svg     | Fondo transparente; oscuro por defecto, blanco con preferencia de sistema oscura.                            |
| dt-currentcolor.svg | Hereda el color cuando el SVG se inserta inline. Un `<img>` externo no hereda el color de su elemento padre. |

En fotografías o fondos con contraste variable, usar una versión con fondo. No estirar, rotar ni cerrar la abertura entre el cuenco y el asta.

El favicon SVG adapta su color al tema del navegador/sistema, independientemente del selector de tema del sitio. El ICO de respaldo, el ícono Apple y los íconos de instalación llevan fondo oscuro para mantener contraste. Los PNG de instalación son de propósito `any`, no maskable.

`preview.png` muestra las variantes principales y rasterizaciones a 16, 32, 48 y 180 px. Regenerar desde la raíz del proyecto con `node scripts/generate-brand.mjs`.
