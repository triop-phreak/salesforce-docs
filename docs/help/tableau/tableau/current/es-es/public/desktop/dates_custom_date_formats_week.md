---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 943c3041ad4caa46634e6dfd4861edd2be2ef74c26e97320f45a28a950dae05c
title: Usar marcadores de posición basados en semanas en formatos de fecha personalizada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39de4bcdc4441491e10680ee99402ad9e5465cd1eae6e4f361308d38b2a93e43
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Dar formato a las fechas con las semanas y años de la norma ISO-8601

Para muchas configuraciones regionales europeas (que se indican a continuación), Tableau permite dar formato a las fechas utilizando las semanas y los años de la norma ISO-8601.

Amplíe la lista para ver las configuraciones regionales europeas compatibles con la norma ISO-8601 en Tableau

da-DK, danés (Dinamarca)

se-SE, sami (norte de Suecia)

rm-CH, romanche (Suiza)

sms-FI, sami de Skolt (Finlandia)

is-IS, islandés (Islandia)

de-DE, alemán (Alemania)

km-KH, jemer (Camboya)

nl-NL, holandés (Países Bajos)

smj-SE, sami de Lule (Suecia)

fi-FI, finés (Finlandia)

nn-NO, nynorsk noruego (Noruega)

it-IT, italiano (Italia)

it-CH, italiano (Suiza)

nb-NO, bokmål noruego (Noruega)

pl-PL, polaco (Polonia)

sv-SE, sueco (Suecia)

et-EE, estonio (Estonia)

lv-LV, letón (Letonia)

hsb-DE, alto sorbio (Alemania)

kl-GL, groenlandés (Groenlandia)

mk-MK, macedonio (Macedonia del Norte)

fo-FO, feroés (Islas Feroe)

se-NO, sami (norte de Noruega)

as-IN, asamés (India)

fy-NL, frisio (Países Bajos)

se-FI, sami (norte de Finlandia)

ps-AF, pastún (Afganistán)

prs-AF, darí (Afganistán)

de-CH, alemán (Suiza)

sv-FI, sueco (Finlandia)

dsb-DE, bajo sorbio (Alemania)

de-LU, alemán (Luxemburgo)

fr-CH, francés (Suiza)

smj-NO, sami de Lule (Noruega)

de-LI, alemán (Liechtenstein)

sma-NO, sami (sur de Noruega)

sma-SE, sami (sur de Suecia)

smn-FI, sami de Inari (Finlandia)

La numeración de las semanas y los años en un calendario acorde con la norma ISO-8601 difiere del calendario gregoriano estándar. A continuación se muestra cómo se representaría la fecha 2 de enero de 2011:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sistema de calendario</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Número de semana</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Año</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gregoriano estándar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

Al dar formato a las fechas, es importante asegurarse de que el mes, la semana y el año procedan del mismo sistema de calendario. En caso contrario, es posible que la fecha sea incorrecta. Hay dos maneras de hacerlo:

- Deje que Tableau deduzca el sistema de calendario que desea utilizar para cada marcador de posición. Por ejemplo, si escribe `mm yyyy` (un mes seguido de un año), Tableau utilizará el año gregoriano estándar. En este caso, lo lógico sería utilizar ese año con un número de mes.
- En la cadena de formato, inserte una anotación tras cada marcador de semana (ss) o de año (aaaa) para indicar el tipo de marcador de posición:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Anotación</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Calendario empleado</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Cadena de formato de ejemplo</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[A]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[a]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gregoriano estándar</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

Importante: Para que la numeración de las semanas con la norma ISO-8601 sea la correcta, la ubicación del equipo se debe establecer en una de las configuraciones regionales indicadas [arriba](#Expand) y debe establecer el inicio de semana de la fuente de datos en lunes (para obtener información sobre cómo hacerlo, consulte [Propiedades de fecha para fuente de datos](https://help.tableau.com/current/public/desktop/es-es/date_properties.htm)).

En caso contrario, Tableau numerará las semanas aplicando la configuración de inicio de semana de su fuente de datos, con lo que se podrían crear semanas parciales al inicio y fin de los años.

**Nota:** La numeración de las semanas de acuerdo con la norma ISO no se llevará a cabo si utiliza un año fiscal que no empieza en enero, independientemente de la configuración regional seleccionada.

## Cadenas de formato de ejemplo para la fecha 31 de diciembre de 2013

A continuación se muestran cadenas de formato de ejemplo para la fecha 31 de diciembre de 2013, donde "m" representa un marcador de posición de mes o de día. Los marcadores de posición de hora (horas, minutos y segundos) no influyen en el hecho de que un año se base en semanas o en años.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Cadena de formato</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Salida con formato</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (el formato es ambiguo)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>