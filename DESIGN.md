---
name: SYNK · presentación del proyecto
description: Señalética de orientación — una línea guía recorre la página y se detiene en cada capítulo.
colors:
  indigo: "#202a85"
  blue: "#303fa8"
  peri: "#6475ed"
  lav: "#a99afb"
  lav-soft: "#d6cffe"
  violet: "#7a4fd9"
  violet-ink: "#5e3bc4"
  paper: "#f7f8ff"
  tint: "#eceefb"
  mist: "#bfc7ea"
  line-soft: "#d9ddf5"
  ink: "#141a5c"
  ink-2: "#464c8c"
  deep: "#141a5c"
  plate-dark: "#2a3596"
  device: "#0c104c"
typography:
  wordmark:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(5.2rem, 13.5vw, 11.5rem)"
    fontWeight: 700
    lineHeight: 0.82
    letterSpacing: "0.035em"
  h2:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 4.6vw, 3.9rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  h3:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(1.3rem, 1.8vw, 1.6rem)"
    fontWeight: 700
    lineHeight: 1.2
  lead:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.5vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Lexend, system-ui, sans-serif"
    fontSize: "0.74rem"
    fontWeight: 700
    letterSpacing: "0.07em"
rounded:
  chip: "8px"
  sm: "14px"
  md: "20px"
  lg: "24px"
  pill: "999px"
spacing:
  rail: "clamp(64px, 17vw, 250px)"
  pad: "clamp(20px, 5vw, 72px)"
  chapter: "clamp(80px, 9vw, 136px)"
  h3-above: "clamp(64px, 7vw, 104px)"
components:
  button-lav:
    backgroundColor: "{colors.lav}"
    textColor: "{colors.indigo}"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 1.5em"
  button-solid:
    backgroundColor: "{colors.indigo}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "56px"
    padding: "0 1.5em"
  button-solid-hover:
    backgroundColor: "{colors.violet}"
    textColor: "#ffffff"
  plate-icon:
    backgroundColor: "#ffffff"
    textColor: "{colors.indigo}"
    rounded: "16px"
    size: "54px"
  plate-icon-here:
    backgroundColor: "{colors.violet}"
    textColor: "#ffffff"
  tag-documental:
    backgroundColor: "{colors.indigo}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "28px"
  module-tab-selected:
    backgroundColor: "#ffffff"
    textColor: "{colors.indigo}"
    rounded: "18px"
    height: "60px"
---

# SYNK · presentación del proyecto

## Overview

SYNK ayuda a orientarse a una persona hospitalizada; la página orienta a quien la lee del mismo modo que lo hace la señalética de un hospital. Una línea guía violeta baja por toda la página, desde la portada hasta las referencias, y en cada capítulo hay una placa con un pictograma que se queda fija mientras se lee esa parte. La placa activa se llena de color y dice «Estás aquí», y la barra superior funciona como el directorio del edificio. La portada es el momento más fuerte: el logotipo SYNK a escala de sala, sobre un campo índigo, junto a la captura real de la app anotada con pines numerados.

El contenido se cuenta con material real (capturas de la app, fotos de la impresión 3D) y con componentes que se recorren por pasos, de modo que el texto largo aparece cuando se pide y no como un muro.

## Colors

Paleta del equipo, con el mismo fondo de la aplicación para que página y app se lean como un solo sistema. Las zonas oscuras (portada, Proceso, Aplicación, Pruebas, Fuentes) usan el degradado nocturno de la app: índigo `#232a85` → `#3341ac` con resplandores lavanda y periwinkle. Las zonas claras llevan un lavanda muy suave (`#f8f7ff` → `#f2f0ff`).

- **Índigo** `#202a85`: portada, barra de directorio, capítulos oscuros, placas de dato y tableros de directorio.
- **Azul** `#303fa8`: la zona de la aplicación.
- **Papel** `#f7f8ff` y **tinte** `#eceefb`: zonas claras de lectura.
- **Lavanda** `#a99afb`: acción principal sobre índigo, pines, paradas seleccionadas en zonas oscuras.
- **Violeta** `#7a4fd9`: la línea guía, la parada seleccionada en zonas claras y el relleno de los botones al pasar el cursor. Es una versión más oscura del #9A69EF del equipo, para que el texto blanco encima cumpla AA.
- **Violeta tinta** `#5e3bc4`: etiquetas pequeñas sobre fondo claro.
- **Profundo** `#141a5c`: referencias y cierre.

Texto secundario sobre fondos oscuros: `#dcd8ff` / `#c9c4f5`, nunca gris.

## Typography

Una sola familia: Lexend, la misma de la app, alojada en el sitio. El logotipo SYNK lleva el arco de la marca encima. Los títulos de capítulo van en 700 con tracking negativo; las etiquetas pequeñas (Necesidad, Oportunidad…) en mayúsculas espaciadas en violeta tinta. El texto de lectura mide como máximo unos 68 caracteres.

## Layout

- La rejilla de capítulo tiene dos columnas: el **riel** (`--rail`) con la línea guía y la placa fija, y el **cuerpo**, de hasta 1120px de ancho.
- La línea guía va en `--line-x`, dentro del riel. En móvil (≤820px) el riel mide 60px y solo muestra el pictograma.
- La portada ocupa 100svh en dos columnas (5fr / 7fr). En móvil (≤640px) el orden es: logotipo, frase, app, acción, texto, crédito.
- Los recorridos por pasos y las galerías se vuelven carriles horizontales con snap en ≤760px.

## Elevation & Depth

