---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0badb073f684a433fd9d40721a6ca83592231027a5202bae6bb3f1430d60f3dd
title: Guardar una fuente de mapas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34d070ada76aec6cce6da156dbb8a4ace3e2520a17881347229ad0c4059fd44e
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Guardar una fuente de mapas

Después de añadir un mapa de Mapbox o un servidor WMS al libro de trabajo, puede guardarlo como una fuente de mapas de Tableau (.tms).

Guardar un mapa de Mapbox o un servidor WMS como una fuente de mapas de Tableau le permite compartir el mapa con otras personas, de modo que puedan importarlo rápidamente a sus libros de trabajo y usarlo para crear nuevas vistas de mapa. Para obtener más información sobre cómo importar una fuente de mapas de Tableau a un libro de trabajo, consulte [Importar una fuente de mapas](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_import.htm).

1. Seleccione Mapa > Mapas de fondo > Servicios de mapas. Así se abre el cuadro de diálogo Servicios de mapas.
2. Seleccione el mapa que quiera guardar como fuente de mapas de Tableau y, a continuación, haga clic en Exportar. Así se abre el cuadro de diálogo Exportar conexión.
3. Escriba un nombre para el archivo, seleccione una ubicación y haga clic en Guardar.

La fuente de mapas de Tableau incluye todas las opciones de configuración de capas de mapas predeterminadas que haya especificado en el libro de trabajo. Por ejemplo, la fuente de mapas incluirá cualquier conjunto personalizado de capas de mapas que haya especificado para que se muestren de manera predeterminada. Para obtener más información, consulte [Personalizar el aspecto del mapa](https://help.tableau.com/current/public/desktop/es-es/maps_options.htm#SetDefaultMapLayers) del tema Definir capas de mapas.

**Nota:** Si cambia la configuración predeterminada de las opciones de capas de los mapas, debe exportar el mapa nuevamente para que incluya la nueva configuración en el archivo de fuente de mapas de Tableau.

## Consulte también:

[Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm)