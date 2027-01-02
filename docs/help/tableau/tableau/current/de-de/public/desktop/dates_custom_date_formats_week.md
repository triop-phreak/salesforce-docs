---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d2f8aa7389f5962217683943641ee1a3d5b72d930449051b79b25da0b639cc0
title: Verwendung von Platzhaltern für Wochen in benutzerdefinierten Datumsformaten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b93358896a7f06647b69fda6d5063f66a6e38916f669ee849001509ff02ca6e3
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Datumsformatierung für Wochen und Jahre nach ISO-8601

Für viele (nachfolgend aufgeführten) europäische Gebietsschemata ist in Tableau die Datumsformatierung für Wochen und Jahre nach ISO-8601 möglich.

Erweitern zum Anzeigen von europäischen Gebietsschemata in Tableau, die ISO-8601 unterstützen

da-DK, Dänisch (Dänemark)

se-SE, Samisch, nördlich (Schweden)

rm-CH, Rätoromanisch (Schweiz)

sms-FI, Samisch, Skolt (Finnland)

is-IS, Isländisch (Island)

de-DE, Deutsch (Deutschland)

km-KH, Khmer (Kambodscha)

nl-NL, Niederländisch (Niederlande)

smj-SE, Samisch, Lule (Schweden)

fi-FI, Finnisch (Finnland)

nn-NO, Norwegisch Nynorsk (Norwegen)

it-IT, Italienisch (Italien)

it-CH, Italienisch (Schweiz)

nb-NO, Norwegisch Bokmål (Norwegen)

pl-PL, Polnisch (Polen)

sv-SE, Schwedisch (Schweden)

et-EE, Estonisch (Estland)

lv-LV, Lettisch (Lettland)

hsb-DE, Obersorbisch (Deutschland)

kl-GL, Grönländisch (Grönland)

mk-MK, Mazedonisch (Nordmazedonien)

fo-FO, Färöisch (Färöerinseln)

se-NO, Samisch, nördlich (Norwegen)

as-IN, Assamisch (Indien)

fy-NL, Friesisch (Niederlande)

se-FI, Samisch, nördlich (Finnland)

ps-AF, Pashtu (Afghanistan)

prs-AF, Dari (Afghanistan)

de-CH, Deutsch (Schweiz)

sv-FI, Schwedisch (Finnland)

dsb-DE, Niedersorbisch (Deutschland)

de-LU, Deutsch (Luxemburg)

fr-CH, Französisch (Schweiz)

smj-NO, Samisch, Lule (Norwegen)

de-LI, Deutsch (Liechtenstein)

sma-NO, Samisch, südlich (Norwegen)

sma-SE, Samisch, südlich (Schweden)

smn-FI, Samisch, Inari (Finnland)

Die Nummerierung der Woche und des Jahrs in einem Kalender nach ISO-8601 weicht vom normalen gregorianischen Kalender ab. Der 2. Januar 2011 wird z. B. wie folgt dargestellt:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kalendersystem</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Wochennummer</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Jahreszahl</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gregorianisch</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

Beim Formatieren von Datumsangaben ist es wichtig, dass Monats-, Wochen- und Jahreszahlen aus demselben Kalendersystem stammen. Andernfalls ist das Datum möglicherweise sinnlos. Dazu gibt es zwei Möglichkeiten:

- Überlassen Sie Tableau die Annahme, welches Kalendersystem Sie für jeden der Platzhalter verwenden möchten. Wenn Sie z. B. `mm yyyy` (ein Monat gefolgt von einem Jahr) eingeben, verwendet Tableau das normale gregorianische Jahr. In diesem Fall ist die Verwendung dieses Jahres zusammen mit einer Monatsnummer sinnvoll.
- Fügen Sie in Ihrer Formatzeichenfolge hinter jedem Platzhalter für eine Woche (ww) oder ein Jahr (yyyy) eine Anmerkung ein, die angibt, um welche Art von Platzhalter es sich handelt:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Anmerkung</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Zu verwendender Kalender</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beispiel für eine Formatzeichenfolge</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gregorianisch</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

Wichtig: Wenn Sie eine korrekte Nummerierung der Woche nach ISO-8601 benötigen, muss Ihr Computer als Standort eines der [vorherigen](#Expand) Gebietsschemata ausgewählt haben, und Sie müssen den Wochenbeginn Ihrer Datenquelle auf Montag festlegen. (Informationen dazu finden Sie unter [Datumseigenschaften für eine Datenquelle](https://help.tableau.com/current/public/desktop/de-de/date_properties.htm).)

Andernfalls nummeriert Tableau Wochen entsprechend der Einstellung der Datenquelle für den Wochenbeginn, was möglicherweise zu Teilwochen am Anfang und Ende der erstellten Jahre führt.

**Hinweis:** Die ISO-Wochennummerierung wird unabhängig vom gewählten Gebietsschema nur dann verwendet, wenn Ihr Geschäftsjahr im Januar beginnt.

## Beispiele für Format-Strings für das Datum 31. Dezember 2013

Es folgen Beispiele für Format-Strings für das Datum 31. Dezember 2013, wobei m einen Platzhalter für einen Monat oder für den Tag eines Monats darstellt. Zeitplatzhalter wie Stunden, Minuten und Sekunden haben keinen Einfluss darauf, ob es sich um ein Jahr auf Wochenbasis oder Jahresbasis handelt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format-String</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formatierte Ausgabe</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (mehrdeutiges Format)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>