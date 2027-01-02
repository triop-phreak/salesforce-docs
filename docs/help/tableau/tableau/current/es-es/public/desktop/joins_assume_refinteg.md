---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a9d29a0ad4167df98b3bae66d169a851f04dd8b756a0be1f6018a6662aab6ac
title: Si damos por hecho la integridad referencial de las uniones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95bdac15491be62aff9b38e5fcc6314576ab46329962ec2fa767f4cfaa058336
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Si damos por hecho la integridad referencial de las uniones

En algunos casos, puede mejorar el rendimiento de la consulta para las uniones de columnas seleccionando la opción Asumir la integridad referencial del menú Datos. Cuando use esta opción, Tableau incluirá la tabla combinada en la consulta solo si los campos hacen referencia a ella específicamente en la vista.

![Menú de datos con la opción de asumir integridad referencial resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/joins_assumerefinteg.png)

Es adecuado usar esta configuración cuando se sabe que los datos tienen integridad referencial (consulte la definición a continuación), pero la base de datos no impone la integridad referencial o no puede imponerla. Si tiene la opción de configurar la integridad referencial en la base de datos, es mejor configurarla ahí que utilizar esta configuración, ya que puede mejorar el rendimiento tanto de la base de datos como de Tableau. La opción Asumir la integridad referencial de Tableau solo puede influir en el rendimiento de Tableau. Si los datos no tienen integridad referencial y activa esta configuración, puede que los resultados de las consultas no sean fiables.

Para entender en qué consiste la integridad referencial, imagine que se conecta a datos de ventas que tienen dos tablas: Ventas y catálogo de productos. Esas dos tablas se muestran a continuación:

<table><colgroup></colgroup><tbody><tr><td><p><b>Ventas</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de producto (Clave foránea)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Monto de venta</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fecha de transacción</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table></td><td><p><b>Catálogo de productos</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de producto (clave principal)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nombre de producto</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableta de 10 pulgadas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Smartphone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lámpara de escritorio</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tarjeta de memoria</td></tr></tbody></table></td></tr></tbody></table>

Ya que todos los productos que se venden deben estar listados en el Catálogo de productos, cada fila de la tabla Ventas tiene una fila correspondiente en la tabla Catálogo de productos. Cuando esas dos tablas se combinan en la ID de producto, obtiene una tabla que se ve así:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de producto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nombre de producto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID de producto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Monto de venta</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fecha de transacción</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableta de 10 pulgadas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableta de 10 pulgadas</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smartphone</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Lámpara de escritorio</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table>

Digamos que crea una vista para mirar el Monto de venta por Región. De forma predeterminada, arrastrar el campo Monto de venta a la vista crearía una consulta como esta:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

Al seleccionar Asumir la integridad referencial, le está indicando a Tableau que las tablas combinadas tienen integridad referencial. En otras palabras, está confirmando que la tabla Ventas siempre tendrá una fila correspondiente en la tabla Catálogo de producto. Ya que es cierto, Tableau no necesita información de la tabla Catálogo de productos para arrojar esos resultados. Cuando arrastra el campo Monto de ventas a la vista, Tableau puede simplificar la consulta a:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

Esta consulta simplificada frecuentemente puede arrojar resultados más rápidos ya que elimina la operación de combinar. Esta opción solo afecta las uniones internas, y no a las fuentes de datos con una tabla única.