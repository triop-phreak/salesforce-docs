---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea5b7967cd822224129de3aa5923a2724a4e0c600318c16b14a58d266f34c708
title: Dar formato a campos geográficos en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1fd1b671de8e005981453569c2d829ed6d31e3b2fff144dfaa11ad3c7024e3e
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Asignar funciones geográficas

En este artículo se describe cómo asignar una función geográfica a un campo de Tableau de modo que pueda utilizarla para crear una vista de mapa.

Una _función geográfica_ asocia cada valor de un campo a un valor de latitud y de longitud. Al asignar una función geográfica a un campo, Tableau asigna valores de latitud y longitud a cada ubicación de los datos en función de datos ya integrados en el servidor de mapas de Tableau.

## Asignar una función geográfica a un campo

Asignar una función geográfica basada en el tipo de ubicación (por ejemplo, un estado en vez de un código postal) le ayuda a asegurarse de que los datos estén bien trazados en la vista de mapa. Por ejemplo, puede asignar la función geográfica Ciudad a un campo que contenga una lista de nombre de ciudades.

Cuando se asigna una función geográfica a un campo, Tableau crea automáticamente una vista de mapa al añadir el campo a **Detalle** en la tarjeta **Marcas**. Dicho de otro modo, Tableau _geocodifica_ la información de ese campo.

**Para asignar una función geográfica a un campo:**

- En el panel Datos, haga clic en el icono de tipo de datos que hay junto al campo, seleccione Función geográfica y después seleccione la función geográfica que quiera asignar al campo.

![Menú Funciones geográficas para seleccionar el tipo de función geográfica.](/tableau/current/es-es/pro/desktop/es-es/Img/georoles1.png)

Al asignar una función geográfica a un campo, Tableau añade automáticamente dos campos al área Medidas del panel Datos: Latitud y Longitud (generados).

Estos campos contienen valores de latitud y longitud y se les asigna las funciones geográficas Latitud y Longitud. Si hace doble clic en cada uno de estos campos, Tableau los añadirá a los estantes Columnas y Filas y creará una vista de mapa mediante el mapa de fondo de Tableau.  
![Medidas de latitud y longitud generadas por Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/georoles2.png)

## Tipos de funciones geográficas de Tableau

En la tabla siguiente se describen los roles geográficos disponibles en Tableau. Muchos de los roles son internacionales, pero algunos se limitan únicamente a EE. UU.

Puede asignar roles geográficos a sus campos en función del tipo de datos geográficos que contengan. Por ejemplo, puede asignar el rol geográfico Aeropuerto a un campo que contenga códigos de la Asociación Internacional de Transporte Aéreo (IATA).

