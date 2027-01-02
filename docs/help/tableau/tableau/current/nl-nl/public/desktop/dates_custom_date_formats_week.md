---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4e0cc9ef4904d2f4f8d90f9324948e66ba5acc71f04b5d058c9a3baaceeff36
title: Op weken gebaseerde tijdelijke aanduidingen gebruiken in de aangepaste datumopmaak
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85e6639210bd1df91f302f2b53eb3c5fea76589b0f971ee27d821cae2fc45725
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datums opmaken met weken en jaren volgens ISO-8601

Bij veel Europese landinstellingen (hieronder vermeld) kunt u met Tableau datums opmaken met weken en jaren volgens ISO-8601.

Vouw uit om Europese landinstellingen te zien die ISO-8601 in Tableau ondersteunen

da-DK, Deens (Denemarken)

se-SE, Samisch, Noord (Zweden)

rm-CH, Reto-Romaans (Zwitserland)

sms-FI, Skolt-Samisch (Finland)

is-IS, IJslands (IJsland)

de-DE, Duits (Duitsland)

km-KH, Khmer (Cambodja)

nl-NL, Nederlands (Nederland)

smj-SE, Lule-Samisch (Zweden)

fi-FI, Fins (Finland)

Nn-NO, Noors Nynorsk (Noorwegen)

it-IT, Italiaans (Italië)

it-CH, Italiaans (Zwitserland)

nb-NO, Noors Bokmål (Noorwegen)

pl-PL, Pools (Polen)

sv-SE, Zweeds (Zweden)

et-EE, Ests (Estland)

lv-LV, Lets (Letland)

hsb-DE, Oppersorbisch (Duitsland)

kl-GL, Groenlands (Groenland)

mk-MK, Macedonisch (Noord-Macedonië)

fo-FO, Faeröers (Faeröereilanden)

se-NO, Samisch, Noord (Noorwegen)

as-IN, Assamees (India)

fy-NL, Fries (Nederland)

se-FI, Samisch, Noord (Finland)

ps-AF, Pashto (Afghanistan)

prs-AF, Dari (Afghanistan)

de-CH, Duits (Zwitserland)

sv-FI, Zweeds (Finland)

dsb-DE, Nedersorbisch (Duitsland)

de-LU, Duits (Luxemburg)

fr-CH, Frans (Zwitserland)

smj-NO, Lule-Samisch (Noorwegen)

de-LI, Duits (Liechtenstein)

sma-NO, Samisch, Zuid (Noorwegen)

sma-SE, Samisch, Zuid (Zweden)

smn-FI, Inari-Samisch (Finland)

De week- en jaarnummering in een kalender volgens ISO-8601 wijkt af van een standaard Gregoriaanse kalender. Hier ziet u hoe 2 januari 2011 zou worden weergegeven:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Kalendersysteem</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Weeknummer</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Jaartal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Standaard Gregoriaans</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

Bij het opmaken van datums is het belangrijk ervoor te zorgen dat uw maand-, week- en jaarnummers allemaal uit hetzelfde kalendersysteem komen. Anders is de datum misschien niet goed te begrijpen. Er zijn een paar manieren om dit te doen:

- Laat Tableau raden welk kalendersysteem u voor elke tijdelijke aanduiding wilt gebruiken. Als u bijvoorbeeld typt `mm yyyy` (een maand gevolgd door een jaar), gebruikt Tableau het standaard Gregoriaanse jaar. In dit geval is het zinvol om dat jaartal met een maandnummer te gebruiken.
- Plaats in uw opmaaktekenreeks een annotatie na elke tijdelijke aanduiding voor de week (ww) of het jaar (jjjj), om aan te geven wat voor soort tijdelijke aanduiding het moet zijn:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Annotatie</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Te gebruiken kalender</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Voorbeeld van opmaaktekenreeks</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[Y]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ww[Y] yyyy[Y]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[y]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Standaard Gregoriaans</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ww[y] yyyy[y]</td></tr></tbody></table>

  

Belangrijk: Om de juiste weeknummering volgens ISO-8601 te krijgen, moet de locatie van uw computer zijn ingesteld op een van de landinstellingen [hierboven](#Expand) en moet u het begin van de week van uw databron instellen op maandag. (Zie [Datumeigenschappen voor een databron](https://help.tableau.com/current/public/desktop/nl-nl/date_properties.htm) voor meer informatie over hoe u dit kunt doen.)

Anders nummert Tableau weken met behulp van de begin-van-week-instelling van uw databron, wat ertoe kan leiden dat er gedeeltelijke weken aan het begin en einde van jaren worden gemaakt.

**Opmerking**: ISO-weeknummering wordt niet toegepast als u een boekjaar gebruikt dat niet in januari begint, ongeacht de landinstellingen die u kiest.

## Voorbeeld van opmaaktekenreeksen voor de datum 31 december 2013

Hier volgen voorbeelden van opmaaktekenreeksen voor de datum 31 december 2013, waarbij m staat voor een tijdelijke aanduiding voor de maand of de dag van de maand. Tijdelijke aanduidingen voor tijd, zoals uren, minuten en seconden, hebben geen invloed op de vraag of een jaar wel of niet op een week of een jaar is gebaseerd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Opmaaktekenreeks</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Opgemaakte uitvoer</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">yyyy mm ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm yyyy ww</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww mm yyyy[Y]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (opmaak is dubbelzinnig)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy[y] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy mm yyyy</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ww yyyy yyyy mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">yyyy mm ww yyyy</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>