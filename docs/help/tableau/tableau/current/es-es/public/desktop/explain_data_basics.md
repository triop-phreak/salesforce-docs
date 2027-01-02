---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e5ed56910a323b749afeea23a8713672582d918bd6727ec375f78c65376e812
title: Primeros pasos con Explique los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97f94d12f26fe535882549ede2ee1355c93a211a93a63ffe537ea675a6f1a7fe
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Primeros pasos con Explique los datos

Utilice Explique los datos en su flujo de análisis mientras explora las marcas en una visualización. Explique los datos se ejecuta automáticamente cuando el dashboard de la Guía de datos está abierto y se actualiza en función de la selección actual (dashboard, hoja o marca).

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Usar Explique los datos</p><ul><li><a href="#RunExD" class="xref">Ejecutar Explique los datos en un dashboard, hoja o marca</a></li><li><a href="#Drill" class="xref">Profundizar en las explicaciones</a></li><li><a href="#ViewFields" class="xref">Ver campos analizados</a></li><li><a href="#TermsToKnow" class="xref">Términos y conceptos en las explicaciones</a></li><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_explanation_types.htm">Tipos de explicación</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Crear libros de trabajo y controlar el acceso</p><ul><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_requirements.htm" target="_blank">Requisitos y consideraciones para Explique los datos</a></li><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_control_access.htm" target="_blank">Cambiar la configuración de Explique los datos (solo para autores)</a></li><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_control_access.htm" class="xref">Controlar el acceso a Explique los datos</a></li><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_enable.htm" class="xref">Habilitar o deshabilitar Explique los datos para un sitio</a></li><li><a href="https://help.tableau.com/current/public/desktop/es-es/explain_data_explained.htm" class="xref">Funcionamiento de Explique los datos</a></li></ul></td></tr></tbody></table>

## Ejecutar Explique los datos en un dashboard, hoja o marca

Estos son los pasos básicos para ejecutar Explique los datos en Tableau Desktop, Tableau Cloud y Tableau Server:

1. Abra un dashboard o una hoja en un libro de trabajo.
2. En la barra de herramientas de vista, seleccione Guía de datos ![Icono de Guía de datos](/tableau/current/es-es/public/desktop/es-es/Img/data_guide_icon.png) para abrir el panel Guía de datos.
3. Si abre un dashboard, Explique los datos lo analizará en busca de valores atípicos.  
      
    ![Valores atípicos detectados que se muestran en la Guía de datos para un dashboard](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_dg_dashboard.png)  
      
    Si selecciona una hoja en el dashboard, Explique los datos analiza las marcas en esa hoja en busca de valores atípicos.  
      
    ![Explicación detallada de Explique los datos de una hoja seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_dg_sheet.png)  
      
    Si selecciona una marca en el dashboard, Explique los datos analiza específicamente esa marca en busca de explicaciones.  
      
    ![Explicación detallada de Explique los datos de una marca seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_dg_mark.png)  
      
    Las marcas que se explican se resaltan en la visualización a medida que hace clic en sus explicaciones correspondientes.

Opcionalmente, puede seleccionar una marca en una visualización si pasa el cursor sobre la marca. En el menú de descripción emergente, seleccione **Guía de datos** ![Icono de Guía de datos](/tableau/current/es-es/public/desktop/es-es/Img/data_guide_icon.png).  
  
![Imagen de información sobre herramientas de marca con el icono Guía de datos seleccionado](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_tooltip_dg2.png)

En Tableau Public, seleccione la bombilla en el menú de descripción emergente para ejecutar Explique los datos.  
  
![Haga clic en el icono de la bombilla en un menú de descripción emergente de marca para ejecutar Explique los datos.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_tooltip_button.png)  
  
Las posibles explicaciones del valor de la marca analizada se muestran en el panel Guía de datos. Seleccione diferentes nombres de explicación para desplegar los detalles y comenzar a explorar.

### Permisos de Explique los datos requeridos para ver explicaciones

