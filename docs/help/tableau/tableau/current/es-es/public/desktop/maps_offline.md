---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a595033284570eeed64a2fd61ec136b7a9243a8028d712741f7c064292dc7796
title: Almacenamiento de mapas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dcabfc231da27fcc562bc6df5758bb08197873ab369bacb6b9c14d1cb933f64
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Almacenamiento de mapas

Cuando crea vistas de mapas usando el proveedor de mapas en línea, Tableau almacena las imágenes que componen el mapa en una memoria caché. De esa manera, a medida que continúa el análisis, no tiene que esperar a que se recuperen los mapas. Además, al almacenar los mapas, puede realizar cierta cantidad de trabajo cuando está sin conexión. Para obtener más información, consulte [Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm).

La memoria caché de los mapas se almacena en los archivos temporales de Internet y se puede borrar en cualquier momento simplemente eliminando los archivos temporales del navegador.

Las imágenes y las leyendas de mapas almacenadas son válidas durante aproximadamente 30 días. Después de ese período, Tableau no utilizará la imagen almacenada, sino que le requerirá que se vuelva a conectar y obtenga un mapa actualizado. De este modo, se evita que las imágenes de los mapas queden desactualizadas.