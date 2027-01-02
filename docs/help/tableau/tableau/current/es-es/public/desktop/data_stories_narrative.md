---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20b1357f47ae923d534f8b155eee5553125fd0d1195fc4e527287c9a1f2c8a6c
title: "Configurar los ajustes de Historia con datos de Tableau: narrativa"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 588c5954515d75b9a61b473d6faa3936bef7e05a8184da00155675a7dcd43ef9
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de Historia con datos de Tableau: narrativa

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Puede personalizar la configuración narrativa de su historia con datos de Tableau. Específicamente, puede especificar la verbosidad y el nivel de detalle analítico en su historia, y puede agregar términos que son exclusivos de sus datos. Esta configuración lo ayuda a escribir una historia que usa el lenguaje correcto y habla con el nivel correcto de detalle para su dashboard.

## Establecer verbosidad

La verbosidad especifica la longitud y los detalles analíticos escritos en su historia. Si elige alta, entonces su historia tiene perspectivas más largas con un análisis más analítico. Si elige baja, entonces su historia es más concisa con menos detalles.

Si permite que los lectores cambien el nivel de detalle, los lectores de los dashboards publicados pueden cambiar el nivel de detalle en el objeto historia con datos. Esto es útil cuando su dashboard es utilizado por una audiencia más amplia con espectadores que desean diferentes niveles de detalle de su historia.

## Establecer desgloses

Un desglose incluye dos dimensiones y los desgloses describen cifras asociadas con cada dimensión de su dashboard.

Supongamos que tiene un dashboard que tiene ventas mensuales por categoría de producto. Su historia está configurada para escribir sobre las dimensiones **Tiempo** y **Categoría**. En este caso, esta historia incluye una perspectiva para cada Categoría que describe su desempeño en y a lo largo de la dimensión **Tiempo**.

Al establecer la cantidad máxima de desgloses, puede controlar cuántas perspectivas se incluyen en su historia. Los conocimientos detallados también se clasifican según el significado asignado a las características de la medida. A medida que se reduce el número de desgloses, se eliminan las medidas de menor rendimiento (medidas a las que se les asigna un significado Malo).

## Agregar términos de dimensión

Al agregar términos, puede definir la forma en que se etiquetan y se hace referencia a cada una de sus medidas y dimensiones en su historia.

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Narrativa.
4. Expanda la dimensión para ver cómo se escribirá sobre ella tanto en singular como en plural.
5. Haga clic en Agregar término para agregar otra variación para que su historia la use para describir su dimensión.
6. Haga clic en Guardar.

Su historia usa (al azar) los términos que agregó al escribir sobre una dimensión.

## Administrar etiquetas de medida

De manera similar a las dimensiones, puede administrar las etiquetas utilizadas para las medidas en su historia.

1. En la pestaña Narrativa, expanda la medida para ver su etiqueta.
2. Introduzca la nueva etiqueta que desea utilizar para su medida.
3. Haga clic en Guardar.