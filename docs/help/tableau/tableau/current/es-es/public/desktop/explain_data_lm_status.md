---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc15fad5f2a599d9a5014624bdd19c1429f2844bc4c7a48e3505c99c38401c1e
title: Campos analizados en Explique los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b975d3c48da316795eb3c524fbfe6a3d70c219e823c253c6b1762424cbbc4607
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Campos analizados en Explique los datos

Explique los datos ejecuta un análisis estadístico en un dashboard u hoja para encontrar marcas que sean atípicas, o específicamente en una marca que seleccione. El análisis también considera puntos de datos posiblemente relacionados de la fuente de datos que no están representados en la vista actual.

Explique los datos no incluye todas las columnas de la fuente de datos en el análisis. En muchos casos, ciertos tipos de campos se excluirán automáticamente del análisis. Para obtener más información, consulte [Campos excluidos de forma predeterminada](#DefaultExcFields).

![Campos analizados de la vista de Explique los datos.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_viewfields.gif)

**Nota**: Las dimensiones con más de 500 valores únicos no se considerarán para el análisis (a menos que el autor lo permita en la configuración de Explique los datos).

Todos los usuarios pueden ver información sobre qué campos están incluidos o excluidos en el análisis actual. Los usuarios Creator y Explorer que tienen permisos de edición pueden editar los campos utilizados por Explique los datos para el análisis estadístico.

## Ver campos analizados por Explique los datos

Cuando expande una explicación de una medida que contribuye al valor de la marca, se muestra un vínculo que indica el número de campos considerados en el análisis en la parte inferior del panel Guía de datos.

![Detalles de Explique los datos con un enlace para ver los 14 de los 23 campos que son relevantes para el valor de suma más alto.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_fieldslink.png)

Haga clic en el enlace para ver la lista de campos incluidos o excluidos del análisis estadístico actual.

Cuando una fuente de datos contiene más de 1000 dimensiones o medidas sin visualizar, puede que vea una alerta preguntando si desea que Explique los datos tenga en cuenta más campos. Haga clic en Explicar todo para ejecutar un análisis que incluya más campos. El análisis puede tardar más en completarse.

#### Para ver los campos utilizados por Explique los datos para el análisis estadístico

1. [Ejecutar Explique los datos en un dashboard, hoja o marca](https://help.tableau.com/current/public/desktop/es-es/explain_data_basics.htm#RunExD).
2. En el panel Guía de datos, en **Contribuir al valor de**, haga clic en el nombre de una medida.  
      
    ![Detalles de Explique los datos sobre una marca analizada, con texto resaltado que describe un valor de suma de distancia de viaje mayor al esperado de 8800.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_viewfields1.png)
3. Al final del panel, haga clic en el vínculo _número-de-campos_.  
      
    ![Detalles de Explique los datos sobre una marca analizada, con un texto resaltado que dice "12 de 23 campos".](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_viewfields2.png)

## Cambiar los campos utilizados para el análisis estadístico

Los usuarios Creator y Explorer que tienen permisos de edición pueden seleccionar campos para incluirlos o excluirlos del análisis estadístico en la pestaña Campos del cuadro de diálogo Configuración de Explique los datos.

![Ventana de configuración de Explique los datos que proporciona información sobre la configuración de datos, incluidos los campos y los tipos de datos.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_settings.png)

Cuando una fuente de datos contiene dimensiones con una gran cantidad de valores únicos (hasta 500), esos campos no se tendrán en cuenta para el análisis.

#### Para editar los campos utilizados por Explique los datos para análisis estadístico

La configuración de los campos analizados se aplica a nivel de fuente de datos.

1. Ejecute Explique los datos en una marca al editar una vista.
2. En el panel Guía de datos, haga clic en el icono de configuración en la parte inferior del panel. O haga clic en el botón Editar en la vista Campos analizados ([cómo abrir campos analizados](#ViewAnalyzed)).  
      
    ![Botón Editar en el panel Campos analizados.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_editfields.png)
3. En el cuadro de diálogo Configuración de Explique los datos, seleccione la pestaña Campos.
4. Haga clic en una flecha desplegable junto al nombre de un campo, seleccione Automático o No incluir nunca y luego haga clic en Aceptar.  
      
    Tenga en cuenta que los campos deben tener menos de 500 valores únicos para incluirse en el análisis.  
      
    ![Ventana de Configuración de Explique los datos con una medida seleccionada y el menú desplegable expandido para revelar opciones para incluir o excluir el campo.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_excludefield.png)

## Campos excluidos de forma predeterminada

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Campos excluidos de forma predeterminada</th><th>Razones para la exclusión</th></tr></thead><tbody><tr><td><p>Todas las medidas no visualizadas cuando hay más de 1000 medidas en la fuente de datos.</p><p>Todas las dimensiones no visualizadas cuando hay más de 1000 dimensiones en la fuente de datos.</p></td><td><p>Las explicaciones de computación para más de 1000 medidas o dimensiones no visualizadas pueden tardar más tiempo en calcularse, a veces varios minutos. Estos campos se excluyen de forma predeterminada para el análisis inicial, pero se puede optar por incluirlos para análisis posteriores.</p><p>En esta situación, puede que vea una alerta preguntando si quiere que Explique los datos tenga en cuenta más campos. Haga clic en el enlace de alerta para obtener más información. Haga clic en <span class="uicontrol">Explicar todo</span> para ejecutar un análisis que incluya más campos.</p></td></tr><tr><td>Los campos que utilizan la geometría, la latitud o la longitud</td><td>La geometría, la latitud o la longitud por sí mismas nunca pueden ser explicaciones. Es muy probable que una explicación que invoque la latitud o la longitud como explicación se deba a una correlación espuria y no a una explicación probable.</td></tr><tr><td>Dimensiones con alta cardinalidad (dimensiones con más de 500 miembros)</td><td><p>Las dimensiones de alta cardinalidad tardan más en calcularse. No se tendrán en cuenta para el análisis las dimensiones con más de 500 valores únicos.</p></td></tr><tr><td>Grupos, agrupaciones o conjuntos</td><td>No se admiten actualmente.</td></tr><tr><td>Cálculos de tablas</td><td>Los cálculos de tabla no se pueden analizar cuando tienen un nivel de detalle diferente a la vista.</td></tr><tr><td>Medidas no visualizadas que no se pueden promediar</td><td>Las medidas no visualizadas que se pueden promediar incluyen medidas que son campos calculados donde la expresión de cálculo incluye agregaciones (se muestran como campos AGG() cuando se agregan a la hoja).</td></tr><tr><td>Medidas discretas y dimensiones continuas</td><td>No se admiten actualmente.</td></tr><tr><td>Campos ocultos</td><td>No disponible.</td></tr><tr><td>Campos calculados con errores</td><td>No hay valores presentes para analizar.</td></tr></tbody></table>