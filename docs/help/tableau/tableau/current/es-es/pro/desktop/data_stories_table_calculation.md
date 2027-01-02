---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7abbefb8f28f6e46832afc8859755981e30e616997a76844c699b52e49afc5c
title: Usar un cálculo de tabla en una historia con datos de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b75f58a978b9010f4e3a62af24eb6c99e2c6bfd5af337bb5135fd997616567c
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
      
    ![El menú que se abre al hacer clic con el botón derecho en un campo de la tarjeta Marcas. Cálculo de tablas rápidos está seleccionado.](/tableau/current/es-es/pro/desktop/es-es/Img/data_stories_quick_tablecalc.png)

1. Después de crear su cálculo de tabla, arrástrelo a Medidas en el panel Datos y cámbiele el nombre.  
      
    ![Una animación de arrastrar el cálculo desde el estante hasta el panel Datos.](/tableau/current/es-es/pro/desktop/es-es/Img/data_stories_tablecalc_1.gif)

1. Arrastre su medida original (p. ej., Ventas) de regreso al estante Filas y luego arrastre su nuevo cálculo (p. ej., Suma de ventas) a la Información sobre la descripción emergente Su visualización puede seguir siendo la misma, pero ahora tiene acceso a la nueva medida.  
      
    ![Una animación de arrastrar la medida al estante.](/tableau/current/es-es/pro/desktop/es-es/Img/data_stories_tablecalc_2.gif)

1. Vaya a su dashboard y arrastre el objeto Historia con datos al dashboard. Ambas medidas aparecen al crear tu historia.