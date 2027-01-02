---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0c3b05c34083563affe08b4f77a6261739b076aebaa2ff2af0f7b9e805360fc
title: Unir archivos espaciales en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30d38f94576a53ea341e286ce085a199c3314744087d7f3ae514fa99c1f98b0e
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Unir archivos espaciales en Tableau

Los datos espaciales pueden usarse para crear mapas u otros tipos de gráficos en Tableau. Si tiene dos fuentes de datos espaciales, puede unirlas usando sus funcionalidades espaciales (geografía y geometría). Puede unir dos archivos espaciales o utilizar un cálculo espacial para unir un archivo espacial con datos no espaciales que incluyan campos de latitud y longitud.

Tableau admite la conexión a las siguientes fuentes de datos espaciales:

- Archivos de forma
- Tablas MapInfo
- Archivos Keyhole Markup Language (KML)
- Archivos GeoJSON
- Archivos TopoJSON
- Bases de datos geográficas de archivos de Esri

Si tiene WKT (texto conocido) en un archivo CSV o Excel, puede importar los datos y luego traducirlos a datos espaciales en la página Fuente de datos. También puede usar MAKEPOINT para convertir datos que tienen coordenadas de latitud y longitud en datos espaciales. Consulte [Crear una fuente de datos espaciales utilizando MAKEPOINT](https://help.tableau.com/current/public/desktop/es-es/functions_functions_spatial.htm#Create).

Para obtener más información sobre el tipo de archivos espaciales que puede conectar a Tableau y sobre cómo hacerlo, consulte el ejemplo de conector [Archivo espacial](https://help.tableau.com/current/public/desktop/es-es/examples_spatial_files.htm).

**Nota importante:** En Tableau 2021.3 o posterior, puede crear uniones espaciales entre entidades de punto/polígono, polígono/línea, polígono/polígono y línea/polígono. En Tableau 2021.2 y versiones anteriores, solo puede crear uniones espaciales entre puntos y polígonos.

## Unir archivos espaciales

> [!TIP]
> 
> Consejo: Para ver, editar o crear uniones, primero debe abrir una tabla lógica en el lienzo de relación (el área que ve cuando abra o cree una fuente de datos por primera vez) y acceder al lienzo de unión.

1. Abra Tableau y conecte la primera fuente de datos espaciales.
2. Abra el lienzo de combinación para su fuente de datos haciendo doble clic en la tabla en el lienzo para abrir el lienzo de combinación (capa física).
3. En el área superior izquierda de la página de fuente de datos, en Conexiones, haga clic en Añadir.
4. En el menú Añadir una conexión que se muestra, conéctese a la segunda fuente de datos. Arrastre la segunda fuente de datos al lienzo de unión.  
    ![Un diagrama de una unión espacial entre conjuntos de datos espaciales.](/tableau/current/es-es/public/desktop/es-es/Img/spatial_join1.png)

1. Haga clic en el icono Unir.
2. En el cuadro de diálogo Unir que se abre, siga estos pasos:

- Seleccione un tipo de unión.
    
    Para obtener más información sobre cada uno de estos tipos, consulte [Combinar datos](https://help.tableau.com/current/public/desktop/es-es/joining_tables.htm#jointypes).
- En Fuente de datos, seleccione el campo espacial por el que se vaya a establecer la unión.
    
    Nota: Geometría es el nombre de campo predeterminado para las fuentes de archivos espaciales excepto en SQL Server, donde son los usuarios quienes crean nombres de campo. Los archivos espaciales tienen un icono de globo ![Icono de globo que indica que se aplicó la función geográfica al campo.](/tableau/current/es-es/public/desktop/es-es/Img/globe.png) junto a ellos.
- En la segunda fuente de datos, seleccione el otro campo espacial. Si su segunda fuente de datos no es un archivo espacial y contiene campos de latitud y longitud, seleccione Crear cálculo de unión como cláusula de unión para que sus datos puedan utilizarse en una unión espacial. Para obtener más información, consulte [Funciones espaciales](https://help.tableau.com/current/public/desktop/es-es/functions_functions_spatial.htm).
- Haga clic en el signo \= y luego seleccione Intersección en el menú desplegable. Solo puede formar intersección en dos campos espaciales.
    
    ![Cuadro de diálogo de unión de columnas de Tableau con opciones para uniones internas, izquierdas, derechas y externas completas.](/tableau/current/es-es/public/desktop/es-es/Img/spatial_join2.png)

4. Cuando acabe, cierre el cuadro de diálogo Unir.
    
    El mapa se actualiza para mostrar el recuento de avistamientos de aves acuáticas en cada cuenca y está listo para comenzar a analizar sus datos espaciales.
    
    ![Un mapa de Japón, con diferentes tonos de verde que indican la pendiente media.](/tableau/current/es-es/public/desktop/es-es/Img/maps_spatial_analysis.png)
    
    Para obtener más información sobre la creación de diferentes tipos de gráficos, consulte [Crear gráficos y analizar datos](https://help.tableau.com/current/public/desktop/es-es/design_and_analyze.htm).

## Solución de problemas de uniones espaciales

### Error de SQL Server: la geometría es incompatible con geografía

A pesar de que SQL Server admita tanto el tipo de datos de geografía como el de geometría, Tableau solo admite los tipos de datos de geografía de SQL Server procedentes de las siguientes geografías: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258. Si intenta añadir una geografía diferente o un campo de geometría de SQL Server a su análisis, se producirá un error.

### Ordenación de vértices

Es posible que los distintos sistemas espaciales ordenen sus vértices de forma diferente. Si dos archivos espaciales contienen dos órdenes de vértices diferentes, pueden producirse problemas con el análisis. Tableau interpreta la especificación de la ordenación según el orden de la fuente de datos espaciales.

Para obtener más información, consulte [Unión espacial lenta y devuelve resultados invertidos usando datos espaciales KML o SQL importados de Shapefile o GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=en-gb) y [Compatibilidad con análisis espacial avanzado con cambios en líneas y bordes de polígonos en Tableau](https://www.tableau.com/es-es/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) en la base de conocimientos de Tableau.

## Consulte también:

[Archivo espacial](https://help.tableau.com/current/public/desktop/es-es/examples_spatial_files.htm)

[Combinar datos](https://help.tableau.com/current/public/desktop/es-es/joining_tables.htm)

[Crear mapas de Tableau a partir de archivos espaciales](https://help.tableau.com/current/public/desktop/es-es/maps_shapefiles.htm)

[Crear mapas de eje doble (con capas) en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_dualaxis.htm)