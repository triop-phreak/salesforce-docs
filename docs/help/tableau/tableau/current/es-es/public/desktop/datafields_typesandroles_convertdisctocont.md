---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34e19c628a36f9f0992844407be3a26916a78bdfd316cc789e9e3de7486377f1
title: Convertir campos a discretos o continuos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d4510e13c5b39df2f5d8b380b66a4fa68a42ebd18f60584ff19ccea011c44e6
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Convertir campos a discretos o continuos

Puede convertir medidas de discretas a continuas o viceversa. Además, puede convertir las dimensiones de fecha y otras dimensiones numéricas en discretas o continuas. Para obtener más información sobre los campos discretos y continuos, consulte [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles.htm).

También puede [Convertir una medida en una dimensión](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles_convertdimtomeas.htm).

## Convertir medidas

Puede convertir medidas de discretas a continuas o viceversa. Haga clic en el campo y seleccione Discreto o Continuo. El campo es verde si es continua y azul si es discreta.

Para las medidas en el panel Datos, haga clic con el botón derecho en el campo y seleccione Convertir a discreto o Convertir a continuo. El color del campo cambia según corresponda.

## Convertir campos de fecha

Puede convertir campos de fecha a discretos o continuos. Las fechas discretas actúan como etiquetas y las fechas continuas tendrán un eje similar a una medida.

Haga clic en cualquier campo Fecha de la vista y seleccione una de las opciones del menú contextual para cambiarlo de discreto a continuo o viceversa:

Para convertir un campo de fecha en el panel Datos (y de este modo para determinar el resultado predeterminado al arrastrarlo a una vista), haga clic con el botón derecho en el campo y seleccione Convertir a discreto o Convertir a continuo.

## Utilizar el cuadro de diálogo Soltar campo

Como atajo en algunos casos de uso, puede hacer clic derecho y arrastrar (Opción y arrastrar en un Mac) un campo desde el panel Datos a la vista. Esto abre el cuadro de diálogo Soltar campo con varias formas del campo. Las opciones disponibles dependen del tipo de datos del campo que se está arrastrando. El propósito principal de este cuadro de diálogo es elegir la agregación, pero puede ofrecer opciones para cambiar de una dimensión a una medida o elegir entre continua y discreta.

![](/tableau/current/es-es/public/desktop/es-es/Img/dropfield_string.png "El cuadro de diálogo Soltar campo para una dimensión de cadena")

Seleccione la opción que desee utilizar y haga clic en Aceptar para completar la acción de arrastrar.