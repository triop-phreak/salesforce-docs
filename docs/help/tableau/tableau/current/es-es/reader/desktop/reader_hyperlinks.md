---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e35b4ec77f672393df6a89ddf34c071d7fd2c0393d36d9e7af54afd5517b5da
title: Usar acciones para acceder a datos vinculados
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/es-es/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3731a0ba02af45c7eda2e64cec34af1894bed9fe84cbf690298c47ee695d9756
description: Algunas vistas pueden contener acciones, que relacionan información de una vista con otras vistas o enlazan a información externa
---
[Saltar al contenido principal](#main-content)

# Usar acciones para acceder a datos vinculados

Algunas vistas pueden contener _acciones_, que relacionan información de una vista con otras vistas o enlazan a información externa. Las acciones agregan contexto a los datos y pueden conectar los resultados de los análisis a las páginas Web, y otras hojas de trabajo. Por ejemplo, en una vista en la que se muestran las ventas de casas en un barrio determinado podría haber vínculos a datos censales del barrio, a una imagen satelital de la casa y a otra hoja de trabajo en la que se muestran casas similares en la zona.

En el Reader puede ver tres tipos de acciones:

- Acciones de filtro: una acción de filtro usa una selección de una vista para filtrar datos relacionados en otra vista.
- Acciones de resaltado: una acción de resaltado usa una selección de una vista para resaltar datos relacionados en otra vista.
- Acciones de URL. una acción de URL apunta a una página Web, un archivo u otro recurso web.

Una acción se puede configurar para que se ejecute simplemente al situar el cursor sobre una marca, seleccionar una marca o hacer clic con el botón derecho en una marca y seleccionar una opción de menú.

Nota: los hipervínculos no siempre son visibles para cada hoja de trabajo y marca. Debido a que los hipervínculos se asignan a campos específicos en la fuente de datos, los vínculos solo están disponibles para las hojas de trabajo que usan los campos asignados y para las marcas que contienen los parámetros necesarios.

Por ejemplo, en la siguiente vista se muestra un vínculo de URL de una vista de mapa en el Reader a una imagen satelital de una ubicación específica.

![](/tableau/current/es-es/reader/desktop/es-es/Img/links3_522x470.png)