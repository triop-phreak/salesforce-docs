---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65ef0eefcbf5de4c497af28ae8643697f4edaf0cee8850b045f0328f3a90ca60
title: Combinación de datos y Geocodificación personalizada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_customgeocode_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_customgeocode_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12ebcc9ffb10b8bb36e4cd3088c4dc830c8496e7a82e9323a0461bb45b554e65
description: Compare data blending and custom geocoding for plotting your own locations on a map.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Combinación de datos y Geocodificación personalizada

Si tiene ubicaciones geográficas en los datos que no se geocodifican automáticamente en Tableau, hay dos maneras de trazarlas en una vista de mapa: la combinación de datos y la geocodificación personalizada. Ambos métodos le permiten trazar sus propias ubicaciones en un mapa. La combinación de datos es más fácil de configurar y permite trabajar con datos de cualquier fuente de datos. La geocodificación personalizada permite agregarlas a roles existentes y crear jerarquías. La geocodificación personalizada puede ser más fácil de usar una vez configurada e importada.

En este tema se explica la diferencia entre combinar información geográfica con otra fuente de datos e importar datos de geocodificación personalizada a Tableau.

A continuación, presentamos una breve comparación entre la combinación de datos y la geocodificación personalizada.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Capacidad</b></td><td class="BodyE-Column1-Body1"><b>Combinación de datos</b></td><td class="BodyD-Column1-Body1"><b>Geocodificación personalizada</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Trazar las propias ubicaciones en una vista de mapa</td><td class="BodyE-Column1-Body2">Sí</td><td class="BodyD-Column1-Body2">Sí</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Usar cualquier dato</td><td class="BodyE-Column1-Body1">Sí</td><td class="BodyD-Column1-Body1">No, solo archivos de texto</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Agregar funciones geográficas nuevas</td><td class="BodyE-Column1-Body2">No</td><td class="BodyD-Column1-Body2">Sí</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Agregar a una función geográfica existente</td><td class="BodyE-Column1-Body1">No</td><td class="BodyD-Column1-Body1">Sí</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Crear jerarquías geográficas nuevas</td><td class="BodyE-Column1-Body2">No</td><td class="BodyD-Column1-Body2">Sí</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Se puede reutilizar para otros libros de trabajo</td><td class="BodyB-Column1-Body1">No</td><td class="BodyA-Column1-Body1">Sí</td></tr></tbody></table>

## Combinación de datos

Combinar datos es la manera más sencilla de trazar datos en una vista de mapa. La combinación de datos es perfecta para agregar un único nivel de información geográfica con una latitud y una longitud. Puede usar cualquier fuente de datos, pero en la geocodificación personalizada solo puede usar archivos de texto. Puede compartir las fuentes de datos geográficos con otros libros de trabajo en Tableau Server. También puede acelerar el rendimiento de los mapas creando un extracto que contenga solo los datos de geocodificación.

A continuación, presentamos un procedimiento de alto nivel para combinar datos geográficos. Si quiere ver un ejemplo más detallado, consulte [Combinar datos geográficos](https://help.tableau.com/current/public/desktop/es-es/maps_customgeocode_ex_datablend.htm).

### Para combinar datos geográficos

1. Cree una fuente de datos que defina sus datos geográficos.
2. En Tableau Desktop, conéctese a los datos originales que quiere asignar y luego conéctese a la fuente de datos que define sus datos geográficos.
3. Combine las dos fuentes de datos. Para obtener más información, consulte [Combinar datos](https://help.tableau.com/current/public/desktop/es-es/multiple_connections.htm).
4. Trace los datos en una vista de mapa.

## Geocodificación personalizada

La geocodificación personalizada es una manera más flexible de trazar los datos en un mapa. Está disponible para todos los libros de trabajo de un equipo una vez importados los datos de la geocodificación personalizada. Los datos de geocodificación personalizada se copian en todos los libros de trabajo empaquetados (.twbx) o publicados que usen una función geográfica personalizada. Esto hará que el tamaño de los libros de trabajo aumente unos 40 MB.

Si actualiza Tableau Desktop, puede que sea necesario actualizar la geocodificación personalizada para aprovechar los parches aplicados a los datos de geocodificación en Tableau.

En la geocodificación personalizada, se pueden usar columnas adicionales para definir ubicaciones geográficas más grandes. Por ejemplo, si crea un conjunto de zonas de censo para Estados Unidos, quizás deba definir el condado en el que se encuentran. Se pueden incluir columnas adicionales para definir ubicaciones geográficas más grandes en el archivo de importación.

También puede usar varios archivos para varias funciones geográficas que tengan una relación coincidente, lo que significa que comparten datos geográficos de un nivel más amplio, por ejemplo, de país, CC. AA./Estado/Provincia/Dpto. Una vez importados los datos de geocodificación personalizada, verá funciones geográficas adicionales que se pueden asignar a los datos geográficos.

Por último, la geocodificación le permite agregar lugares adicionales a un rol geográfico existente, como ciudades nuevas al rol de ciudad. También permite definir una jerarquía de funciones geográficas que amplíe las jerarquías integradas (p. ej., zonas de censo en condados) o que defina una nueva jerarquía (p. ej., subterritorios dentro de territorios).

Para obtener más información sobre la geocodificación personalizada, consulte [Geocodificar ubicaciones que Tableau no reconozca y trazarlas en un mapa](https://help.tableau.com/current/public/desktop/es-es/custom_geocoding.htm).

## Consulte también

[Asignar funciones geográficas](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm)