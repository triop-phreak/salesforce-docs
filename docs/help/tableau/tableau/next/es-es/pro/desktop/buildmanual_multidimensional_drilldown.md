---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9522b175f20e4751900114ae94a35151628e3480c1d1aaf8c57fa4f2e7c355c5
title: Bajada y subida de nivel en una jerarquía de una fuente de datos de cubo
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6614f5c8419e3b92bebdf28905e46d7929d919ad502fb0d268222f0d595e7177
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Bajada y subida de nivel en una jerarquía de una fuente de datos de cubo

**Nota:** Lo siguiente solo se aplica a determinadas fuentes de datos multidimensionales.

Las fuentes de datos multidimensionales (cubo) contienen jerarquías. Una de las maneras más útiles de navegar por las jerarquías es profundizar o sintetizar. Por ejemplo, si está examinando las ventas totales para diversos años, puede profundizar y ver las ventas para todos los meses dentro de cada año. De manera alternativa, si está examinando las ventas totales para todos los meses, entonces puede subir y ver las ventas para cada año.

## Jerarquías en fuentes de datos de cubo

**Cuando se establece conexión con fuentes de datos de cubo, no se pueden crear ni personalizar jerarquías en Tableau**. Las jerarquías se deben crear en el cubo **antes** de conectarse a él en Tableau.

Las jerarquías aparecen con el siguiente icono en el panel Datos: ![cube\_hierarchy1.png](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy1.png)

A continuación puede ver un ejemplo de una jerarquía:

![Jerarquía de categorías de productos ampliada con categorías de productos, subcategorías y nombres de productos.](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy2.1.png)

**Nota:** Solo puede profundizar o sintetizar en los campos que forman parte de una jerarquía.

## Profundizar y sintetizar en **todos** los miembros de dimensión de una jerarquía

Para profundizar o sintetizar en todos los miembros de dimensión de una jerarquía:

- En el estante Filas o Columnas (o en la tarjeta Marcas), haga clic en el signo más (+) en un campo para profundizar o en el signo menos (-) para sintetizar.
    
    ![ Desglose o suba en todos los miembros de dimensión de una jerarquía.](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy5.gif)

## Profundizar y sintetizar en miembros de dimensión **concretos** de una jerarquía

Para profundizar y sintetizar en miembros de dimensión concretos de una jerarquía:

- Haga clic con el botón derecho en un encabezado de tabla y seleccione Profundizar o Sintetizar.
    
    ![Desglose o suba en miembros de dimensión concretos de una jerarquía.](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy6.gif)
    
    Esto a menudo se conoce como profundización no uniforme porque se expone solo a los miembros de interés en lugar de a todos los miembros de un nivel determinado.
    
    Por ejemplo, a continuación puede ver la diferencia entre profundizar en todos los miembros de dimensión y hacerlo solo en miembros de dimensión concretos.
    
    **Miembro de dimensión concreto: bicicletas**
    
    ![Una tabla que muestra los importes de ventas categorizados por categorías y subcategorías de productos.](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy3.png)
    
    **Todos los miembros de dimensión**
    
    ![Una tabla que muestra los importes de ventas categorizados por subcategorías de productos.](/tableau/next/es-es/pro/desktop/es-es/Img/cube_hierarchy4.png)

Una razón para usar una profundización no uniforme es que la fuente de datos posee una jerarquía irregular (trazado asimétrico). Talvez también quiera ver los archivos secundarios solo para el miembro de interés.

**Nota:** La acción de profundizar y sintetizar deriva en el filtrado de datos.