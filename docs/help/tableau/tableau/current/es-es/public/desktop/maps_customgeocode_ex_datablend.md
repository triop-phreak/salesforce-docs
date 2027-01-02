---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23d52d0f7b4b6f8a042b968c686842695995efb14b46204105dc083bbcb62e25
title: Combinar datos geográficos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_customgeocode_ex_datablend.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_customgeocode_ex_datablend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a50f082d1454be154ae0d20f0c6daa1c36bb5f4453769cc8ef8cb00b789e6a57
description: Example of blending geographic data to plot custom locations on a map.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Combinar datos geográficos

Este ejemplo demuestra cómo combinar datos geográficos en Tableau usando dos pequeñas fuentes de datos de muestra. Siga los pasos de este tema para aprender a crear un archivo que defina sus datos geográficos, a combinar dos fuentes de datos y a crear la vista de mapa a partir de las dos fuentes de datos.

La vista incrustada siguiente, que se creó combinando datos geográficos con otra fuente de datos, muestra cines famosos de todo el mundo. Sitúe el ratón sobre las marcas de la vista para ver información sobre cada cine. Si quiere seguir los pasos de este tema, haga clic en Descargar en la vista de abajo y seleccione Libro de trabajo de Tableau. Así se abre la vista en Tableau Desktop.

## Paso 1: cree un archivo que defina sus datos geográficos

Si tiene una fuente de datos que contiene información geográfica que no se geocodifica automáticamente en Tableau, el primer paso es crear una segunda fuente de datos que defina los valores de latitud y longitud correspondientes a esa información. Posteriormente, se conectará a este archivo en Tableau Desktop y lo combinará con la fuente de datos original.

Cree una segunda fuente de datos con la siguiente información:

- **Columna de nombre geográfico**: esta columna incluye la información geográfica que quiera trazar en una vista de mapa y suele coincidir con un nombre de columna geográfica de los datos originales. Por ejemplo, si la fuente de datos original tiene una columna llamada Dirección postal, la segunda fuente de datos también debe tener una columna con el mismo nombre. Los datos de esta columna serían todas las direcciones postales que quiere trazar en una vista de mapa.
    
    Si la columna no coincide con ningún nombre de columna geográfica de la fuente de datos original, puede que tenga que editar las relaciones entre las dos fuentes de datos en Tableau Desktop. Para obtener más información, consulte el [paso 3](#Step3).
    
    Por último, esta columna no debe coincidir con los nombres de ninguna función geográfica que ya esté en Tableau, como **Condado**, **Código de área** o **CBSA/MSA**.
    
    **Nota:** Los datos de estas columnas pueden ser cadenas o números. Sin embargo, si las ubicaciones son números, especialmente números que empiezan por cero (por ejemplo, 00501), asegúrese de que el tipo de datos del campo esté establecido en Cadena en Tableau. Para obtener más información, consulte [Tipos de datos](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_datatypes.htm).
- **Columnas de latitud y longitud**: los valores de estas columnas deben estar en grados decimales (por ejemplo, 47,651808, -122,356881).

Abajo se muestra un ejemplo de una fuente de datos original con ubicaciones geográficas y otra fuente de datos que define esas ubicaciones geográficas.

<table><colgroup><col><col></colgroup><tbody><tr><td><b>Fuente de datos original</b></td><td><b>Segunda fuente de datos</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/blend_geodata2.png" alt="Una parte de una tabla sobre cines con los siguientes encabezados de columna: nombre, asientos estimados y dirección."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/blend_geodata1.png" alt="Una parte de una tabla con los siguientes encabezados de columna: dirección, latitud y longitud."></td></tr></tbody></table>

## Paso 2: conectarse a fuentes de datos

1. Conéctese a la fuente de datos original.
2. Conéctese a la fuente de datos que define los datos geográficos.
    
    ![Panel Datos que muestra las dimensiones del nombre, la dirección de la calle y los nombres de las medidas.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata3.png)

## Paso 3: editar relaciones

(Opcional) Si las dos fuentes de datos tienen los mismos nombres de columna, los datos se combinan automáticamente al añadir campos a la vista. Sin embargo, si el archivo que ha creado para definir los datos geográficos no tiene el mismo nombre de columna que los datos geográficos de la fuente de datos original, debe crear una relación entre los dos campos usando la opción Editar relaciones. Para obtener información sobre cómo editar relaciones, consulte [Combinar datos](https://help.tableau.com/current/public/desktop/es-es/multiple_connections.htm#step4relationships).

### Paso 4: trazar los datos en una vista de mapa

1. En el panel Datos, seleccione la segunda fuente de datos que define sus datos geográficos. En Medidas, asigne la función geográfica Latitud al campo Latitud y la función geográfica Longitud al campo Longitud. Para obtener más información, consulte [Asignar funciones geográficas](https://help.tableau.com/current/public/desktop/es-es/maps_geographicroles.htm).
    
    ![Asignar funciones geográficas a campos.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata4.gif)
2. En el panel Datos, seleccione la fuente de datos original y arrastre el campo que desea trazar en un mapa al área **Detalle** de la tarjeta **Marcas**.
    
    ![Arrastrar un campo de dimensión hasta detalle.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata5.gif)
    
    **Nota:** Este campo debe tener un tipo de datos de Cadena y ha de ser una dimensión. Para obtener más información sobre cómo cambiar el tipo de datos de un campo, consulte [Tipos de datos](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_datatypes.htm).
3. En el panel Datos, seleccione la segunda fuente de datos y haga doble clic en Latitud y Longitud para añadirlos a los estantes Columnas y Filas.
    
    El icono del vínculo ![Un icono de eslabón de cadena de color naranja rojizo.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata8.png) indica que el campo Dirección postal se combina con el campo Dirección postal de la fuente de datos original. El icono del vínculo dañado ![Un icono de eslabón de cadena azul roto.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata9.png) indica que el campo Dirección postal no se combina con el campo Dirección postal de la fuente de datos original.
    
    ![Un panel Datos muestra dos conjuntos de datos, dimensiones y opciones para filtrar y ordenar.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata6.png)

La vista ya se ha completado. Cada marca representa una dirección de la fuente de datos original.

![Un mapa del mundo con marcadores azules que indican la latitud y longitud promedio.](/tableau/current/es-es/public/desktop/es-es/Img/blend_geodata7.png)

## Consulte también

[Combinación de datos y Geocodificación personalizada](https://help.tableau.com/current/public/desktop/es-es/maps_customgeocode_datablend.htm)