---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa60ecd1b9db084c3f88436ff2767f714a9b79df369667e0487f608001952891
title: Crear territorios en un mapa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea12cf2f291cc5c25e154643016c892e6df9f3ca0bb433f4e7705be1413eeaab
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear territorios en un mapa

Cuando analice datos de una vista de mapa, quizá le interese agrupar las ubicaciones _existentes_ para crear territorios o regiones propios como, por ejemplo, territorios de ventas de la organización.

En Tableau hay varias formas de crear territorios:

- [Opción 1: seleccionar y agrupar las ubicaciones en un mapa](#OnMap)
- [Opción 2: crear un territorio a partir de un campo geográfico](#group)
- [Opción 3: geocodificar un campo de territorio usando otro campo geográfico](#table)

## Opción 1: seleccionar y agrupar las ubicaciones en un mapa

Si ha creado una vista de mapa, puede seleccionar y agrupar ubicaciones (marcas) en el mapa para crear los territorios.

Por ejemplo, en la vista de mapa siguiente se muestra el total de ventas por código postal para una empresa con ventas en toda Australia.

![Mapa de Australia que muestra las ventas totales por código postal de una empresa con ventas en todo el país.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories1.png)

Lo primero que podría pensar es lo siguiente: Esos son muchos códigos postales. De hecho, existe una marca en esta vista de mapa para todos los códigos postales de cuatro dígitos en Australia y, a su vez, cada una de esas marcas tiene una agregación para SUM de Ventas. Si busca información de ventas para cada código postal de Australia, esta es la vista que le interesa.

Pero quizá no quiera analizar cada ubicación particular de la vista de mapa. Sino sus áreas, regiones o territorios propios como un conjunto. Por ejemplo, es posible que su organización divida Australia en cinco territorios de venta distintos y que desee analizar el total de ventas de cada uno.

En este caso, como ya ha creado una vista de mapa, puede seleccionar ubicaciones directamente en el mapa y agruparlas para crear sus territorios. Siga los pasos que se indican a continuación para obtener más información.

### Paso 1: seleccionar ubicaciones en el mapa para agruparlas en un territorio

En la vista de mapa, seleccione las ubicaciones (marcas) que quiera agrupar en un territorio propio. Para obtener más información sobre cómo seleccionar marcas, consulte [Seleccionar marcas](https://help.tableau.com/current/public/desktop/es-es/inspectdata_pan_zoom.htm#Select).

### Paso 2: crear el primer grupo (el primer territorio)

Al seleccionar marcas en la vista, o al mantener el cursor sobre una selección, se mostrará una descripción emergente. En esa descripción emergente, haga clic en el icono Grupo y, a continuación, seleccione el nivel de detalle por el que desee agrupar las ubicaciones.

![Mapa de Australia con la opción de nivel de detalle de código postal y país seleccionada en la descripción emergente.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories3.png)

Se añadirá un nuevo campo de grupo en el panel Datos con un icono de grupo al lado. Para cambiar las ubicaciones de la agrupación en cualquier momento, haga clic con el botón derecho en el campo de grupo del panel Datos y seleccione Editar grupo.

![Sección Dimensiones del panel Datos con una dimensión de grupo Código postal y país.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories4.png)

El nuevo campo también se añadirá a Color en la tarjeta Marcas.

![Sección Color de la tarjeta Marcas con dimensión de Código Postal y País.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories5.png)

Como puede ver, todas las marcas que seleccionó tienen ahora el mismo color.

### Paso 3: seguir agrupando datos para añadir territorios

Repita los pasos 1 y 2 para crear territorios adicionales. Cada territorio se añade como un grupo en el campo de grupo que creó el paso 2. Puede crear tantos territorios como desee.

### Paso 4: añadir el campo del grupo a la vista

En el panel Datos, arrastre el campo de grupo que acaba de crear a Detalle en la tarjeta Marcas. A continuación, para definir que cada territorio aparezca como una sola marca, también debe quitar los campos geográficos relacionados de la vista.

Por ejemplo, si ha agrupado códigos postales en el nivel **Código postal, País**, debe quitar los campos **Código postal** y **País** de la vista.

En la siguiente imagen, observe cómo los campos **Código postal** y **País** ya no aparecen en **Detalle** en la tarjeta **Marcas**, porque se han reemplazado por el campo **Código postal y país (grupo)**.

En este ejemplo puede ver que hay cinco grupos en el campo Código postal y país (grupo), por lo que aparecen cinco territorios en el mapa. Las agregaciones, como SUM (Ventas), se calculan en el nivel del territorio, en lugar de calcularlos de forma separada para cada ubicación del territorio.

Ahora puede ver la SUM (Ventas) de cada territorio por color. El territorio 5 es el que tiene más ventas.

![Campos de código postal y país grupales que se muestran dentro de seis territorios en un mapa de Australia.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories6.png)

## Opción 2: crear un territorio a partir de un campo geográfico

También puede crear territorios creando grupos en el panel Datos.

1. En el panel Datos, haga clic con el botón derecho en un campo geográfico (como Ciudad o Estado) y seleccione Crear > Grupo.
2. En el cuadro de diálogo de crear grupo, seleccione las ubicaciones que desee incluir en el primer territorio y haga clic en Grupo. Cada grupo que cree representa un territorio.
3. Repita el paso 2 hasta que haya creado todos los territorios y, a continuación, haga clic en Aceptar.
    
    El nuevo campo de grupo se añadirá al panel Datos.
4. En el panel Datos, arrastre el campo de grupo que acaba de crear a Detalle en la tarjeta Marcas.
    
    También puede arrastrar el campo a Color o Etiqueta en la tarjeta Marcas para que resulte más fácil diferenciar los distintos territorios.

### Cambiar ubicaciones de los grupos de territorio

Si quiere cambiar las ubicaciones de sus grupos de territorio en cualquier momento, haga clic con el botón derecho en el campo de grupo del panel Datos y seleccione Editar grupo.

## Opción 3: geocodificar un campo de territorio usando otro campo geográfico

Si su fuente de datos ya contiene un campo de territorio personalizado, le resultará muy rápido geocodificarlo para crear un mapa en Tableau mediante un campo geográfico de la fuente de datos.

La fuente de datos siguiente, por ejemplo, contiene un campo de territorio personalizado para áreas geográficas llamadas **Zone geographique**. Contiene los valores **Norte**, **Central** y **Sur**.

Si llevara este campo a Tableau sin ningún acompañamiento, Tableau no lo reconocería como datos geográficos.

Sin embargo, esta fuente de datos también contiene campos geográficos que Tableau _sí_ reconoce: **País**, **Región** y **Ciudad**.

Cada fila de esta fuente de datos contiene un valor para país, región, ciudad y zona geográfica. Por lo tanto, cada ubicación se asigna a un valor del campo de territorio personalizado.

![Tabla en Tableau con país, región, ciudad y un campo de territorio geocodificado personalizado.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories10.png)

Como el campo Zone geographique está incluido en el libro de trabajo con otros campos geográficos que contienen ubicaciones que Tableau reconoce, puede geocodificarlo en el nivel de detalle de uno de esos campos.

Siga los pasos siguientes para geocodificar un campo de territorio usando otro campo geográfico:

### Paso 1: asignar una función geográfica al campo de territorio

En la página de la fuente de datos, haga clic en el icono de tipo de datos del campo de territorio personalizado, seleccione Función geográfica > Crear a partir de y después seleccione un nivel de detalle para agregar el campo.

![Icono de tipo de datos resaltado sobre una tabla de datos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories9.png)

Las opciones que ve dependen de los campos geográficos disponibles en la fuente de datos. Elija el nivel de agregación que quiera para la vista. Si no está seguro del efecto que tendrá en la vista, pruebe diferentes niveles de detalle. Siempre puede deshacer el cambio y volver a intentarlo.

Después de asignar una función geográfica al campo de territorio, se añade al lugar correspondiente de la jerarquía de ubicación. Puede verla en el panel Datos de cualquier hoja de trabajo.

![Sección de ubicación del panel Datos que muestra la jerarquía de ubicación de las dimensiones geográficas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories8.png)

**Nota:** También puede hacer clic en el icono de tipo de datos que hay junto al campo en el panel Datos para geocodificar un campo de territorio mediante el procedimiento anterior.

### Paso 2: añadir el campo de territorio a la vista

Cree una vista de mapa y añada el campo de territorio recién geocodificado a la tarjeta Marcas. Puede colocarlo en Detalle, Color, Etiqueta o Descripción emergente. Tenga en cuenta que los campos de Detalle determinan el nivel de agregación de la vista.

El campo de territorio personalizado funciona de forma parecida al resto de campos geográficos.

En el ejemplo siguiente, el campo de territorio personalizado (Zone geographique) se encuentra en Detalle y Color en la tarjeta Marcas. Las ganancias medias se muestran por territorio (ya que el nivel de detalle más bajo es el campo de territorio).

Si añade otro campo geográfico a Detalle en la tarjeta Marcas, por ejemplo, el campo de país (Pays), la agregación se actualizará para mostrar información para ese nivel de detalle.

![Una vista con el campo de territorio agregado.](/tableau/current/es-es/public/desktop/es-es/Img/maps_custom_territories7.png)

### Combinar datos del territorio personalizado

Si su fuente de datos no contiene un campo de territorio, puede combinar un campo de territorio con otro campo geográfico de la fuente de datos. Para obtener más información, consulte [Combinar datos geográficos](https://help.tableau.com/current/public/desktop/es-es/maps_customgeocode_ex_datablend.htm). Después de haber combinado el campo de territorio personalizado con otro campo, siga el procedimiento de [Paso 1: asignar una función geográfica al campo de territorio personalizado](#step1) para geocodificar el campo de territorio.