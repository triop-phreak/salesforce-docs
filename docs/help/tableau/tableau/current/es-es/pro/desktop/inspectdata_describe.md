---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c6e779754c6bd86fe2aa879c1c198134566048273573230627078d78fd8f8fe
title: Obtener detalles sobre campos y hojas en un libro de trabajo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aa08911d91aa58aa004aada22812badb931dd2f52f39771703c3bff6c1472bd
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Obtener detalles sobre campos y hojas en un libro de trabajo

Cuando desee ver detalles sobre todos los elementos en uso en una visualización, seleccione el menú **Hoja de cálculo** y, a continuación, haga clic en **Describir hoja**.

Para obtener más información sobre un campo (como la función de datos, tipo de datos, dominio, agregación, fórmula de cálculo), haga clic en **Describir** en el menú contextual de un campo en el panel **Datos**. A continuación, puede compartir esos detalles con otra persona copiando ese texto de resumen.

**Nota:** para obtener información, consulte estas entradas de blog de los Zen Master de Tableau Ryan Sleeper (PlayfairData) y Bridget Cogley (TableauFit): [3 maneras en las que la funcionalidad Describir puede ayudarle a usar Tableau](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/) y [10 sugerencias de introducción en Tableau cuando se le entregan los libros de trabajo de otra persona](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/).

## Mostrar detalles de la hoja

Haga clic en Hoja de trabajo > Describir hoja cuando edite una visualización para ver una descripción del libro de trabajo, la fuente de datos, los campos y el diseño de la hoja de trabajo actual. En este resumen se incluye el subtítulo en la primera línea, pero proporciona otra información de resumen importante. A continuación, puede copiar y pegar esta información en otras aplicaciones.

![Describir una hoja de trabajo a través de la pestaña de hoja de trabajo.](/tableau/current/es-es/pro/desktop/es-es/Img/describesheet.gif)

**Nota:** Si está activada la opción Líneas de tendencia, en el cuadro de diálogo Describir hoja se mostrará información sobre el modelo de línea de tendencia. Para obtener más información, consulte [Evaluar la importancia de las líneas de tendencia](https://help.tableau.com/current/pro/desktop/es-es/trendlines_add.htm#significance). Si está activada la opción Pronóstico, en el cuadro de diálogo Describir hoja se mostrará información sobre los datos estimados. Para obtener más información, consulte [Descripciones de pronóstico](https://help.tableau.com/current/pro/desktop/es-es/forecast_describe.htm).

## Mostrar detalles del campo

Al hacer clic en Describir en el menú contextual de un campo del panel Datos, puede ver una descripción del libro de trabajo, fuente de datos, campos y el diseño de la hoja de trabajo actual. En este resumen se incluye el subtítulo en la primera línea, pero proporciona otra información de resumen importante. A continuación, puede copiar y pegar esta información en otras aplicaciones.

![Describir un campo en el panel Datos.](/tableau/current/es-es/pro/desktop/es-es/Img/describefield.gif)

## Encontrar un campo en el panel Datos

Desde un campo de la vista, se puede ubicar fácilmente ese mismo campo en el panel Datos. Esto puede ser útil cuando se necesita trabajar un campo específico en una larga lista de campos o cuando los campos tienen nombres similares.

Para encontrar un campo en el panel Datos:

1. Haga clic con el botón derecho en el óvalo de la vista para abrir el menú desplegable
2. Seleccione **Buscar en el panel Datos**

El campo en el panel Datos está resaltado, tal como está cuando hace clic en él.

![el menú desplegable para el campo Género y el mismo campo resaltado en el panel Datos](/tableau/current/es-es/pro/desktop/es-es/Img/inspectdata_find-in-data-pane.png)