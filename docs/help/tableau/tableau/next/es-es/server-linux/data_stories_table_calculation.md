---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 917c791d054166bef0fa4499eb5547a4f75282480a5b198b8bd2d351b9ffb45a
title: Usar un cálculo de tabla en una historia con datos de Tableau
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1998c6610b850a0f77a28ef15176ee93e48944433d08d864769429c42cc1ab37
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Usar un cálculo de tabla en una historia con datos de Tableau

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Puede usar un cálculo de tabla como medida en una historia con datos de Tableau además de la medida que usó para crear el cálculo de tabla.

1. En la tarjeta Marcas, haga clic en el lado derecho de su campo para abrir un menú y haga clic en Cálculo rápido de tablas.  
      
    ![El menú que se abre al hacer clic con el botón derecho en un campo de la tarjeta Marcas. Cálculo de tablas rápidos está seleccionado.](/tableau/next/es-es/server-linux/es-es/Img/data_stories_quick_tablecalc.png)

1. Después de crear su cálculo de tabla, arrástrelo a Medidas en el panel Datos y cámbiele el nombre.  
      
    ![Una animación de arrastrar el cálculo desde el estante hasta el panel Datos.](/tableau/next/es-es/server-linux/es-es/Img/data_stories_tablecalc_1.gif)

1. Arrastre su medida original (p. ej., Ventas) de regreso al estante Filas y luego arrastre su nuevo cálculo (p. ej., Suma de ventas) a la Información sobre la descripción emergente Su visualización puede seguir siendo la misma, pero ahora tiene acceso a la nueva medida.  
      
    ![Una animación de arrastrar la medida al estante.](/tableau/next/es-es/server-linux/es-es/Img/data_stories_tablecalc_2.gif)

1. Vaya a su dashboard y arrastre el objeto Historia con datos al dashboard. Ambas medidas aparecen al crear tu historia.