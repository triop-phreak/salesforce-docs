---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21d7613efe36e60a9023e28323085b54b15435a5dee17af202f305b9771318df
title: Tarjeta Resumen
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eca20195cd46e576cd6e26ec7ccdda19604b07cc364bdabfdb6b184d8f0766f
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Tarjeta Resumen

La tarjeta de resumen, que está disponible en el menú de la barra de herramientas Ocultar o mostrar tarjetas ![Icono de Mostrar/Ocultar tarjetas.](/tableau/current/es-es/public/desktop/es-es/Img/worksheet_windows.png), proporciona una vista rápida de información sobre una selección o sobre toda la fuente de datos.

Al seleccionar datos en la vista, la tarjeta de resumen se actualiza para mostrar solo la información de los datos dentro de la selección:

![Se muestra un diagrama de dispersión y su resumen, y se seleccionan cinco marcas. Una segunda versión de ese diagrama de dispersión muestra un resumen solo para esas 5 marcas.](/tableau/current/es-es/public/desktop/es-es/Img/viewmarks_11.png)

De forma predeterminada, en la tarjeta de resumen se muestran los valores de Suma, Promedio, Mínimo, Máximo y Mediana de los datos en la vista. Los valores de la tarjeta de resumen se actualizan para mostrar estos valores en la selección actual de puntos de datos. (Para calcular el promedio, se suman todos los valores relevantes y, a continuación, se divide por el número total de valores. Para calcular la mediana, se ordenan los valores de menor a mayor y, a continuación, se selecciona el valor medio). El valor de Recuento, en la parte superior de la tarjeta, indica el número de marcas de la vista o la selección.

Se puede usar el menú desplegable de la tarjeta de resumen para mostrar estadísticas adicionales:

- **Desviación estándar**
    
    Medida de datos distribuidos alrededor de su promedio, que se mide en las mismas unidades que los datos en sí. El ejemplo de desviación estándar es una estimación imparcial de la desviación estándar de población si se produce una ligera corrección. Esta desviación estándar incluye la corrección.
- **Primer cuartil**
    
    Medida de ubicación que suele usarse con otros cuartiles para proporcionar una medida sólida de difusión. Sólida en este caso significa no tan sensible a los valores anómalos como la desviación estándar. El primer cuartil es el percentil número 25 (normalmente, la línea inferior de un diagrama de caja).
- **Tercer cuartil**
    
    Medida de ubicación que suele usarse con otros cuartiles para proporcionar una medida sólida de difusión. Sólida en este caso significa no tan sensible a los valores anómalos como la desviación estándar. El tercer cuartil es el percentil n.º 75 (normalmente, la línea superior en un diagrama de caja).
- **Sesgo**
    
    Medida de la tendencia de los datos a tener valores extremos en un lado. Un sesgo positivo significa que los valores extremos están a la derecha, mientras que un sesgo negativo significa que los valores extremos están a la izquierda.
- **Exceso de curtosis**
    
    Medida de la tendencia de los datos a tener valores más extremos o atípicos que una distribución normal. Una distribución normal tiene una curtosis de 3, por lo que este valor es curtosis menos tres.