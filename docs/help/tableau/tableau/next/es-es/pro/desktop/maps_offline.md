---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c269e8262bbcd51ce5044c9aee01fffed83618a7e0b57e635c331985d738cf1
title: Almacenamiento de mapas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f86fed3871bd5281cde8c82f9d95eda2b5b1e1f380474b4d03868f4eae3aafc
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Almacenamiento de mapas

Cuando crea vistas de mapas usando el proveedor de mapas en línea, Tableau almacena las imágenes que componen el mapa en una memoria caché. De esa manera, a medida que continúa el análisis, no tiene que esperar a que se recuperen los mapas. Además, al almacenar los mapas, puede realizar cierta cantidad de trabajo cuando está sin conexión. Para obtener más información, consulte [Seleccionar mapas de fondo](https://help.tableau.com/v0.0/pro/desktop/es-es/maps_mapsources.htm).

La memoria caché de los mapas se almacena en los archivos temporales de Internet y se puede borrar en cualquier momento simplemente eliminando los archivos temporales del navegador.

Las imágenes y las leyendas de mapas almacenadas son válidas durante aproximadamente 30 días. Después de ese período, Tableau no utilizará la imagen almacenada, sino que le requerirá que se vuelva a conectar y obtenga un mapa actualizado. De este modo, se evita que las imágenes de los mapas queden desactualizadas.