Si ve Valores atípicos detectados con una nota para ponerse en contacto con el propietario de la visualización, es porque necesita permiso para ver este tipo de explicaciones. Seleccione el nombre del propietario para ir a su página de contenido de Tableau con su dirección de correo electrónico. Comuníquese con el propietario para pedirle que le otorgue permisos para Explique los datos para el libro de trabajo o la vista.

Si es el propietario del libro de trabajo, para obtener más información sobre la configuración de permisos, consulte [Controlar quién puede usar Explique los datos y lo que puede ver](https://help.tableau.com/current/public/desktop/es-es/explain_data_control_access.htm#Control).

### Sugerencias para usar Explique los datos

- No se pueden seleccionar varias marcas para compararlas entre sí.
- La vista debe contener marcas agregadas mediante SUM, AVG, COUNT, COUNTD o AGG (un campo calculado).
- Cuando Explique los datos no puede analizar el tipo de marca seleccionada, se muestra un mensaje para indicar por qué. Para obtener más información, consulte [Situaciones en las que no puede usar Explique los datos](https://help.tableau.com/current/public/desktop/es-es/explain_data_requirements.htm#NotAvailable).
- Los datos que analiza deben extraerse de una única fuente de datos primaria. Explique los datos no funciona con fuentes de datos combinadas o multidimensionales.
- Para obtener información sobre las características que hacen que una fuente de datos sea más interesante para usar con Explique los datos, consulte [Requisitos y consideraciones para Explique los datos](https://help.tableau.com/current/public/desktop/es-es/explain_data_requirements.htm).

## Profundizar en las explicaciones

1. En el panel Guía de datos, haga clic en el nombre de una explicación para ver más detalles.
    
    Haga clic en una explicación para expandir o contraer sus detalles.
2. Desplácese para ver más detalles de la explicación.
3. Pase el cursor sobre los gráficos en las explicaciones para ver los detalles de los diferentes puntos de datos. Haga clic en el icono ![Icono de Abrir vista.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_openviewicon.png) Abrir para ver una versión más grande de la visualización.
    
    Los usuarios Creator o Explorer que abren la vista para editar pueden hacer clic en el icono ![Icono de Abrir vista.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_openviewicon.png) Abrir para abrir la visualización como una nueva hoja de trabajo y explorar en mayor profundidad los datos.
    
    **Nota**: Los usuarios Creator y Explorer que tienen permisos de edición también pueden controlar la configuración de Explique los datos. Para obtener más información, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/public/desktop/es-es/explain_data_control_access.htm).
4. Sitúe el cursor sobre el icono ![Icono de ayuda de Explique los datos.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_helpicon.png) Ayuda para ver la ayuda de información sobre las descripciones emergentes para obtener una explicación. Seleccione el icono ![Icono de ayuda de Explique los datos.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_helpicon.png) Ayuda para mantener abierta la información sobre descripciones emergentes. Seleccione un enlace **Más información** para abrir el tema de ayuda relacionado.

## Ver campos analizados

1. [Ejecutar Explique los datos en un dashboard, hoja o marca](#RunExD).
2. En el panel Guía de datos, en **Explorar valores subyacentes para**, haga clic en el nombre de una medida.  
    ![Detalles de Explique los datos sobre una marca analizada, con texto resaltado que describe un valor de suma de distancia de viaje mayor al esperado de 8800.](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_viewfields1.png)
3. Al final del panel, haga clic en el vínculo _número-de-campos_.  
    ![Detalles de Explique los datos sobre una marca analizada, con un texto resaltado que dice "14 de 23 campos".](/tableau/current/es-es/public/desktop/es-es/Img/explaindata_viewfields2.png)

Los autores tienen la opción de abrir Configuración de Explique los datos la para controlar qué campos se incluyen en el análisis. Para obtener más información, consulte [Cambiar los campos usados para análisis estadístico](https://help.tableau.com/current/public/desktop/es-es/explain_data_lm_status.htm#IncludeExcludeFields).

## Términos y conceptos en las explicaciones

Los siguientes términos y conceptos aparecen con frecuencia en las explicaciones. Puede resultarle útil familiarizarse con su significado en el contexto del uso de explique los datos.

¿Qué es una marca?

Una marca es un punto de datos seleccionable que resume algunos valores de registro subyacentes en los datos. Se puede hacer una marca de un solo registro o de varios registros agregados. Las marcas en Tableau se pueden mostrar de muchas formas diferentes, como líneas, formas, barras y texto de celda.

Tableau obtiene los registros que forman la marca en función de la intersección de los campos en la vista.

La **marca analizada** se refiere a una marca que seleccionó en un dashboard u hoja analizados por Explique los datos.

Para obtener información sobre las marcas, consulte [Marcas](https://help.tableau.com/current/pro/desktop/es-es/view_parts.htm#Marks).

¿Qué significa lo que se espera?

El valor esperado para una marca es el valor mediano en el rango esperado de valores en los datos subyacentes en su visualización. El rango esperado es el rango de valores entre el percentil 15 y el 85 que predice el modelo estadístico para la marca analizada. Tableau determina el rango esperado cada vez que ejecuta un análisis estadístico en una marca seleccionada.

Si un resumen del valor esperado dice que la marca es _inferior a lo esperado_ o _superior a lo esperado_, significa que el valor agregado de la marca está fuera del intervalo de valores que un modelo estadístico pronostica para la marca. Si un resumen del valor esperado dice que la marca es _ligeramente inferior_ o _ligeramente superior_ a lo esperado, _pero que está dentro del rango de variación natural_, significa que el valor agregado de la marca está dentro del intervalo de valores pronosticados, pero que es más bajo o alto que la media.

Para obtener más información, consulte [¿Qué es un rango esperado?](https://help.tableau.com/current/pro/desktop/es-es/explain_data_explained.htm#ExpectedRangeLM)

¿Qué son las dimensiones y las medidas?

Cada nombre de columna en una base de datos es un campo. Por ejemplo, Product Name y Sales son cada uno de los campos. En Tableau, los campos como Product Name que categorizan los datos se denominan dimensiones; los campos con datos cuantificables como Sales se denominan medidas. Tableau agrega medidas de forma predeterminada cuando las arrastra a una vista.

Algunas explicaciones describen cómo los valores de registro subyacentes y las agregaciones de esos valores pueden estar contribuyendo al valor de la marca analizada. Otras explicaciones pueden mencionar la distribución de valores en una dimensión para la marca analizada.

Cuando ejecuta Explique los datos en una marca, el análisis considera dimensiones y medidas en la fuente de datos que no están representados en la vista. Estos campos se denominan dimensiones no visualizadas y medidas no visualizadas.

Para obtener más información sobre dimensiones y medidas, consulte [Dimensiones y medidas](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm).

¿Qué es un agregado o una agregación?

Un agregado es un valor que es un resumen o total. Tableau aplica automáticamente agregaciones como SUM o AVG cada vez que arrastra una medida a Filas, Columnas, una opción de tarjeta Marcas o la vista. Por ejemplo, las medidas se muestran como SUM(Sales) o AVG(Sales) para indicar cómo se agrega la medida.

Para usar Explique los datos, la visualización debe utilizar una medida agregada con SUM, AVG, COUNT, COUNTD o AGG.

Para obtener más información sobre la agregación, consulte [Agregación de datos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/calculations_aggregation.htm).

¿Qué es un valor récord?

Un registro es una fila en una tabla de base de datos. Una fila contiene valores que corresponden a cada campo. En este ejemplo, Category, Product Name y Sales son campos (o columnas). Muebles, lámpara de pie y 96 dólares son los valores.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Category</td><td style="font-weight: bold;">Product Name</td><td style="font-weight: bold;">Sales</td></tr><tr><td>Furniture</td><td>Floor Lamp</td><td>$96.00</td></tr></tbody></table>

¿Qué es una distribución?

Una distribución es una lista de todos los posibles valores (o intervalos) de los datos. También indica la frecuencia con la que se produce cada valor (frecuencia de aparición).