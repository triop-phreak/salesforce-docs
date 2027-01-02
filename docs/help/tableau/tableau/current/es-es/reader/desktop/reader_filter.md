---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3bf45da93db564613905fc9c6a3ca81e5e2f8e1a33984d123ebfa45fdbb4cb5
title: Filtrar datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/reader/desktop/reader_filter.md
canonical_url: https://help.tableau.com/current/reader/desktop/es-es/reader_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12cd4e5cc7b9ca1e36e97f7e80ea0642d47ebe380dc2e8d1634e6b53ed4d3e3a
description: Utilice el filtrado para seleccionar un subconjunto de los datos de la vista para centrarse en dichos datos o para excluirlos de la vista
---
[Saltar al contenido principal](#main-content)

# Filtrar datos

Utilice el filtrado para seleccionar un subconjunto de los datos de la vista para centrarse en dichos datos o para excluirlos de la vista.

## Filtrar con marcas o encabezados

Puede hacer clic en una marca para seleccionar los datos representados únicamente por esa marca, usar el cursor para seleccionar un conjunto de marcas, o bien puede hacer clic en un encabezado para seleccionar una sección de los datos. Al hacerlo, los datos de esas marcas o encabezado quedan resaltados, mientras que el resto de los datos quedan atenuados. Para volver a ver todos los datos, haga clic en cualquier lugar fuera de las marcas.

### Conservar o excluir datos

Puede eliminar completamente los datos seleccionados o puede conservarlos y eliminar el resto de los datos de una vista.

#### Para conservar o excluir datos:

1. Seleccione las marcas o los encabezados de los datos que desea conservar o excluir.
2. Haga clic con el botón derecho (Control clic en un Mac) en la marca o encabezado y, luego, haga clic en Conservar solo esto o en Excluir.

## Uso de las tarjetas de filtro

Los filtros son tarjetas en la hoja de trabajo que muestran un intervalo de datos. Si el autor del libro de trabajo incluyó una tarjeta de filtro, puede usar la tarjeta para incluir y excluir datos en la vista.

En cuanto a los campos de datos categóricos, los filtros se muestran como una lista de casillas de verificación o botones de selección para cada miembro del campo. Por ejemplo, un filtro para un campo de fecha podría indicar los siguientes miembros: 2011, 2012, 2013, 2014.

![](/tableau/current/es-es/reader/desktop/es-es/Img/rfilter1_157x125.png)

Para seleccionar datos en el filtro, seleccione los miembros que desee incluir.

El autor del libro de trabajo también puede configurar el filtro para excluir valores, lo que significa que los miembros seleccionados se filtrarán de la vista y que se incluirá el resto. Este modo es útil cuando generalmente desea mostrar la mayoría de los miembros y excluir solo algunos.

Para las medidas (datos numéricos), los filtros se muestran como una barra deslizante. Deslice los controles a la izquierda y a la derecha para definir el rango de valores que desea incluir en la vista. Por ejemplo, podría usar un filtro para que la medida Ventas solo incluya valores entre 15 000 $ y 45 000 $.

![](/tableau/current/es-es/reader/desktop/es-es/Img/rfilter2_156x72.png)

Para especificar valores superiores e inferiores exactos, haga clic en uno de los números del filtro y escriba un valor nuevo.

## Restablecer filtros

Puede restablecer los filtros y los demás cambios que haya hecho; para ello, haga clic en el botón Deshacer o revierta el libro de trabajo a su último estado guardado. Para obtener más información sobre cómo revertir un libro de trabajo, consulte [Reversión de libros de trabajo](https://help.tableau.com/current/reader/desktop/es-es/revert.htm).