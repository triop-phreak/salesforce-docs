---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94e000563274e766549e10b2598e7b3694302c03872e886c4f0312865f680455
title: Fechas continuas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8cbc7a938975dbd74b3ac2592d229bdc1aa851afe7dd4dde7dbfbaedc545766
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Fechas continuas

De forma predeterminada, las fechas aparecen en la vista como un campo discreto. Las partes de fecha (como el año o el mes) se pueden usar como cualquier otro campo discreto y crear etiquetas en la vista.

Sin embargo, puede cambiar las fechas a continuas si lo desea. Seleccione una de las opciones de Fecha continua en el menú contextual del campo para usar fechas truncadas (como marzo de 2020 o 25/03/2022) en lugar de partes de fechas. Las fechas continuas crean un eje en la vista.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Parte de la fecha discreta</td><td>Truncado de la fecha continua</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/date_level_date_part.png" alt="Menú desplegable con las siguientes opciones de fecha resaltadas: año, trimestre, mes, día y más."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/date_level_date_value.png" alt="Menú desplegable con los siguientes valores de fecha resaltados: año, trimestre, mes, número de semana, día y más."></td></tr></tbody></table>

## Cambiar el valor predeterminado

Puede hacer que un campo de fecha sea continua de manera predeterminada haciendo clic con el botón derecho (Control clic en un Mac) en el campo del panel Datos y seleccionando Convertir a continuo. El campo se vuelve verde y el valor predeterminado es una fecha continua cuando se usa en la vista. Para revertir a discreto nuevamente, haga clic con el botón derecho en el campo del panel Datos y seleccione Convertir a discreto.

## Consulte también

Para obtener más información sobre el impacto de usar los campos discretos y continuos, consulte [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/public/desktop/es-es/datafields_typesandroles.htm).