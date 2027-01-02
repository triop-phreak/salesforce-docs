---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e84fc20e13cc90510bbe3939e954a7f76ed6677fdfc28ea1e559de213fbbe97
title: Limpiar datos y darles forma en Tableau Prep
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_clean.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_clean.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 228eb0b7945bcc8b988b0157e8f82c3edc4842e80eb5c89d7dc9f60bfb6aace3
description: Clean and shape data in Tableau Prep using cleaning operations including grouping, splitting, and field management.
---
[Saltar al contenido principal](#main-content)

# Limpiar datos y darles forma

Tableau Prep proporciona varias operaciones de limpieza que puede utilizar para limpiar y dar forma a sus datos.La limpieza de datos sucios facilita la combinación y el análisis de los datos o facilita a los demás la comprensión de los mismos cuando comparte sus conjuntos de datos.

También puede limpiar sus datos utilizando un paso de tabla dinámica o uno de script para aplicar scripts R o Python a su flujo.Los pasos de script no son compatibles con Tableau Cloud.Para obtener más información, consulte [Tablas dinámicas de datos](https://help.tableau.com/current/prep/es-es/prep_pivot.htm) o [Utilice scripts R y Python en su flujo](https://help.tableau.com/current/prep/es-es/prep_scripts.htm).

## Sobre las operaciones de limpieza

Los datos se limpian aplicando operaciones de limpieza, como el filtrado, adición, renombrado, división, agrupación o eliminación de campos.Pueden realizarse operaciones de limpieza en la mayoría de los tipos de paso del flujo.También puede realizar operaciones de limpieza en la cuadrícula de datos en un paso de limpieza.

Puede aplicar operaciones de limpieza limitadas en el paso de entrada, pero no en el de salida.Para obtener más información sobre la aplicación de operaciones de limpieza en el paso de entrada, consulte [Aplicar operaciones de limpieza en un paso de entrada](https://help.tableau.com/current/prep/es-es/prep_configure_dastaset.htm#clean_input).

**Nota**: A partir de la versión 2026.3, puede realizar una búsqueda por palabra clave mediante la nueva opción Búsqueda de la barra de herramientas para encontrar rápidamente un paso, campo, cálculo, etc., específico en su flujo y desplazarse a esa ubicación para llevar a cabo operaciones de limpieza.Para obtener más información, consulte [Buscar en el flujo](https://help.tableau.com/current/prep/es-es/prep_explore.htm#search-your-flow).

### Operaciones de limpieza disponibles

La tabla siguiente muestra las operaciones de limpieza disponibles en cada tipo de paso.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Entrada</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Limpieza</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Agregación</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tabla dinámica</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Unión de columnas</b></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Unión de filas</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Filas nuevas</span></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Resultado</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Filtrar</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Agrupar valores</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Limpieza</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Convertir fechas</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dividir valores</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cambiar nombre del campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Cambiar el nombre de los campos (de forma masiva)</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Duplicar campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mantener solamente el campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Eliminar campo</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Crear campo calculado</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Editar valor</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cambiar tipo de datos</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">X</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;">X</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1">&nbsp;</td></tr></tbody></table>

A medida que realice cambios en los datos, se añaden anotaciones al paso correspondiente en el panel Flujo y se añade una entrada en el panel Cambios para registrar sus acciones.Si realiza cambios en el paso de entrada, la anotación aparece a la izquierda del paso en el panel Flujo y también en el perfil Entrada de la lista de campos.

El orden en el que se aplican los cambios es importante.Los cambios en los tipos de paso Agregación, Tabla dinámica, Unión de columnas y Unión de filas se llevan a cabo antes o después de los pasos de limpieza, en función de la posición del campo en el momento del cambio.El momento del cambio se muestra en el panel Cambios del paso.

El siguiente ejemplo muestra los cambios realizados en varios campos en un paso de unión de columnas.El cambio se realiza antes de la acción de unión de columnas para obtener los resultados corregidos.

![Un ejemplo de Tableau Prep que muestra los cambios realizados en varios campos en un paso de unión de columnas.El cambio se realiza antes de la acción de unión de columnas para obtener los resultados corregidos.](/tableau/current/es-es/prep/es-es/Img/prep_orderops.png)

### Orden de operaciones

En la tabla siguiente, se muestra dónde se realiza la acción de limpieza en los tipos de paso Agregación, Tabla dinámica, Unión de columnas y Unión de filas según dónde se encuentre el campo en el paso.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col><col><col><col><col><col></colgroup><tbody><tr><th><b>Acción</b>/Tipo de paso:</th><th>Agregación</th><th>Agregación</th><th>Tabla dinámica</th><th>Tabla dinámica</th><th>Unión de columnas</th><th>Unión de columnas</th><th>Unión de filas</th><th>Unión de filas</th><th>Filas nuevas</th></tr><tr><td><i>Ubicación del campo:</i></td><td style="font-style: italic;">Campos agrupados</td><td style="font-style: italic;">Campos agregados</td><td style="font-style: italic;">No en la tabla dinámica</td><td style="font-style: italic;">Creado a partir de la tabla dinámica</td><td style="font-style: italic;">Incluido en una tabla*</td><td style="font-style: italic;">Incluido en ambas tablas*</td><td style="font-style: italic;">Campos no coincidentes</td><td style="font-style: italic;">Campos combinados</td><td style="font-style: italic;">Campo utilizado para generar filas</td></tr><tr><td><span class="uicontrol">Filtrar</span></td><td>Antes de la Agregación</td><td>Después de la Agregación</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Agrupar valores</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Limpiar</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Convertir fechas</span></td><td>Antes de la Agregación</td><td>Después de la Agregación</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Dividir valores</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Cambiar nombre del campo</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Antes de nuevas filas</td></tr><tr><td><span class="uicontrol">Duplicar campo</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Mantener solamente el campo</span></td><td>Después de la Agregación</td><td>Después de la Agregación</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Eliminar campo</span></td><td>Elimina de la Agregación</td><td>Elimina de la Agregación</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Crear campo calculado</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Después de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Editar valor</span></td><td>No disponible</td><td>No disponible</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Después de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Después de nuevas filas</td></tr><tr><td><span class="uicontrol">Cambiar tipo de datos</span></td><td>Antes de la Agregación</td><td>Después de la Agregación</td><td>Antes de la Tabla dinámica</td><td>Después de la Tabla dinámica</td><td>Antes de la Unión de columnas</td><td>Antes de la Unión de columnas</td><td>Antes de la Unión de filas</td><td>Después de la Unión de filas</td><td>Antes de nuevas filas</td></tr></tbody></table>

**Nota**: En el caso de uniones de columnas, si el campo es un campo calculado creado mediante un campo de una tabla, el cambio se aplica antes de la unión.Si el campo se crea con campos de ambas tablas, el cambio se aplica después de la unión.

## Aplicar operaciones de limpieza

Para aplicar operaciones de limpieza a los campos, use las opciones de la barra de herramientas o haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) en la tarjeta de perfil del campo, cuadrícula de datos o panel Resultados para abrir el menú.

En los tipos de paso Agregación, Tabla dinámica, Unión de columnas y Unión de filas, el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) está disponible en las tarjetas de perfil del panel Resultados y en la cuadrícula de datos.Si realiza las mismas operaciones o acciones de limpieza una y otra vez a lo largo de su flujo, puede copiar y pegar sus pasos, acciones o incluso campos.Para obtener más información, consulte [Copiar pasos, acciones y campos](https://help.tableau.com/current/prep/es-es/prep_copy_reuse_steps.htm).

<table><colgroup><col style="width: 474px;"><col></colgroup><tbody><tr><th>Barra de herramientas del panel de perfil</th><th>Menú desplegable</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/es-es/Img/prep_toolbar.png" alt="La barra de herramientas de Tableau Prep."></p></td><td><p><img src="https://help.tableau.com/current/prep/es-es/Img/prep_title_case.png" alt=""></p></td></tr></tbody></table>

### Seleccionar su vista

Puede realizar operaciones de limpieza fuera del perfil o del panel de resultados en la cuadrícula de datos o en la vista de lista.Utilice la barra de herramientas de la vista ![Una barra de búsqueda con iconos de una hoja de cálculo y una búsqueda.](/tableau/current/es-es/prep/es-es/Img/prep_view_toolbar.png) para cambiar la vista y, a continuación, haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) en un campo para abrir el menú de limpieza.

- Mostrar panel de perfil: ![Mostrar el icono del panel Perfil.](/tableau/current/es-es/prep/es-es/Img/prep_show_profile_pane.png) Esta es la vista predeterminada.Seleccione este botón para volver al panel Perfil o a la vista del panel Resultados.
    
    ![Una secuencia de gráficos de barras que muestran detalles de cada pedido, como su ID, fecha de pedido, región a la que se envió, etc.](/tableau/current/es-es/prep/es-es/Img/prep_profile_pane_view.png)
- Mostrar cuadrícula de datos: ![Icono de cuadrícula de datos.](/tableau/current/es-es/prep/es-es/Img/prep_show_datagrid.png) Contraer el perfil o el panel de resultados para expandir y mostrar solo la cuadrícula de datos.Esta vista proporciona información más detallada de los datos y puede ser útil cuando se necesita trabajar con valores de campo específicos.Después de seleccionar esta opción, este estado de vista persiste en todos los pasos del proceso, pero puede cambiarlo en cualquier momento.
    
    **Nota**: en la cuadrícula de datos no están disponibles todas las operaciones de limpieza.Por ejemplo, si desea editar un valor en línea, debe usar el panel de perfil.
    
    ![La vista de solo cuadrícula de datos en un flujo de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_datagrid_view.png)
- Mostrar vista de lista![Icono Lista de campos.](/tableau/current/es-es/prep/es-es/Img/prep_show_list.png) (Tableau Prep Builder en la web): convierta el panel de perfil o el panel de resultados en una lista.Después de seleccionar esta opción, este estado de vista persiste en todos los pasos del proceso, pero puede cambiarlo en cualquier momento.
    
    En esta vista puede:
    
    - Seleccionar y eliminar varias filas con la opción X.
    - Seleccionar y ocultar o mostrar varias filas con la opción ![Un icono de ojo con una línea diagonal que lo atraviesa.](/tableau/current/es-es/prep/es-es/Img/prep_hide_fields_icon.png).
    - Cambiar el nombre de los campos en bloque.
    - Utilice el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) para aplicar operaciones a los campos seleccionados.
        
        Si asigna una función de datos al campo o selecciona Filtro, Agrupar valores, Limpiar o Dividir valores, volverá a la vista Perfil o Resultados para completar esas acciones.Todas las demás opciones se pueden realizar en la vista de lista.
        
        ![Las opciones del menú para limpiar un campo cuando está en la Vista de lista.](/tableau/current/es-es/prep/es-es/Img/prep_list_view2.png)

### Detenga las actualizaciones de datos para aumentar el rendimiento

A medida que realiza las operaciones de limpieza de sus datos, Tableau Prep aplica sus modificaciones sobre la marcha para mostrarle los resultados inmediatamente.Para ahorrar un valioso tiempo de procesamiento cuando conoce los cambios que debe realizar y no necesita comentarios inmediatos a medida que realiza cada cambio, puede aumentar el rendimiento pausando las actualizaciones de datos.

Al detener las actualizaciones de datos, puede hacer todos los cambios de una vez y luego reanudar las actualizaciones para ver los resultados.Puede reanudar las actualizaciones de datos y habilitar todas las operaciones disponibles en cualquier momento.

¿Necesita ayuda para depurar un flujo lento?Intente activar Habilitar el registro de consultas desde el menú Ayuda\>Configuración y rendimiento.Para obtener más información, consulte [Habilitar el registro de consultas](https://help.tableau.com/current/prep/es-es/prep_troubleshoot.htm#enable-query-logging).

**Nota**: cuando se pausa la actualización de los datos, se desactivan las operaciones que requieren que se vean los valores.Por ejemplo, si desea aplicar un filtro a los valores seleccionados, necesita ver los valores que desea excluir.

1. En el menú superior, haga clic en Pausar actualizaciones de datos para pausar las actualizaciones.
    
    ![El botón Pausa en la pantalla de Tableau Prep Builder.](/tableau/current/es-es/prep/es-es/Img/prep_pause_updates.png)
2. Tableau Prep convierte el panel de perfil en la vista de lista.En la vista de lista, utilice el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) para aplicar operaciones a los campos seleccionados.Si la operación requiere que vea los valores, se desactivará.Para habilitar la operación, debe reanudar la actualización de los datos.
    
    Para obtener más información sobre el uso del modo de vista de lista, consulte [Seleccionar su vista](#select_view).
    
    ![El menú Más opciones (tres puntos) está abierto y aparece un botón Reanudar en un menú desplegable.](/tableau/current/es-es/prep/es-es/Img/prep_pause_updates2.png)
3. Para ver los resultados de sus cambios o habilitar una función desactivada, reanude las actualizaciones de los datos.Haga clic en el botón Reanudar actualizaciones de datos, haga clic en el botón Reanudar en el diálogo del menú o en la barra de mensajes en la parte superior del panel de flujo.
    
    **Nota**: Tableau Prep Builder proporciona una opción para reanudar las actualizaciones directamente desde el menú.Si la edición fluye en la web, deberá reanudar las actualizaciones desde el menú superior.
    
    ![La pantalla de flujo está en pausa.El botón Reanudar está resaltado en la parte superior de la página.](/tableau/current/es-es/prep/es-es/Img/prep_pause_resume_updates.png)

### Aplicar operaciones de limpieza

Para aplicar operaciones de limpieza a un campo, siga estos pasos:

1. En el panel de perfil, en el panel Resultados, en la cuadrícula de datos o en la vista de lista, seleccione el campo en el que desea hacer cambios.
2. Desde la barra de herramientas o el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) del campo, seleccione una de las opciones siguientes:
    - Filtrar o Filtrar valores: Seleccione una de las opciones de filtrado haga clic con el botón derecho o Ctrl + clic (MacOS) en un valor de campo para mantener o excluir valores.También puede utilizar el filtro Valores seleccionados para seleccionar los valores que desea filtrar, incluidos los que no se encuentran en el muestreo de flujo.Para obtener más información sobre las opciones de filtrado, consulte [Filtrar datos](https://help.tableau.com/current/prep/es-es/prep_filter.htm).
    - Agrupar valores (Agrupar y reemplazar en versiones anteriores): seleccione valores manualmente o utilice la agrupación automática.También puede realizar una selección múltiple de valores en la tarjeta Perfil y hacer clic con el botón derecho o Ctrl + clic (MacOS) para agrupar o anular la agrupación de valores o editar el valor de grupo.Para obtener más información sobre la utilización de Agrupar valores, consulte [Asignar valores a un valor estándar de forma automática usando coincidencias parciales](#fuzzy_match).
    - Limpiar: seleccione entre una lista de operaciones de limpieza rápida que desee aplicar a todos los valores del campo.
    - Convertir fechas: para los campos asignados a un tipo de datos Fecha o Fecha y hora, seleccione una opción de una lista de operaciones de limpieza rápida de DATEPART para convertir los valores de campo de fecha en un valor entero que represente el año, el trimestre, el mes, la semana, el día o un valor de fecha y hora.También puede seleccionar entre dos operaciones de limpieza rápida DATENAME, con el día de la semana o el nombre del mes, para convertir los valores del campo de fecha.
        - Año fiscal personalizado: si el año fiscal no comienza en enero, puede establecer un mes fiscal personalizado para que ese mes sea la fecha de inicio, en lugar del mes predeterminado de enero.
        - Esta configuración es por campo, por lo que si desea aplicar un año fiscal personalizado a otros campos, deberá repetir este mismo paso.
        - Para abrir el cuadro de diálogo, desde el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png), seleccione Convertir fechas \> Año fiscal personalizado.
            
            ![Un menú para configurar un año fiscal personalizado en un campo, que incluye opciones para conversión de fecha, selección de fecha y fecha de inicio.](/tableau/current/es-es/prep/es-es/Img/prep_custom_fiscal_year.png)
    - Dividir valores: Divida los valores automáticamente basándose en un separador común o utilice la división personalizada para especificar cómo desea dividir los valores de campo.Las divisiones automática y personalizada funcionan del mismo modo que en Tableau Desktop.Para obtener más información, consulte [Dividir un campo en varios campos](https://help.tableau.com/current/pro/desktop/es-es/split.htm) en la ayuda de Tableau Desktop y de la creación web.
    - Cambiar nombre de campo: editar el nombre del campo.
    - Campo duplicado: Crea una copia de su campo y valores.
    - Mantener solamente el campo: mantener solo el campo seleccionado y excluir el resto de campos del paso.
    - Crear campo calculado: escribir un cálculo personalizado en el editor de cálculo o utilice el editor de cálculo visual para crear cálculos de nivel de detalle, clasificación o número de fila.Para obtener más información, consulte [Crear cálculos de nivel de detalle, de clasificación y de sección](https://help.tableau.com/current/prep/es-es/prep_calculations.htm).
    - Publicar como función de datos: Cree funciones de datos personalizadas que puede aplicar a sus campos para validar los valores de los campos al limpiar datos.Para obtener más información acerca de esta opción, consulte [Crear funciones de datos personalizadas](https://help.tableau.com/current/prep/es-es/prep_validate_data.htm#custom_data_roles).
    - Ocultar campo: si tiene campos que desea mantener en su flujo pero que no necesita limpiar, puede ocultarlos en lugar de eliminarlos.Para obtener más información, consulte [Ocultar campos](https://help.tableau.com/current/prep/es-es/prep_filter.htm#hide_fields).
    - Eliminar: Elimina el campo del flujo.
3. Para editar un valor, haga clic con el botón derecho o Ctrl + clic (MacOS) en uno o varios valores, seleccione Editar valor y escriba un nuevo valor.También puede seleccionar Reemplazar con nulo para reemplazar los valores con un valor nulo o hacer doble clic en un campo individual para editarlo directamente.Para obtener más información sobre editar los valores de campo, consulte [Editar valores de campo](#editvalues).
4. Revise los resultados de estas operaciones en el panel Perfil, los paneles Resumen o la cuadrícula de datos.

### Cambiar el nombre de los campos en bloque

_Compatible con Tableau Prep Builder 2021.2.1 y versiones posterioresCompatible con Tableau Prep en la web en Tableau Server y Tableau Cloud versión 2021.2 y posteriores._

Utilice la opción Cambiar nombre de campos para cambiar el nombre de varios campos de forma masiva.Busque partes de un nombre de campo para reemplazarlo o eliminarlo, o agregue prefijos o sufijos a todos los campos seleccionados en su conjunto de datos.

También puede aplicar automáticamente el mismo cambio a cualquier campo que se agregue en el futuro que coincida con sus criterios seleccionando la casilla de verificación Cambiar automáticamente el nombre de los campos nuevos al realizar los cambios.

**Nota**: Esta opción solo está disponible en un tipo de paso de limpieza.

1. En un paso de limpieza, en la barra de herramientas, seleccione Cambiar nombre de campos.
    
    ![Botón Cambiar nombre de campos en la barra de herramientas.](/tableau/current/es-es/prep/es-es/Img/prep_rename_fields_toolbar.png)
    
    Su vista se convierte automáticamente a la Vista de lista que muestra todos los campos en su flujo.Puede utilizar la opción Buscar en la barra de herramientas para limitar sus resultados.
    
    ![Opción para reemplazar el texto de cada campo al cambiar el nombre de los campos.](/tableau/current/es-es/prep/es-es/Img/prep_rename_fields.png)
    
    De forma predeterminada, se seleccionan todos los campos.Desactive la casilla de verificación superior para borrar la selección de todos los campos para seleccionar manualmente solo los campos que desea cambiar.
2. En el panel Cambiar nombre de campos, seleccione una de estas opciones:
    - Reemplazar texto: en el campo Buscar texto, busque el texto que coincida usando las Opciones de búsqueda. Después, escriba el texto de reemplazo en el campo Reemplazar con.Para buscar espacios en blanco, pulse la barra espaciadora en el campo de texto Buscar.
        
        **Nota**: Cambiar el nombre de los campos no puede dar como resultado nombres de campo en blanco o duplicados.
        
        ![Opciones de búsqueda para buscar texto que contenga, comience con y termine con.](/tableau/current/es-es/prep/es-es/Img/prep_rename_fields_search_options.png)
    - Agregar prefijo: agrega texto al principio de todos los nombres de campo seleccionados.
    - Agregar sufijo: agrega texto al final de todos los nombres de campo seleccionados.
        
        A medida que realiza sus entradas, los resultados se muestran en el panel Vista de lista.
        
        ![Opción para cambiar el nombre de los campos agregando un sufijo a cada campo.](/tableau/current/es-es/prep/es-es/Img/prep_rename_fields_suffix.png)
3. (Opcional) Seleccione Cambiar automáticamente el nombre de campos nuevos para aplicar automáticamente estos mismos cambios a los campos nuevos que coincidan con sus criterios de reemplazo cuando se actualicen sus datos.
4. Haga clic en Cambiar nombre para aplicar los cambios y cerrar el panel.El botón Cambiar nombre muestra la cantidad de campos que se ven afectados por sus cambios.
    
    ![Botón Cambiar nombre de campos.](/tableau/current/es-es/prep/es-es/Img/prep_rename_fields_button.png)

## Ver los cambios

Los distintos tipos de operaciones de limpieza están representados por iconos sobre los pasos en el flujo.Si se aplican más de cuatro tipos de operaciones a un paso, aparecen tres puntos sobre el paso.Sitúe el cursor sobre estos iconos para ver anotaciones sobre las operaciones aplicadas y el orden con el que se llevaron a cabo.

A partir de la versión 2019.1.3 de Tableau Prep Builder y en la web, puede hacer clic en una anotación del icono de cambio de un paso en el panel de flujo o en una tarjeta de perfil del panel de perfil o de resultados; el cambio y el campo que se ven afectados se resaltan en el panel Cambios y en el panel de perfil o de resultados.

<table style="width: 100%;"><colgroup><col style="width: 509px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_focus_annotations.png" alt="Un diagrama de flujo de datos que muestra el proceso de limpieza de fechas en la fuente de datos con cálculos."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_focus_annotations1.png" alt="Una tabla de datos que ilustra la correlación entre los días de envío y el año de venta de los artículos devueltos."></td></tr></tbody></table>

También puede seleccionar un paso y ampliar el panel Cambios para ver los detalles de cada cambio, editar o eliminar los cambios, o arrastrar cambios hacia arriba o hacia abajo para variar el orden con el que se aplican, y añadir una descripción para ofrecer contexto al resto de usuarios.Para obtener más información sobre cómo agregar descripciones a los cambios, vea [Añadir descripciones a los pasos de flujo y a las acciones de limpieza](https://help.tableau.com/current/prep/es-es/prep_build_flow.htm#descriptions).

<table><colgroup><col style="width: 365px;"><col></colgroup><tbody><tr><th>Anotación de limpieza</th><th>Panel Cambios</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/es-es/Img/prep_cleantooltip.png" alt="Un paso de limpieza en un flujo de Tableau Prep que muestra la descripción emergente de anotaciones con la lista de acciones de limpieza aplicadas a ese paso."></p></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_changespane2.png" alt="El panel Cambios que muestra una lista de todos los cambios realizados en un paso del flujo de Tableau Prep."></td></tr></tbody></table>

Al comprobar los cambios en un paso Agregación, Tabla Dinámica, Unión de columnas o Unión de filas, el orden en el que se aplica el cambio aparece antes o después de la modificación estructural.El orden de estos cambios lo aplica el sistema y no puede variarse.Puede editar y eliminar el cambio.

![Lista de cambios aplicados por Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_orderops2.png)

## Fusionar campos

Si tiene campos que contienen los mismos valores pero con nombres diferentes, puede fusionarlos fácilmente en un único campo para combinarlos. Para ello, arrastre un campo sobre el otro.A la hora de fusionar los campos, el campo de destino se convierte en el campo principal y el nombre de campo de destino no varía.El campo que fusione con el campo de destino se eliminará.

**Ejemplo:**

<table><tbody><tr><td>La unión de entrada da como resultado tres campos con los mismos valores</td><td>Fusionar tres campos en uno</td></tr><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_merge_before2.png" alt="Tres gráficos de barras horizontales con &quot;No está seguro/sin datos&quot;."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_merge_after.png" alt="Un gráfico de barras horizontales que indica &quot;No está seguro o no hay datos&quot;."></td></tr></tbody></table>

A la hora de fusionar campos, Tableau Prep conserva todos los campos del campo de destino y sustituye todos los valores nulos de ese campo por valores de los campos de origen que fusione con el campo de destino.Los campos de origen se eliminarán.

**Ejemplo**

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nombre</td><td style="font-weight: bold;">Teléfono_Contacto</td><td style="font-weight: bold;">Teléfono_Trabajo</td><td style="font-weight: bold;">Teléfono_Móvil</td><td style="font-weight: bold;">Teléfono_Casa</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td><td>123-4567</td><td>nulo</td><td>nulo</td></tr><tr><td style="font-weight: bold;">Sally</td><td>nulo</td><td>nulo</td><td>456-7890</td><td>789-0123</td></tr><tr><td style="font-weight: bold;">Fred</td><td>nulo</td><td>nulo</td><td>nulo</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>nulo</td><td>234-5678</td><td>345-6789</td><td>nulo</td></tr></tbody></table>

Si fusiona los campos **Teléfono\_Trabajo**, **Teléfono\_Móvil** y **Teléfono\_Casa** con el campo **Teléfono\_Contacto**, los demás campos se eliminarán y quedará lo siguiente:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Nombre</td><td style="font-weight: bold;">Teléfono_Contacto</td></tr><tr><td style="font-weight: bold;">Bob</td><td>123-4567</td></tr><tr><td style="font-weight: bold;">Sally</td><td>456-7890</td></tr><tr><td style="font-weight: bold;">Fred</td><td>567-8901</td></tr><tr><td style="font-weight: bold;">Emma</td><td>234-5678</td></tr></tbody></table>

Para fusionar los campos, siga una de estas opciones:

- Arrastre y suelte un campo sobre otro.Aparece un indicador Arrastrar para fusionar campos.
- Seleccione varios campos, haga clic con el botón derecho en la selección para abrir el menú contextual, y seleccione Fusionar campos.
- Seleccione varios campos y haga clic en Fusionar campos en la barra de herramientas.

Para obtener información sobre cómo arreglar los campos no coincidentes resultantes de una unión de filas, consulte [Arreglar campos no coincidentes](https://help.tableau.com/current/prep/es-es/prep_combine.htm#Fix_union).

## Aplicar operaciones de limpieza siguiendo recomendaciones

En ocasiones, puede resultar complicado identificar la operación de limpieza que debe seguir para corregir problemas relacionados con los datos.Tableau Prep puede analizar sus datos y recomendarle operaciones de limpieza que puede aplicar de forma automática para corregir rápidamente problemas detectados en los campos de datos o para identificar problemas con el fin de corregirlos.Esta funcionalidad está disponible en todos los tipos de pasos, salvo Entrada, Salida y Unión de columnas.

**Nota**: en Tableau Prep Builder, si no quiere usar esta función, puede desactivarla.En el menú superior, vaya a Ayuda > Configuración y rendimiento.A continuación, haga clic en Habilitar recomendaciones para desactivar la marca de verificación situada junto a la configuración.

Los tipos de recomendaciones incluyen:

- Funciones de datos
- Filtrar
- Agrupar valores
- Crear tablas dinámicas para convertir columnas en filas
- Sustituir los valores por valores nulos
- Eliminar campos
- Dividir (esta opción funciona específicamente con datos en archivos de texto de ancho fijo.Para utilizar la recomendación de división con este tipo de archivo, después de conectarse a la fuente de datos, en el paso de entrada, en la pestaña Configuración de texto, seleccione un carácter de Separador de campos que no se haya utilizado en los datos, de modo que estos se carguen en un campo independiente).
- Quitar espacios

### Aplicar recomendaciones

1. Aplique una de las siguientes opciones:
    
    - Haga clic en el icono de la bombilla ![El icono Sugerencias de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_suggestions_icon.png) situado en la esquina superior derecha de la tarjeta Perfil.
    - En la barra de herramientas, haga clic en la flecha desplegable de Recomendaciones para ver todas las recomendaciones del conjunto de datos y seleccione una recomendación de la lista.
    
    Esta opción solo aparece cuando Tableau Prep identifica cambios recomendados.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_suggestions1.png" alt="Recomendaciones en Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/es-es/Img/prep_recommendations_toolbar.png" alt="Una lista de recomendaciones para modificar la función de datos para Región, País, Ciudad, Estado y Código postal."></td></tr></tbody></table>
2. Para aplicar la recomendación, sitúe el cursor del ratón encima de la tarjeta Recomendaciones y haga clic en Aplicar.
    
    ![Cuadro de diálogo de recomendaciones de Tableau Prep con opciones para aplicar recomendaciones.](/tableau/current/es-es/prep/es-es/Img/prep_suggestions3.png)
    
    - El cambio se aplicará automáticamente y se añadirá una entrada en el panel Cambios.Para eliminar el cambio, haga clic en Deshacer en el menú superior o sitúe el cursor del ratón encima del cambio en el panel Cambios y haga clic en la X para eliminarlo.
    - Si aplica una recomendación para crear campos de tabla dinámica, se crea automáticamente un paso Tabla dinámica en el que puede realizar cualquier acción adicional de este tipo, como cambiar el nombre de los campos o añadir más campos a la tabla dinámica.
3. Si Tableau Prep identifica más recomendaciones como consecuencia del cambio, el icono de la bombilla seguirá mostrándose en la tarjeta Perfil hasta que no se encuentren más recomendaciones.
    
    ![Recomendaciones de Tableau Prep para agrupar y filtrar valores.](/tableau/current/es-es/prep/es-es/Img/prep_suggestions4.png)

Repita los pasos anteriores para aplicar cambios adicionales o ignorar los cambios recomendados y utilice otras herramientas de limpieza para solucionar los problemas de datos.</p>

## Editar valores de campo

Tener variaciones del mismo valor puede impedir que los datos se resuman de forma precisa.Puede corregir rápida y fácilmente estas variaciones mediante las acciones siguientes.

**Nota:** las modificaciones realizadas en los valores deben ser compatibles con el tipo de datos del campo.

### Editar un valor individual

1. En la tarjeta Perfil, haga clic en el valor que desee editar y escriba el nuevo valor.Se muestra un icono de grupo ![Icono de clip de papel.](/tableau/current/es-es/prep/es-es/Img/prep_groupicon.png) junto al valor.
    
    También puede hacer clic con el botón derecho en un valor y seleccionar Editar valor.El cambio se registra en el panel Cambios en la parte izquierda de la pantalla.
    
    ![Edición en línea de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_inlineedit.png)
2. Revise los resultados en el panel de perfil y en la cuadrícula de datos.

### Editar varios valores

Hay diversas opciones para editar varios valores simultáneamente.Por ejemplo, usar operaciones de limpieza rápida para eliminar los signos de puntuación de todos los valores en un campo, agrupar valores manualmente mediante selección múltiple o agrupar valores automáticamente mediante algoritmos de coincidencias parciales que detecten valores similares, o seleccionar varios valores y reemplazarlos con valores nulos.

**Nota:** si asigna varios valores a un valor individual, el campo original muestra un icono de grupo ![Icono de clip de papel.](/tableau/current/es-es/prep/es-es/Img/prep_groupicon.png) junto al valor, para mostrar los valores agrupados.

#### Editar varios valores mediante operaciones de limpieza rápida

Esta opción solo se aplica a campos de texto.

1. En el panel Perfil, en el panel Resultados o en la cuadrícula de datos, seleccione el campo que desea editar.
2. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png), seleccione Limpiar y elija una de las opciones siguientes:
    
    - Convertir a mayúsculas: cambia todos los valores a mayúsculas.
    - Convertir a minúsculas: cambia todos los valores a minúsculas.
    - Convertir a mayúsculas: cambia todos los valores a mayúsculas.
    - Eliminar letras: elimina todas las letras y conserva el resto de los caracteres.
    - Eliminar números: elimina todos los números, y conserva las letras y el resto de los caracteres.
    - Eliminar puntuación: elimina todos los signos de puntuación.
    - Quitar espacios: elimina los espacios iniciales y finales.
    - Eliminar espacios adicionales: elimina los espacios en blanco iniciales y finales y sustituye los espacios en blanco adicionales entre caracteres con un único espacio.
    - Eliminar todos los espacios: use esta opción para eliminar todos los espacios en blanco, incluidos los iniciales y finales y todos los espacios en blanco que se encuentren entre caracteres.
    
    ![](/tableau/current/es-es/prep/es-es/Img/prep_title_case.png)
    
    Puede acumular operaciones para aplicar varias operaciones de limpieza en los campos.Por ejemplo, primero seleccione Limpiar > Eliminar números y luego Limpiar > Eliminar puntuación para eliminar todos los números y los signos de puntuación de los valores de los campos.
3. Para deshacer los cambios, haga clic en la flecha Deshacer en la parte superior del panel de flujo o elimine el cambio en la lista de cambios.

#### Agrupar y editar varios valores en línea

Utilice esta opción para seleccionar manualmente varios valores y agruparlos en un valor estándar en la tarjeta de perfil.Para utilizar otros métodos y agrupar valores, consulte [Asignar valores múltiples de forma manual a un valor estándar](#group_replace_manual) y [Asignar valores a un valor estándar de forma automática usando coincidencias parciales](#fuzzy_match).

1. En la tarjeta Perfil, seleccione el campo que desea editar.
2. Pulse Ctrl o Mayús + clic o Comando o Mayús + clic (MacOS) y seleccione los valores que desea agrupar.
3. Haga clic con el botón derecho y seleccione Agrupar en el menú contextual.El valor de la selección en el que haga clic con el botón derecho se convierte en el nombre predeterminado del nuevo grupo, pero esto se puede editar en línea.
    
    ![Una columna de variaciones del nombre "C Arnold" seleccionada con la acción "Agrupar"](/tableau/current/es-es/prep/es-es/Img/prep_groupmulti_select.png)
4. Para editar el nombre del grupo, seleccione el campo agrupado y edite el valor o haga clic con el botón derecho (Control + clic en Mac) en el campo agrupado y seleccione Editar valor en el menú contextual.
5. Para anular la agrupación de los valores de campos agrupados, haga clic con el botón derecho en el campo agrupado y seleccione Anular agrupación en el menú contextual.

#### Reemplazar uno o varios valores con valores nulos

Si tiene filas de datos que desea incluir en su análisis pero desea excluir ciertos valores de campo, puede cambiarlos por el valor Nulo.

1. En la tarjeta Perfil, pulse Ctrl o Mayús + clic (Comando o Mayús + clic en Mac) y seleccione los valores que quiera cambiar.
2. Haga clic con el botón derecho (Ctrl + clic en Mac) y seleccione Reemplazar con nulo en el menú.Los valores cambian a un valor nulo y aparece el icono de grupo ![Icono de clip de papel.](/tableau/current/es-es/prep/es-es/Img/prep_groupicon.png) junto al valor.
    
    ![Seleccionar Reemplazar con NULL para reemplazar los valores con un valor nulo.](/tableau/current/es-es/prep/es-es/Img/prep_replacenull2.png)

## Asignar valores múltiples de forma manual a un valor estándar

Use Agrupar valores (Agrupar y reemplazar en versiones anteriores) para asignar el valor de un campo de un valor a otro o seleccione manualmente varios valores para agruparlos.Puede añadir nuevos valores para configurar relaciones de asignación con el fin de organizar sus datos.

Por ejemplo, supongamos que tiene tres valores en un campo: "Mi Empresa", "Mi Empresa SA" y "Mi Empresa S. A.". Todos estos valores representan a la misma empresa, Mi Empresa.Puede usar Agrupar valores para asignar los valores "Mi Empresa SA" y "Mi Empresa S. A." a "Mi Empresa", de modo que los tres valores aparezcan como "Mi Empresa" en el campo.

### Asignar varios valores a un campo seleccionado

1. En el panel Perfil o en el panel Resultados, seleccione el campo que desea editar.
2. Seleccione Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) > Selección manual en el menú.
3. En el panel izquierdo del editor de Agrupar valores, seleccione el valor del campo que desea utilizar como el valor de agrupación.Este valor ahora aparece en la parte superior del panel derecho.
4. En la sección inferior del panel derecho del editor de Agrupar valores, seleccione los valores que desea añadir al grupo.
    
    ![Menú Agrupar valores por ortografía con tres elementos seleccionados en "Nombre del producto".](/tableau/current/es-es/prep/es-es/Img/prep_groupreplace4.png)
    
    Para eliminar valores del grupo, en la sección superior del panel derecho en el editor de Agrupar valores, desactive la casilla de verificación junto a los valores.

### Crear un grupo seleccionando varios valores

1. En el panel Perfil o en el panel Resultados, seleccione el campo que desea editar.
2. Seleccione Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) > Selección manual en el menú.
3. En el panel izquierdo del editor de Agrupar valores, seleccione varios valores que quiera agrupar.
4. En el panel derecho del editor de Agrupar valores, haga clic en Agrupar valores.
    
    ![Menú Agrupar valores por selección manual con múltiples valores seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_groupreplace8.png)
    
    Se creará un grupo nuevo con el último valor seleccionado como nombre de grupo.Para editar el nombre del grupo, seleccione el campo agrupado y edite el valor o haga clic con el botón derecho (Control + clic en MacOS) en el campo agrupado y seleccione Editar valor en el menú.
    
    ![Un menú Agrupar y Reemplazar y opciones para editar el valor de los sobres seleccionados.](/tableau/current/es-es/prep/es-es/Img/prep_groupreplace9.png)
    
    ### Añadir e identificar valores no presentes en el conjunto de datos
    
    Si desea asignar valores en su conjunto de datos a un nuevo valor no existente, añádalo usando Agrupar valores (Agrupar y reemplazar en versiones anteriores).Para identificar fácilmente los valores no presentes en el conjunto de datos, estos valores se marcan con un punto rojo junto al nombre del valor en el editor de Agrupar valores.
    
    Por ejemplo, en la siguiente imagen, Wyoming y Nevada no aparecen en el conjunto de datos.
    
    ![Editor de valores de grupo en Tableau Prep con la opción de seleccionar valores de una lista para agregarlos al grupo.](/tableau/current/es-es/prep/es-es/Img/prep_outofsample1.png)
    
    Estas son algunas de las razones por las cuales un valor podría no estar en un conjunto de datos:
    
    - Acaba de añadir el nuevo valor manualmente.
    - El valor ya no se encuentra en los datos.
    - El valor se encuentra en los datos, pero no en el conjunto de datos de muestra.
    
    Para añadir un nuevo valor:
    
    1. En el panel Perfil o en el panel Resultados, seleccione el campo que desea editar.
    2. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) > Selección manual en el menú contextual.
    3. En el panel izquierdo del editor de Agrupar valores, haga clic en el icono ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) para añadir un nuevo valor.
    4. Escriba un nuevo valor en el campo y pulse Intro para añadirlo.
        
        ![Editor de Agrupar valores en Tableau Prep que muestra un nuevo valor escrito en el campo de valor.](/tableau/current/es-es/prep/es-es/Img/prep_OOSAdd.png)
    5. En el panel derecho, seleccione los valores que desea asignar al nuevo valor.
        
        ![Editor de Agrupar valores en Tableau Prep que muestra valores que no están en el conjunto de datos marcados con un punto rojo junto a los nombres de los valores.](/tableau/current/es-es/prep/es-es/Img/prep_OOSMap.png)
    6. (Opcional) Para añadir más valores nuevos al valor asignado, haga clic en el botón ![Un botón con un signo más.](/tableau/current/es-es/prep/es-es/Img/prep_addicon.png) en el panel derecho del editor de Agrupar valores.

## Asignar valores a un valor estándar de forma automática usando coincidencias parciales

Para buscar y agrupar automáticamente valores similares, use uno de los algoritmos de coincidencia parcial.Los valores de campo se agrupan debajo del valor que aparece con mayor frecuencia.Revise los valores agrupados, y añada o elimine valores en grupos según sea necesario.

Si utiliza funciones de datos para validar sus valores de campo, puede utilizar Agrupar valores (Agrupar y reemplazar en versiones anteriores) para hacer coincidir valores no válidos con valores válidos.Para obtener más información, consulte [Agrupar valores similares por la función de datos](https://help.tableau.com/current/prep/es-es/prep_validate_data.htm#Group_datarole)

Elija una de las siguientes opciones para agrupar valores:

- Pronunciación: busque y agrupe valores con una pronunciación parecida.Esta acción usa el algoritmo Metaphone 3, que indexa palabras según su pronunciación. Es más adecuado para palabras en inglés.Este tipo de algoritmo lo usan numerosos correctores ortográficos.Esta opción no se encuentra disponible para las funciones de datos.
- Caracteres habituales: busque y agrupe valores que tengan letras o números en común.Esta opción usa el algoritmo de huella digital por n-gramas, que indexa palabras por sus caracteres únicos una vez eliminados los signos de puntuación, los duplicados y los espacios.Este algoritmo funciona con todos los idiomas admitidos.Esta opción no se encuentra disponible para las funciones de datos.
    
    Por ejemplo, este algoritmo asociaría nombres representados como "John Smith" y "Smith, John" porque ambos generan la clave "hijmnost".Dado que este algoritmo no tiene cuenta la pronunciación, el valor "Tom Jhinois" tendría la misma clave "hijmnost" y también se incluiría en el grupo.
- Ortografía: permite buscar y agrupar valores de texto que se escriban de forma parecida.Esta opción utiliza el algoritmo de distancia Levenshtein para calcular la distancia de edición entre dos valores de texto con un umbral predeterminado fijo.A continuación, los agrupa cuando la distancia de edición sea inferior al valor de umbral.Este algoritmo funciona con todos los idiomas admitidos.Está disponible para su uso después de aplicar una función de datos.En ese caso, hace coincidir los valores no válidos con el valor válido más cercano utilizando la distancia de edición.Si el valor estándar no está en la muestra de su conjunto de datos, Tableau Prep lo añade automáticamente y lo marca como un valor que no está en el conjunto de datos original.
- Pronunciación y escritura: si asigna una función de datos a sus campos, puede usar esa función de datos para establecer coincidencias y agrupar valores con el valor estándar definido por su función de datos.Esta opción sirve para establecer coincidencias entre valores no válidos y el valor válido más similar en función de la ortografía y la pronunciación.Si el valor estándar no está en la muestra de su conjunto de datos, Tableau Prep lo añade automáticamente y lo marca como un valor que no está en el conjunto de datos original.Esta opción es la más adecuada para palabras en inglés.
    
    Para obtener más información, consulte [Limpiar datos y darles forma](#Group_datarole).¿Quiere obtener más información sobre estos algoritmos de coincidencia aproximada?Consulte [Agrupación automatizada en Tableau Prep Builder](https://www.tableau.com/es-es/blog/automated-grouping-tableau-prep-builder) en Tableau.com.

### Agrupar valores similares usando una comparación difusa

1. En el panel Perfil o en el panel Resultados, seleccione el campo que desea editar.
2. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png), seleccione Agrupar valores y elija una de estas opciones:
    
    - Pronunciación
    - Caracteres habituales
    - Ortografía
    
    ![Un menú desplegable muestra el valor del grupo por opciones.](/tableau/current/es-es/prep/es-es/Img/prep_groupreplace7.png)
    
    Tableau Prep Builder busca y agrupa valores coincidentes y los reemplaza por el valor más frecuente en el grupo.
3. Revise las agrupaciones y añada o elimine valores manualmente, o edítelos según sea necesario.A continuación, haga clic en Listo.

![Menú Agrupar valores por ortografía con tres elementos seleccionados en "Nombre del producto".](/tableau/current/es-es/prep/es-es/Img/prep_groupreplace6.png)

### Ajustar sus resultados al agrupar valores de campo

Si agrupa valores similares por ortografía o pronunciación, puede cambiar los resultados usando el control deslizante del campo para ajustar la precisión de los parámetros de agrupamiento.

En función de dónde coloque el control deslizante, puede tener más control sobre el número de valores incluidos en un grupo y el número de grupos que se crean.De forma predeterminada, Tableau Prep detecta la configuración de agrupación óptima y coloca el control deslizante en esa posición.

Cuando cambie el umbral, Tableau Prep analiza una muestra de los valores para determinar la agrupación nueva.Los grupos generados a partir de la configuración se guardan y se registran en el panel Cambios, pero no se guarda el umbral.La próxima vez que se abra el editor de Agrupar valores, ya sea al editar un cambio existente o realizar uno nuevo, el control deslizante de umbral aparecerá en la posición predeterminada, lo que le permite realizar los ajustes necesarios en función del conjunto de datos actual.

1. En el panel Perfil o en el panel Resultados, seleccione el campo que desea editar.
2. Haga clic en Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png), seleccione Agrupar valores (Agrupar y reemplazar en versiones anteriores) y elija una de estas opciones:
    
    - Pronunciación
    - Ortografía
    
    ![Una herramienta de coincidencia difusa agrupa los nombres por pronunciación.](/tableau/current/es-es/prep/es-es/Img/prep_fuzzy_slider1.png)
    
    Tableau Prep busca y agrupa valores coincidentes y los reemplaza por el valor más frecuente en el grupo.
3. En el panel izquierdo del editor Agrupar valores, arrastre el control deslizante hasta uno de los cinco niveles de umbral para cambiar los resultados.
    
    ![Cuadro de diálogo Agrupar por pronunciación con una lista de nombres de ciudades agrupados.](/tableau/current/es-es/prep/es-es/Img/prep_fuzzy_slider2.png)
    
    Para definir un umbral más preciso, mueva el control deslizante hacia la izquierda.Esto da como resultado menos coincidencias y crea menos grupos.Para establecer un umbral más amplio, mueva el control deslizante hacia la derecha.Esto da como resultado más coincidencias y crea más grupos.
4. Haga clic en Listo para guardar los cambios.

## Otros artículos de esta sección