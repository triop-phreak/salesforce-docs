---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a83990eb59132a5bc3dbec08fa04f3dcda07b5036c5f73306e41c52186370978
title: Datos de ubicación que admite Tableau para crear vistas de mapa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05d69dc132f25fe543949c4891baafed915aa64aee646b002f03b319efc91b23
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Datos de ubicación que admite Tableau para crear vistas de mapa

Tableau admite códigos de aeropuerto, ciudades, países regiones, territorios, estados, provincias y algunos códigos postales y distritos administrativos de segundo nivel (equivalentes a los condados) de todo el mundo. Tableau también admite códigos de área, áreas estadísticas basadas en núcleos urbanos (CBSA), áreas estadísticas metropolitanas (MSA), distritos electorales y códigos ZIP de Estados Unidos. Además, se admiten todas las coordenadas de latitud y longitud siempre que estén en grados decimales.

**Nota:** Consulte [Acerca de los mapas de Tableau](https://www.tableau.com/es-es/mapdata#data) en el sitio web de Tableau para ver una lista completa de datos de ubicación que admite Tableau por país.

  

## Qué hacer si Tableau no reconoce los datos de ubicación

- **Si Tableau reconoce los datos de ubicación y asigna automáticamente funciones geográficas a los campos** (se dará cuenta porque habrá un icono de globo ![Icono de globo que indica que se aplicó la función geográfica al campo.](/tableau/current/es-es/pro/desktop/es-es/Img/geoicon.png) al lado de los datos en el panel **Datos**), ya está todo preparado para crear una vista de mapa. Solo tiene que hacer doble clic en los campos geográficos y ya tiene un mapa.
- **Si Tableau no reconoce de inmediato los datos de ubicación y no puede crear una vista de mapa**, tiene que asignar funciones geográficas a los campos. Consulte la sección [Asignar una función geográfica a un campo](https://help.tableau.com/current/pro/desktop/es-es/maps_geographicroles.htm#AssignRole) para averiguar cómo asignarlas.
    
    **Nota:** Este procedimiento solo funciona si Tableau admite los datos de ubicación. Si Tableau no admite sus datos, puede intentar un par de cosas para crear mapas a partir de datos en Tableau mientras tanto:
    
    - [Editar los nombres de ubicaciones de su fuente de datos para que coincidan con los de Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps_editlocation.htm)
    - [Geocodificación personalizada de los datos](https://help.tableau.com/current/pro/desktop/es-es/custom_geocoding.htm)
    - [Combinar los datos geográficos](https://help.tableau.com/current/pro/desktop/es-es/maps_customgeocode_ex_datablend.htm)
    - [Usar datos espaciales para crear una vista de mapa](https://help.tableau.com/current/pro/desktop/es-es/maps_shapefiles.htm)
    
    **Nota:** la conexión a datos espaciales solo se admite en la versión 10.2 de Tableau Desktop y en versiones posteriores.

## Consulte también

[Acerca de los mapas de Tableau (datos)](https://www.tableau.com/es-es/mapdata#data)

[Acerca de los mapas de Tableau (socios)](https://www.tableau.com/es-es/mapdata#vendors)

## Otros artículos de esta sección