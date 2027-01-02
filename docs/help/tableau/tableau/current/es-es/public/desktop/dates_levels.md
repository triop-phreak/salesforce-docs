---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bddfae2320e1a38e5603d8845ebd77181e747249dab168200baa00c88688c63a
title: Cambiar los niveles de fecha
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bc56f02dd111645b779c969e3d267489f9b837f5e0486968668bbde7738b8db
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Cambiar los niveles de fecha

Para cambiar el nivel de fecha de un campo, arrástrelo a Filas o Columnas (o a otro estante), haga clic en su menú contextual y, a continuación, seleccione un nivel.

Cada nivel tiene una vista previa para indicar el efecto de la configuración.

![Seleccionar nivel de datos.](/tableau/current/es-es/public/desktop/es-es/Img/date_level_selection.gif)

**Más información**: Para ver conceptos relacionados con las fechas, consulte [Dates in Tableau make me want to tear my hair out!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) (en inglés), del Zen Master de Tableau Josh Milligan, en el blog [VizPainter](https://vizpainter.com/). Para ver una demostración detallada de cómo funcionan las partes y valores de fecha, consulte la presentación en vídeo gratuita [Greatest of All Time Analytics: Conquering Date Calculations](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (en inglés) (58 minutos).

En Tableau Desktop, las fuentes de datos de cubo (multidimensionales) solo son compatibles con Windows. En el caso de fechas (multidimensionales) de cubo, los niveles disponibles en el menú contextual los determinan los niveles definidos en la jerarquía de fechas.

## Ajustes de nivel de fecha

Los ajustes de nivel de fecha se organizan por secciones para las partes y valores de fecha.

Las partes de fecha le brindan datos agregados al nivel de una parte específica de una fecha. Por ejemplo, el mes de mayo de cualquier año o el octavo día de cualquier mes.

![Menú desplegable con las siguientes opciones de fecha resaltadas: año, trimestre, mes, día y más.](/tableau/current/es-es/public/desktop/es-es/Img/date_level_date_part.png)

_Partes de fecha_

Los valores de fecha le dan la fecha en sí, truncada a un nivel específico, como mayo de 2015 o el 8 de mayo de 2015.

![Menú desplegable con los siguientes valores de fecha resaltados: año, trimestre, mes, número de semana, día y más.](/tableau/current/es-es/public/desktop/es-es/Img/date_level_date_value.png)

Valores de fecha (también conocidos como fechas truncadas o Date Truncs)

Para obtener el mayor nivel de detalle, también conocido como datos a nivel de fila o a nivel de registro, puede seleccionar Fecha exacta.

![Menú desplegable con la opción de fecha exacta resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/date_level_exact.png)

Fecha exacta

Cuando selecciona un nivel particular, Tableau realiza un cálculo en el campo de fechas. Supongamos que una fila determinada de su fuente de datos tiene una entrada de fecha de 23/01/16. El año es 2016, el trimestre es 1 porque enero está dentro del primer trimestre y el número de semana es 4 porque el 23 de enero está en la cuarta semana.

El modo de calcular el nivel de fecha depende de la configuración de las propiedades de fecha para la fuente de datos. Para obtener más información, consulte [Propiedades de fecha para fuente de datos](https://help.tableau.com/current/public/desktop/es-es/date_properties.htm).

**Nota:** No todos los niveles de fecha son siempre relevantes. Por ejemplo, si el formato de fecha no incluye información de tiempo como hora, minuto o segundo, entonces estas opciones no agregarán ningún dato a su vista.

## Usar múltiples niveles de fecha en la misma visualización

Puede trabajar con fechas en variados niveles de detalle al mismo tiempo. Para ello, haga clic en el control ![Un símbolo más.](/tableau/current/es-es/public/desktop/es-es/Img/symbol_plusminus.png) en un campo de fecha de la vista. Esto se denomina "explorar en una fecha". Por ejemplo, si explora en una fecha discreta YEAR(Fecha de pedido), Tableau añade un segundo campo a la derecha de la fecha inicial, QUARTER(Fecha de pedido). Puede seguir explorando hasta alcanzar la mayor granularidad disponible para el campo de fecha.

También puede arrastrar los campos de fecha al estante Filas o Columnas varias veces para anidarlos y profundizar en ellos en diversos niveles de detalle.

Por ejemplo, la vista que se muestra a continuación baja desde el nivel anual para mostrar también el nivel trimestral.

![Un gráfico de líneas que muestra las ganancias y las ventas por trimestre de 2012 a 2015.](/tableau/current/es-es/public/desktop/es-es/Img/dates_3.png)

Eliminando uno de los campos de fecha y luego seleccionando Mes en el menú contextual de los campos de fecha restantes, puede ver los datos para cada mes a lo largo de todos los años.

![Un gráfico de líneas que muestra las ganancias y las ventas por mes.](/tableau/current/es-es/public/desktop/es-es/Img/dates_4.png)

Para mostrar aún más detalle, seleccione Mes de la sección inferior continua del menú contextual del campo.

![Un menú contextual de campo con opciones para filtrar datos por mes, trimestre, año y más.](/tableau/current/es-es/public/desktop/es-es/Img/dates_4point5.png)

Tableau mostrará las fechas a lo largo del rango de años disponibles, a un nivel de granularidad de mes a mes.

![Un gráfico de líneas que muestra las tendencias de ganancias y ventas.](/tableau/current/es-es/public/desktop/es-es/Img/dates_5.png)