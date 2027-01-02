---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2287feb2f6add1fe74fbced4128e25fceceeddd94136d30ab989b6601310eaa4
title: Tipos de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dd1203f2fc565a3eafb5ba6e29a4cfe242a98f3e5ba54f795fd4e534b9559ae
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Tipos de datos

Todos los campos de una fuente de datos tienen un tipo de datos. El tipo de datos refleja el tipo de información almacenada en ese campo, como enteros (410), fechas (23/1/2025) y cadenas ("Belgium"). El tipo de datos de un campo se identifica en el panel **Datos** mediante uno de los siguientes iconos.

## Iconos de tipos de datos en Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Icono</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo de datos</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_text.png" style="text-align: center;" alt="Valores de texto o cadena."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores de texto (cadena)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_date.png" style="text-align: center;" alt="Icono Valores de fecha."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores de fecha</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_datetime.png" alt="Valores de fecha y hora."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores de fecha y hora</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_number.png" style="text-align: center;" alt="Valores numéricos."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores numéricos (entero o decimal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_bool.png" style="text-align: center;" alt="Icono booleano verdadero."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores booleanos (solo relacionales)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/geoicon.png" style="text-align: center;" alt="Icono de globo que indica que se aplicó la función geográfica al campo."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Valores geográficos (se usan en mapas)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Rol de imagen (usado con URL de enlace de imagen)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/es-es/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Icono de clúster de grupo del Visor de esquemas."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Grupo de clústeres (se usa con <a href="https://help.tableau.com/current/public/desktop/es-es/clustering.htm" target="_blank" class="xref">Buscar clústeres en datos</a>)</td></tr></tbody></table>

Puede cambiar el tipo de datos de un campo en la página **Fuente de datos** o en el panel **Datos**.

## Cambiar el tipo de datos de un campo en la página Fuente de datos

A veces, Tableau interpreta incorrectamente el tipo de datos de un campo. Por ejemplo, Tableau podría interpretar un campo que contiene fechas como un tipo de datos de enteros, y no como un tipo de datos de fechas.

Puede cambiar el tipo de datos de un campo que formaba parte de la fuente de datos original (a diferencia de un campo calculado creado en Tableau) en la página **Fuente de datos**.

1. Haga clic en el icono del tipo de datos (como se muestra en la tabla anterior).
2. Seleccione un tipo de datos nuevo de la lista desplegable:
    
    ![Menú desplegable de tipo de datos con cadena y opciones predeterminadas seleccionadas.](/tableau/current/es-es/public/desktop/es-es/Img/datatype0.png)

**Consejo**: asegúrese de cambiar los tipos de datos antes de crear un extracto. Si no lo hace, es posible que los datos no sean exactos. Por ejemplo, si Tableau interpreta un campo de punto flotante de la fuente de datos original como un entero y usted crea el extracto antes de cambiar el tipo de datos del campo, se truncará parte de la precisión del campo de punto flotante resultante en Tableau.

Para obtener información sobre cómo cambiar los tipos de datos en la página Fuente de datos, consulte [Página de fuente de datos](https://help.tableau.com/current/public/desktop/es-es/environment_datasource_page.htm).

## Cambiar el tipo de datos de un campo en el panel Datos

Para cambiar el tipo de datos de un campo en el panel Datos, haga clic en el icono que hay a la izquierda del nombre del campo y, a continuación, seleccione un nuevo tipo de datos de la lista desplegable.

![Un menú desplegable muestra los tipos de datos de un campo, con la cadena seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/datatype2.png)

## Cambiar el tipo de datos de un campo en la vista

Para cambiar el tipo de datos de un campo en una vista, haga clic con el botón derecho (Control clic en un Mac) en el campo del panel Datos, seleccione Cambiar tipo de datos y, a continuación, seleccione el tipo de datos adecuado de la lista desplegable.

![Menú desplegable con el tipo de datos de cambio seleccionado y las subopciones de cadena y predeterminadas seleccionadas.](/tableau/current/es-es/public/desktop/es-es/Img/datatype1.png)

**Nota:** A veces, los datos de la base de datos son más precisos que lo que Tableau puede modelar. Cuando añade estos valores a la vista, se muestra una advertencia de precisión en la esquina derecha de la barra de estado. Consulte la [Información de la barra de estado](https://help.tableau.com/current/public/desktop/es-es/environment_workspace.htm#StatusBar).

## Tipos de datos combinados en datos procedentes de archivos

La mayoría de las columnas de un archivo de Microsoft Excel, Microsoft Access o CSV (valores separados por comas) contienen valores del mismo tipo de datos (booleanos, fechas, números o texto). Cuando se conecta al archivo, Tableau crea un campo en el área correspondiente del panel Datos para cada columna. Los valores de fechas y texto son dimensiones, mientras que los números son medidas.

Sin embargo, los archivos a los que se conecte podrían contener columnas con una combinación de tipos de datos (por ejemplo, números y texto, o números y fechas). Cuando se conecta al archivo, la columna de valores mezclados se asigna a un campo con un único tipo de datos en Tableau. Por lo tanto, una columna que contenga números y fechas podría asignarse como tipo de datos numéricos (convirtiéndose en una medida) o como tipo de datos de fecha (en tal caso, Tableau lo trataría como una dimensión).

Tableau determina cómo se deben asignar a los tipos de datos distintas columnas de valores combinados según los tipos de datos de las primeras 10 000 filas de una fuente de datos de Excel y las primeras 1024 filas de una fuente de datos CSV. Por ejemplo, si la mayoría de las primeras 10 000 filas son valores de texto, se asignará toda la columna para utilizar el tipo de datos de texto.

**Nota:** Las celdas vacías también crean columnas de valores mixtos, ya que su formato es diferente de texto, fechas o números.

Al determinar un tipo de datos para cada campo, si los valores de un campo no coinciden con ese tipo de datos, Tableau gestiona el campo de una de las muchas maneras posibles, en función del tipo de datos. Por ejemplo, Tableau a veces rellena estos campos con valores nulos, como se muestra en la tabla siguiente:

| Tipo de datos asignados | Tratamiento de otros tipos de datos en el campo |
| --- | --- |
| Texto | Las fechas y los números se consideran texto. No se crean valores nulos. |
| Fechas | El texto se considera un valor nulo. Un número se considera como el día en orden numérico desde 1/1/1900. |
| Números | El texto se considera un valor nulo. Una fecha se considera como el número de días desde 1/1/1900. |
| Booleano | Los textos, las fechas y los números se consideran valores nulos. |

Si el uso de campos basados en columnas de valores mixtos supone un problema a la hora de analizar los datos, puede hacer lo siguiente:

- Dar formato a las celdas vacías en la fuente de datos subyacente para que coincidan con el tipo de datos de la columna.
- Crear una columna nueva que no contenga los valores mixtos.