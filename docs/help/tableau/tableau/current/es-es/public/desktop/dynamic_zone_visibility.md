---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08ed831daef29a9df134f8e7fee6028ed603458f382c5ee01afb312e383d0845
title: Usar visibilidad de zona dinámica
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 262de3f29c1a433b8f8cc30f515a60410c5e802d22fbb439143104fc4f40022d
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Usar visibilidad de zona dinámica

El espacio del dashboard es valioso, especialmente cuando desea revelar progresivamente información sobre los datos. Con Visibilidad de zona dinámica, puede ocultar o revelar zonas (elementos de dashboard flotantes o en mosaico) en función del valor de un campo o parámetro. A medida que interactúa, las zonas de su dashboard aparecen o desaparecen. El resultado es un dashboard dinámico que no compromete el diseño deseado.

Si bien puede [mostrar u ocultar objetos haciendo clic en un botón en un dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboards_create.htm#Show), Visibilidad de zona dinámica le permite mostrar y ocultar objetos automáticamente. Esto es ideal para dashboards que utilizan diferentes grupos de usuarios. Por ejemplo, es posible que desee mostrar diferentes zonas a diferentes grupos de usuarios cuando visitan su dashboard.

Y puede usar la visibilidad de zona dinámica con [acciones de parámetros](https://help.tableau.com/current/pro/desktop/es-es/actions_parameters.htm). Por ejemplo, cuando un usuario hace clic en una marca en una visualización, aparece una zona previamente oculta. Esto es ideal para dashboards complejos porque le permite elegir cuándo se revelan niveles más profundos de datos.

## Tipos de campo compatibles

Para ser utilizado para la visibilidad de zona dinámica, un campo o parámetro debe ser:

- Booleano.
- Valor único.
- Independiente de la visualización, lo que significa que el campo devuelve un valor constante independiente de la estructura de la visualización, como un cálculo de nivel de detalle (LOD) fijo.

## Configurar una zona de dashboard dinámico

El siguiente ejemplo tiene dos hojas que usan [datos de Superstore](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-connect.htm): la primera hoja tiene un gráfico de barras con Ventas por categoría y la segunda hoja tiene un gráfico de barras con Ventas por subcategoría. Al usar Visibilidad de zona dinámica, la segunda hoja es visible solo después de hacer clic en una marca en la zona Ventas por categoría. Este ejemplo se basa en un campo calculado booleano, que se utiliza como campo de origen para una acción de parámetro. Para que el cálculo se utilice como campo de origen para la acción del parámetro, el cálculo debe agregarse a la tarjeta de calificaciones.

1. En la hoja Ventas por categoría, [cree un parámetro](https://help.tableau.com/current/pro/desktop/es-es/parameters_create.htm). En este ejemplo, el parámetro Tipo de datos debe establecerse en Booleano.
2. En la hoja Ventas por categoría, [cree un campo calculado](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_formulas.htm). En este ejemplo se utiliza el siguiente cálculo: `True`
3. En la hoja Ventas por categoría, arrastre el cálculo que creó a Detalles en la tarjeta Marcas.
4. Cree un dashboard.
5. Arrastre la hoja que siempre quiera que esté visible en su dashboard. En nuestro ejemplo, queremos que las ventas por categoría sean visibles.
6. Desde su dashboard, haga clic en la zona Ventas por categoría (objeto del dashboard). Luego, desde el menú Hoja de trabajo en su dashboard, [cree una acción de parámetro](https://help.tableau.com/current/pro/desktop/es-es/actions_parameters.htm). Este ejemplo utiliza la siguiente acción Cambiar parámetro:  
    La hoja de origen está configurada para usar el dashboard que creó y la hoja Ventas por categoría.  
    El parámetro de destino es el parámetro que creó.  
    El campo de origen es el cálculo que creó.  
    ![Una acción de parámetro configurada como se describe en el texto que precede a esta imagen](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_zone_action.png)
7. Arrastre la hoja de trabajo Ventas por subcategoría a su dashboard.
8. Haga clic en la zona Ventas por categoría. En la esquina superior derecha, haga clic en la flecha desplegable y seleccione Usar como filtro.
9. Haga clic en la zona Ventas por subcategoría y luego haga clic en la pestaña Diseño.
10. Marque la casilla para Controlar la visibilidad usando el valor.
11. En el menú desplegable, elija el parámetro que creó para controlar la visibilidad de la zona.

**Nota:** Si la opción Controlar la visibilidad usando el valor no contiene el campo que desea usar, asegúrese de que el campo sea un tipo de campo admitido.

![La casilla "Controlar visibilidad usando valor" está marcada y un parámetro llamado "Ocultar zona con parámetro" está seleccionado](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_zone_visibility.png)

Ahora, cuando hace clic en una marca de categoría en la zona Ventas por categoría, la zona Ventas por subcategoría aparece en su dashboard.

![Una animación de hacer clic en una marca en un dashboard que hace que aparezca otro gráfico usando Visibilidad de zona dinámica](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_zone_demo.gif)

## Comprender las limitaciones y los casos extremos

La visibilidad de la zona dinámica no funciona cuando se utiliza la hoja de trabajo en una [historia](https://help.tableau.com/current/pro/desktop/es-es/stories.htm) (una secuencia de visualizaciones que funcionan juntas para transmitir información).