El ambiente viene de la app (versión publicada, rama cambios-finales). El cielo cambia según la hora, como en la app: amanecer cálido en la mañana, lavanda rosado en la tarde y más hondo en la noche y la madrugada (`data-part` en `<html>`). Una aurora de tres luces de color (lavanda, rosa o durazno en la mañana, y azul cielo) cruza la portada despacio (18–26 s) y, más tenue (40 %), los capítulos oscuros. Luciérnagas: pocas luces que suben despacio (22–38 s) por la portada y los capítulos oscuros. Abajo se mecen los pétalos y la ola al mismo ritmo que en la app (11–17 s). También hay destellos: estrellas de cuatro puntas y puntos de luz que titilan (3–6 s) y suben despacio; el ascenso dura tres parpadeos para reiniciarse con el destello apagado. La intensidad de la aurora está medida para que el texto claro de la portada cumpla AA. Todo está detrás del contenido, no recibe clics y se queda quieto con `prefers-reduced-motion`. No se usa vidrio. Hay sombra en el marco del dispositivo (`0 40px 80px -36px rgb(0 0 0 / .85)`) y al pasar el cursor sobre tarjetas y botones (sombra con desplazamiento y negro neutro). El dispositivo de la portada lleva una ligera perspectiva (`rotateY(-5deg)`).

## Motion

El movimiento es corto, sucede una sola vez y nunca hace esperar para leer. Al abrir la página, una entrada como la de la app (el arco que se traza, SYNK y «En sintonía con tu bienestar» sobre el índigo) aparece despacio, se queda un momento y se desvanece hacia la portada en unos 2,7 s; se salta con un clic, una tecla, la rueda o un toque, y no aparece al llegar con un enlace a un capítulo ni con movimiento reducido; la portada empieza su propia entrada cuando la entrada se desvanece. Al bajar, cada bloque sube 26px y aparece; los títulos pasan de violeta y desenfocados a su color; las listas y tableros llegan en cascada (70 ms entre piezas); un brillo cruza una vez las capturas de la app, y la aurora de los capítulos oscuros se enciende. Al pasar de etapa en un recorrido, el panel nuevo entra desde el lado hacia el que se avanza (24px), su contenido llega en cascada, el render se descubre con un recorte desde ese lado, la vía se llena con un brillo y la parada destino rebota y suelta un anillo; en la etapa elegida, la alternativa se corona una vez. La placa «Estás aquí» rebota al llegar a un capítulo, los prompts se abren con un fundido, el visor entra con fundido y un zoom leve, las cinco personas de Pruebas aparecen una tras otra, la flecha de «Recorrer el proyecto» invita a bajar una vez y la frase de cierre se subraya con un trazo lavanda. Con `prefers-reduced-motion` todo queda visible y quieto. Para que no se trabe, el ambiente (aurora, luciérnagas, destellos y pétalos) solo se anima en la zona que está en pantalla, cada pétalo es su propia capa y el scroll no vuelve a medir la página en cada cuadro. El recorrido del proceso no cambia de alto al animarse.

## Shapes

Rectángulos redondeados de señal (de 14 a 24px), pastillas para botones y etiquetas, círculos para las paradas del recorrido. La placa de datos técnicos lleva cuatro tornillos en las esquinas.

## Components

- **Placa de capítulo**: pictograma de 54px más el nombre, fija en el riel. Activa: relleno violeta (lavanda en zonas oscuras) y la etiqueta «Estás aquí».
- **Línea guía**: vía de 6px con relleno violeta que avanza con el scroll hasta la placa activa.
- **Botones**: pastilla de 56px. Al pasar el cursor, un relleno se desliza de izquierda a derecha y la flecha se mueve hacia donde lleva (abajo, arriba o fuera).
- **Recorrido por pasos** (`[data-tabs]`): paradas circulares sobre una vía que se llena hasta la parada actual, un panel por parada y botones anterior/siguiente. Responde a las flechas del teclado.
- **Recorrido del proceso como diapositiva** (`#recorrido`): ocupa una pantalla bajo la barra, con las flechas junto a las etapas y un panel de altura fija, para presentarlo sin scroll. Las etapas 2 a 4 muestran las tres alternativas (render, por qué sí y por qué no). Con el recorrido en pantalla, las flechas del teclado avanzan; `#alternativas` lo abre en la etapa 4. En pantallas bajas se compacta.
- **Tablero de directorio**: panel índigo con filas nombre / rol / estado (actores, equipo).
- **Mosaico de fotos**: rejilla 1.35/1/1 con dos fotos altas; pie de foto como placa índigo; un clic abre el visor con anterior/siguiente.
- **Pestañas de módulos**: botones grandes con pictograma; el seleccionado va en blanco y la pantalla entra deslizándose.
- **Pines de portada**: círculos lavanda numerados sobre la captura, enlazados con la leyenda; recorren solos los cuatro puntos hasta que el usuario interactúa.

## Do's and Don'ts

- Usar capturas reales de la app y fotos reales del prototipo; marcar los datos de demostración.
- Mostrar el contenido largo por pasos o en acordeones antes que en muros de texto.
- Mantener separados «Documental», «Decisión del equipo» y «Supuesto».
- Usar solo los degradados, pétalos y destellos de la app; no inventar otros efectos ni usar glassmorphism.
- Revisar el contraste sobre la parte más clara del degradado: el texto secundario sobre la portada va en `#f3f1ff` o blanco.
- No poner etiquetas encima de los títulos: el nombre del capítulo vive en la placa del riel.
- No presentar como reales la videollamada, la llamada a enfermería ni los signos vitales.