Si los datos de ubicación no se ajustan a uno de estos roles, es posible que deba importar la geocodificación personalizada para representar los datos en un mapa. Para obtener más información, consulte [Geocodificar ubicaciones que Tableau no reconozca y trazarlas en un mapa](https://help.tableau.com/current/pro/desktop/es-es/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Rol geográfico</b></td><td class="BodyD-Column1-Body1"><b>Asigne este rol a un campo si contiene:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Aeropuerto</td><td class="BodyD-Column1-Body2">Códigos de aeropuertos de IATA (International Air Transport Association, Asociación Internacional de Transporte Aéreo) u OACI (Organización de Aviación Civil Internacional).</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Código de área (EE.&nbsp;UU.)</td><td class="BodyD-Column1-Body1">Códigos de área telefónica de EE. UU.; solo números.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (EE.&nbsp;UU.)</td><td class="BodyD-Column1-Body2">Áreas estadísticas basadas en núcleos urbanos de EE. UU. (CBSA), que incluyen las áreas estadísticas metropolitanas (MSA), según la definición de la Oficina de Administración y Presupuesto de EE.&nbsp;UU. Los códigos y nombres de áreas estadísticas basadas en núcleos urbanos (CBSA) y de áreas estadísticas metropolitanas (MSA) se reconocen.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Ciudad</td><td class="BodyD-Column1-Body1">Ciudades de todo el mundo con una población igual o superior a 15 000 habitantes. Los nombres están en inglés (Reino Unido o EE.&nbsp;UU.), francés, alemán, español, portugués de Brasil, japonés, coreano y chino (Simplificado y Tradicional).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Distrito electoral (EE.&nbsp;UU)</td><td class="BodyD-Column1-Body2">Distritos electorales de EE. UU.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">País/Región</td><td class="BodyD-Column1-Body1">Países, regiones y territorios de todo el mundo. Los nombres están en inglés (Reino Unido o EE.&nbsp;UU.), francés (Canadá y Francia), alemán, español, portugués de Brasil, japonés, coreano y chino (Simplificado y Tradicional), sueco, tailandés y holandés. Tableau también reconoce FIPS 10, ISO 3166-1 alfa 2 e ISO 3166-1 alfa 3. Los nombres se incluyen en varias formas, incluidas abreviaciones largas, cortas y variadas.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Provincia/Municipio/Condado</td><td class="BodyD-Column1-Body2">Divisiones administrativas de segundo nivel para los países seleccionados. Por ejemplo, "counties" de EE. UU., "départements" franceses, "kreise" alemanes, etc.<br><br><b>Nota:</b> Las definiciones de las divisiones administrativas de segundo nivel varían según el país. En Tableau, todas las divisiones administrativas de segundo nivel se geocodifican con el rol geográfico Provincia/Municipio/Condado. Para obtener más información, consulte la sección <a href="https://help.tableau.com/current/pro/desktop/es-es/maps_data.htm#Counties" class="xref">Datos de ubicación que admite Tableau para crear vistas de mapa</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">Códigos NUTS (Nomenclatura de unidades territoriales para estadísticas), niveles de 1 a 3. Se admiten los códigos y nombres, incluidos sinónimos.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitud</td><td class="BodyD-Column1-Body2">Latitud en grados decimales. Solo disponible para los campos numéricos.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitud</td><td class="BodyD-Column1-Body1">Longitud en grados decimales. Solo disponible para los campos numéricos.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CC. AA./Estado/Provincia/Dpto.</td><td class="BodyD-Column1-Body2">Estados, provincias y otras divisiones administrativas de todo el mundo de primer nivel. Los nombres están en inglés (Reino Unido o EE.&nbsp;UU.), francés, alemán, español, portugués de Brasil, japonés, coreano y chino (Simplificado y Tradicional). <b>Nota:</b> Algunos nombres están disponibles solo en su forma local.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Código Postal</td><td class="BodyA-Column1-Body1">Códigos ZIP y códigos postales de los países seleccionados. Por ejemplo, los códigos ZIP estadounidenses de cinco dígitos, los códigos postales australianos de cuatro dígitos, los códigos postales alemanes de cinco dígitos, etc. Para obtener más información, consulte la sección <a href="https://help.tableau.com/current/pro/desktop/es-es/maps_data.htm#ZIP" target="_blank" class="xref">Datos de ubicación que admite Tableau para crear vistas de mapa</a>.</td></tr></tbody></table>

## Consulte también:

[Datos de ubicación que admite Tableau para crear vistas de mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_data.htm)

[Geocodificar ubicaciones que Tableau no reconozca y trazarlas en un mapa](https://help.tableau.com/current/pro/desktop/es-es/custom_geocoding.htm)

[Combinar datos geográficos](https://help.tableau.com/current/pro/desktop/es-es/maps_customgeocode_ex_datablend.htm)

[Crear mapas de Tableau a partir de archivos espaciales](https://help.tableau.com/current/pro/desktop/es-es/maps_shapefiles.htm)

[Editar ubicaciones desconocidas o ambiguas](https://help.tableau.com/current/pro/desktop/es-es/maps_editlocation.htm)