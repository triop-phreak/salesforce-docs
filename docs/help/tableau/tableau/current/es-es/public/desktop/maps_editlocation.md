---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8ad70422f21d80257ce07f18d49596fb9d535ef6ef870c54374a4b2175a683c
title: Editar ubicaciones desconocidas o ambiguas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88ccaec1b82baf2187bf2b677807c1e3083c1d25335ef7f1dfe7ab7f32e195b3
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Editar ubicaciones desconocidas o ambiguas

A veces, Tableau no podrá reconocer uno o más de los nombres de ubicación en sus datos. Cuando esto ocurre, dichos valores se marcan como **desconocidos** en la esquina inferior derecha de la vista de mapa. Esto puede suceder si hay una ubicación o una abreviatura que Tableau no reconoce, o si la ubicación es ambigua y podría existir en varios lugares.

Cuando esto sucede, puede agregar información adicional a la vista para definir ubicaciones o editar los nombres de ubicación desconocidos para relacionarlos con ubicaciones conocidas.

## Agregar más campos a la vista

Si el conjunto de datos incluye ubicaciones ambiguas (por ejemplo, "Aberdeen", que podría aparecer en varios estados o países), puede agregar otro campo geográfico, como Estado o País, a la vista para definir la ubicación correcta para esos datos. Si hay una jerarquía en el panel Datos, Tableau usará automáticamente los niveles apropiados de la jerarquía para resolver las ubicaciones ambiguas.

## Editar ubicaciones en el menú Valores especiales

A veces, se puede advertir de ubicaciones desconocidas debido a un error ortográfico u otro problema. Cuando esto ocurre, puede corregir las ubicaciones desconocidas o ambiguas en sus datos mediante el menú Valores especiales. Para hacerlo: 

1. En la esquina inferior derecha de la vista, haga clic en el indicador de valores especiales que enumera la cantidad de ubicaciones desconocidas en el mapa. De este modo se abre el menú Valores especiales.
2. En el cuadro de diálogo Valores especiales, seleccione Editar ubicaciones.
    
    ![Un mapa de los Estados Unidos con círculos azules que indican puntos de datos y muestra un mensaje sobre tres ubicaciones no identificadas.](/tableau/current/es-es/public/desktop/es-es/Img/editlocation1.png)

**Nota:** Si el indicador de valores especiales no está visible, también puede seleccionar Mapa \> Editar ubicaciones.

El cuadro de diálogo Editar ubicaciones permite clarificar valores no reconocidos y ambiguos en las ubicaciones de Tableau.

### Editar ubicaciones ambiguas

Tanto las ubicaciones no reconocidas como las ambiguas puede indicarse en el cuadro de diálogo Editar ubicaciones.

Puede arreglar algunas ubicaciones ambiguas especificando el País/Región o el CC. AA./Estado/Provincia/Dpto. para cada ciudad desde un campo específico de los datos, ya sea aplicando una codificación a un valor si los datos solo abarcan un estado o un país, o diciendo a Tableau a qué campos se aplica esa información. Esta opción se encuentra en la sección Funciones geográficas del cuadro de diálogo Editar ubicaciones. Por ejemplo, si tiene varias ciudades que son ambiguas, puede especificar una CC. AA./Estado/Provincia/Dpto. para corregirlo.

![Ventana Editar ubicaciones con la lista desplegable Estado/Provincia expandida, mostrando un cambio de Ninguno a De (estado o provincia).](/tableau/current/es-es/public/desktop/es-es/Img/editlocation4.png)

Si hay ubicaciones ambiguas o desconocidas en las pestañas País/Región o CC. AA./Estado/Provincia/Dpto. del menú Editar ubicaciones, corregir estas primero puede resolver algunas ubicaciones ambiguas en funciones geográficas más pequeñas, como ciudades.

### Editar ubicaciones desconocidas

En el cuadro de diálogo Editar ubicaciones, haga clic en una de las celdas No reconocidas para asignar una ubicación conocida a los datos desconocidos. Cuando hace clic en una celda no reconocida, se abre un cuadro de búsqueda. A medida que vaya escribiendo en este cuadro, Tableau genera una lista de posibles ubicaciones. Seleccione una ubicación de la lista.

![Ventana Editar ubicaciones con opciones para configurar funciones geográficas y una lista desplegable con opciones de ciudad expandidas en la sección Hacer coincidir valores con ubicaciones.](/tableau/current/es-es/public/desktop/es-es/Img/editlocation2_482x412.png)

Como alternativa, también puede introducir la latitud y longitud para asignar manualmente un valor a una ubicación precisa en el mapa. Para ello, comience a escribir en la celda no reconocida y seleccione Ingresar latitud y longitud en el menú desplegable.

![Cuadro de diálogo Especificar latitud y longitud para datos geográficos no reconocidos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_editlocation.png)

**Nota:** Cuando escriba una latitud y longitud, especifique los valores en formato decimal. Por ejemplo, Addis Ababa se encuentra en la latitud: 9.033140, longitud: 38.750080.

### Limitar las ubicaciones de la lista

De manera predeterminada, todas las ubicaciones posibles aparecen en el menú desplegable. Para limitar la lista a las ubicaciones que todavía no coinciden con sus datos, seleccione la opción Mostrar solo ubicaciones no coincidentes en la lista desplegable en la esquina inferior izquierda del cuadro de diálogo Editar ubicaciones.

## Consulte también:

[Asignar funciones geográficas](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm)

[Datos de ubicación que admite Tableau para crear vistas de mapa](https://help.tableau.com/current/public/desktop/es-es/maps_data.htm)