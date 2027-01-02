---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c8caae3ea80b54ffbcffeae80f6c56f32bbc18d6b90859d7f5332ce04da9c83
title: Analizar marcas en un mapa con tiempo de conducción
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54ad5773c802822a1fcd45cdc694420efeddeff8f2cc33edbe18ab9b82f385e8
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Analizar marcas en un mapa con tiempo de conducción

A partir de la versión 2026.2 de Tableau, puede utilizar la herramienta de selección de tiempo de conducción para seleccionar marcas en un mapa en función del tiempo de viaje desde un punto. Al hacer clic y arrastrar por el mapa, Tableau crea un límite de tiempo de recorrido que selecciona todas las marcas dentro del tiempo de recorrido que especifique.

## Cuándo usar la selección de tiempo de conducción

La herramienta de selección de tiempo de conducción funciona con visualizaciones de mapa que contienen:

- Coordenadas geográficas como latitud y longitud.
- Marcas basadas en la ubicación.
- Capas de mapas estándar.

Esta herramienta es útil cuando desea:

- Analizar ubicaciones dentro de un tiempo de viaje específico.
- Comprender la cobertura de su área de servicio.
- Planificar los territorios de ventas en función del tiempo que se tarda en llegar hasta allí.
- Analizar los sitios de venta al por menor en función de las distancias locales de conducción.

Tenga en cuenta los siguientes puntos al utilizar la herramienta:

- **Límite de tiempo:** El tiempo máximo de viaje es de 60 minutos. Debido a esto, utilice la herramienta a un nivel de zoom que muestre una ciudad en lugar de un estado o país completo.
- **Redes de carreteras**: La herramienta funciona mejor con un entorno construido con carreteras. Para comprobar que existen carreteras en su área de datos, active calles en sus capas de mapas de fondo.
- **Se requiere Internet**: Debe tener una conexión a Internet activa para calcular los límites de conducción.

### Cómo se compara la herramienta de selección de Tiempo de conducción con otras herramientas de selección

La ventaja única de la selección de tiempo de conducción es que tiene en cuenta las redes de carreteras reales, las calles de un solo sentido y las restricciones de las autopistas. Esto proporciona una vista más realista de la accesibilidad a los viajes que una herramienta de círculo estándar.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Herramienta de selección</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rectángulo</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radial</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lazo</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tiempo de conducción</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Forma</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rectángulo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Círculo</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ruta de forma libre</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Polígono de tiempo de recorrido</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Base</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Límite visual</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Distancia en línea recta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Límite visual</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tiempo de viaje y ruta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Se requiere red</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sí</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Extiende la vista anterior</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Sí</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">No</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Sí</td></tr></tbody></table>

Al igual que la herramienta Radial, la herramienta de selección de tiempo de conducción puede seleccionar marcas que se extienden más allá de su vista de mapa actual. No es necesario alejar la vista para capturar marcas distantes. Si la red de carreteras lleva el límite más allá de su vista de pantalla, esas marcas ocultas permanecen seleccionadas.

## Cómo utilizar la selección de tiempo de conducción

### Paso 1: Activar la herramienta de selección

Puede activar la selección de tiempo de conducción de dos maneras:

- **Desde la barra de herramientas:** En la barra de herramientas del mapa, seleccione el icono de selección de tiempo de conducción . ![icono de tiempo de conducción](/tableau/current/es-es/public/desktop/es-es/Img/Maps_iso_icon.png) Esta herramienta aparece junto a las herramientas de selección Rectangular, Radial y Lazo.
- Atajo de teclado: Pulse T.

### Paso 2: Seleccionar un área en el mapa

- **Selección individual:** Haga clic y mantenga presionado su punto de partida en el mapa, luego arrastre hacia afuera para expandir el límite de tiempo de recorrido. Cuanto más se aleje, mayor será el área de tiempo de conducción. Suelte el botón del ratón para finalizar. Tableau selecciona todas las marcas dentro del límite.
- **Selección múltiple**: Para agregar a una selección existente, mantenga presionada la tecla Ctrl (Windows) o Cmd (Mac) mientras arrastra.
- **Borrar una selección**: seleccione un área en blanco en el mapa o cambie a una herramienta de selección diferente para seleccionar un nuevo conjunto de marcas.

A medida que trabaje con la herramienta, notará las siguientes señales de comportamiento:

- El cursor cambia de forma para mostrar que se encuentra en el modo de selección de tiempo de conducción.
- Una línea de límite de color muestra el área de tiempo de recorrido a medida que se arrastra.
- El límite se actualiza dinámicamente en tiempo real para mostrar los cálculos intermedios mientras se ajusta la distancia de arrastre.  
      
    ![Selección de la marca de tiempo de conducción en acción.](/tableau/current/es-es/public/desktop/es-es/Img/maps_iso_demo.gif)

Cálculo de cuántas estaciones de carga de nivel 3 para vehículos eléctricos hay en un radio de 10 minutos en coche del centro de Seattle.

### Solucionar problemas de selección del tiempo de conducción

Recibí un mensaje que decía que necesitaba acceso a la red para la selección de tiempo de conducción

Selección del tiempo de conducción se basa en los servicios de enrutamiento de mapas en vivo para calcular límites precisos. Si pierde el acceso a la red, el icono de la herramienta se vuelve gris e inactivo. Tableau muestra el mensaje: “Se requiere acceso a la red para la selección del tiempo de conducción”. Si se produce este problema, compruebe su conexión a Internet o compruebe con su administrador que el firewall de red permite acceder a Mapbox y a las API de mapas requeridas.

El icono es gris o está inactivo

Compruebe que su conexión a Internet está activa. Asegúrese de que los firewalls de red permitan que el tráfico asigne servicios de enrutamiento.

El límite de selección parece desigual o asimétrico

Los cálculos del tiempo de conducción dependen de los sistemas de carreteras del mundo real. Las calles de un solo sentido, las carreteras, las restricciones de giro y los trazados de carreteras locales dan forma al límite final.

No se ha seleccionado ninguna marca

Compruebe que el mapa contiene marcas activas dentro del área límite y que los datos subyacentes incluyen coordenadas geográficas válidas. También puede intentar arrastrar el cursor más hacia afuera para expandir el radio de tiempo de conducción.

El método abreviado de teclado no inicia la herramienta Tiempo de conducción

A veces, es posible que el método abreviado de teclado no funcione como se esperaba. Si el atajo falla, seleccione el icono directamente desde la barra de herramientas del mapa.