---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c8f59f480c73339345959a5ff56cdc3a59329f31064e54bd40df2a03a0f1249
title: Reemplazar fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 655f50e15aee77091fff7ace58549d072811ab6be724777ae895957747ad1a6e
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Reemplazar fuentes de datos

**Nota:** Tableau Cloud o Tableau Server no admiten el reemplazo de una fuente de datos, que debe realizarse en Tableau Desktop.

Los usuarios pueden actualizar un libro de trabajo o una hoja con una fuente de datos diferente. Al reemplazar una fuente de datos, no se combinan ni editan las fuentes de datos. Se redirigen los campos utilizados en la hoja de trabajo para asignarlos a los campos correspondientes en la nueva fuente de datos. Todos los campos que crea el usuario en la fuente de datos _original_ se copian en la nueva fuente de datos. Los campos que no están incluidos en la fuente de datos original deberán copiarse y pegarse manualmente en la _nueva_ fuente de datos antes de reemplazar la anterior. Cuando reemplaza una fuente de datos, las estructuras de carpetas no se copian.

No es necesario que las dos fuentes de datos sean idénticas. Las diferencias existentes entre las fuentes de datos afectarán a las hojas del libro de trabajo y a los campos de la vista. Se quitarán del panel Datos todos los campos, grupos, conjuntos y campos calculados que no existan en la nueva fuente de datos (o que tengan un nombre distinto). Para obtener más información sobre cómo reemplazar las referencias a campos para corregir campos no válidos, consulte [Editar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/howto_connect.htm).

### Reemplazar una fuente de datos

Complete los siguientes pasos para reemplazar una fuente de datos.

1. Abra un libro de trabajo que se conecte a la fuente de datos _original_.
2. Seleccione Datos > Nueva fuente de datos y, a continuación, conéctese a la _nueva_ fuente de datos.
3. En la página Fuente de datos, arrastre una tabla al lienzo para configurar la fuente de datos (en el caso de que no se haga automáticamente).
4. Vaya a la pestaña de la hoja y seleccione Datos > Reemplazar fuente de datos.
    
    **Nota:** Debe disponer como mínimo de un campo en la vista para que la opción Reemplazar fuente de datos esté disponible.
    
    ![Un menú desplegable de opciones para administrar fuentes de datos.](/tableau/current/es-es/pro/desktop/es-es/Img/connect_basic_replace1.png)
5. En el cuadro de diálogo Fuente de datos, seleccione la fuente de datos actual y la fuente de datos de reemplazo.
6. (opcional) En el campo **Actual**, seleccione la casilla de verificación para reemplazar solo la hoja de trabajo actual.
7. Cuando haya terminado, seleccione Aceptar.

Todas las hojas de trabajo, dashboards e historias que usaron la fuente de datos _original_ se actualizarán para usar la fuente de datos _nueva_. Haga clic en Deshacer en la barra de herramientas para revertir el cambio y volver a la fuente de datos original.

**Nota:** Solo se puede reemplazar una fuente de datos por otra cuando ambas son relacionales o de cubo (multidimensionales). En Tableau, las fuentes de datos de cubo solo son compatibles en Windows.

### Reemplazar la fuente de datos por una sola hoja

Si desea reemplazar la fuente de datos para una sola hoja, seleccione la casilla de verificación Reemplazar solo la hoja de trabajo actual.

![](/tableau/current/es-es/pro/desktop/es-es/Img/replace_datasource.png "Cuadro de diálogo Reemplazar fuente de datos con casilla de verificación seleccionada para reemplazar solo la hoja de cálculo actual")

## Fuentes de datos publicadas

Cuando se publica una fuente de datos de un libro de trabajo el libro de trabajo actual presente en Tableau Desktop se conecta automáticamente a la fuente de datos publicada y se cierra la fuente de datos local. Para obtener más información sobre la publicación de una fuente de datos, consulte [Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm).