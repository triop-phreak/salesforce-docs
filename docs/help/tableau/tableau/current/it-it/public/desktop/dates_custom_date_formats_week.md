---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e3cc1403d47b3c84e71ea8f11e1a2242ec997cdc14a253579ab7c9f68442314
title: Utilizzo di segnaposto settimanali nei formati di data personalizzati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dates_custom_date_formats_week.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dates_custom_date_formats_week.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23aed882762b086b5ace548f24f762d43bed890e332059f29915520f24656c63
description: Use ISO-8601 week and year placeholders in custom date formats for supported locales.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Formattare le date utilizzando settimane e anni secondo lo standard ISO-8601

Per molte impostazioni locali europee (elencate di seguito), Tableau consente di formattare le date utilizzando settimane e anni secondo lo standard ISO-8601.

Espandi per visualizzare le impostazioni locali europee che supportano il formato ISO-8601 in Tableau

da-DK, danese (Danimarca)

se-SE, sami, settentrionale (Svezia)

rm-CH, romancio (Svizzera)

sms-FI, sami, skolt (Finlandia)

is-IS, islandese (Islanda)

de-DE, tedesco (Germania)

km-KH, khmer (Cambogia)

nl-NL, olandese (Paesi Bassi)

smj-SE, sami, Lule (Svezia)

fi-FI, finlandese (Finlandia)

nn-NO, norvegese nynorsk (Norvegia)

it-IT, italiano (Italia)

it-CH, italiano (Svizzera)

nb-NO, norvegese bokmål (Norvegia)

pl-PL, polacco (Polonia)

sv-SE, svedese (Svezia)

et-EE, estone (Estonia)

lv-LV, lettone (Lettonia)

hsb-DE, sorabo superiore (Germania)

kl-GL, groenlandese (Groenlandia)

mk-MK, macedone (Macedonia del Nord)

fo-FO, faroese (Isole Fær Øer)

se-NO, Sami, settentrionale (Norvegia)

as-IN, assamese (India)

fy-NL, frisone (Paesi Bassi)

se-FI, sami, settentrionale (Finlandia)

ps-AF, pashto (Afghanistan)

prs-AF, dari (Afghanistan)

de-CH, tedesco (Svizzera)

sv-FI, svedese (Finlandia)

dsb-DE, sorabo inferiore (Germania)

de-LU, tedesco (Lussemburgo)

fr-CH, francese (Svizzera)

smj-NO, sami, Lule (Norvegia)

de-LI, tedesco (Liechtenstein)

sma-NO, sami, meridionale (Norvegia)

sma-SE, sami, meridionale (Svezia)

smn-FI, sami, Inari (Finlandia)

La numerazione di settimane e anni in un calendario ISO-8601 è diversa da quella di un calendario Gregoriano standard. Ad esempio, la data 2 gennaio 2011 sarebbe rappresentata in questo modo:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Sistema di calendario</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Numero della settimana</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Numero dell’anno</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gregoriano standard</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2011</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">52</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2010</td></tr></tbody></table>

Quando si formattano le date, è importante verificare che i numeri di mese, settimana e anno appartengano tutti allo stesso sistema di calendario. In caso contrario, la data potrebbe risultare priva di senso. Esistono due possibili procedure:

- Lasciare che Tableau identifichi il sistema di calendario che desideri utilizzare per ogni segnaposto. Ad esempio, se digiti `mm yyyy` (un mese seguito da un anno), Tableau utilizza l’anno Gregoriano standard. In questo caso, sarebbe opportuno utilizzare tale anno con un numero di mese.
- Nella stringa formato, inserisci un’annotazione dopo ogni segnaposto di settimana (ss) o anno (aaaa) per indicare il tipo di segnaposto da utilizzare:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Annotazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Calendario da utilizzare</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Stringa formato di esempio</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">[A]</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ISO-8601</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ss[A] aaaa[A]</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[a]</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Gregoriano standard</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ss[a] aaaa[a]</td></tr></tbody></table>

  

Importante: per ottenere la numerazione della settimana corretta secondo il formato ISO-8601, configura la posizione del computer su una delle impostazioni locali [precedenti](#Expand) e imposta l’inizio della settimana dell’origine dati su lunedì. Per informazioni su come eseguire questa operazione, consulta [Proprietà data per un’origine dati](https://help.tableau.com/current/public/desktop/it-it/date_properties.htm).

In caso contrario, Tableau numererà le settimane in base all’impostazione dell’inizio della settimana dell’origine dati, il che può causare la creazione di settimane parziali all’inizio e alla fine dell’anno.

**Nota**: la numerazione della settimana ISO non si verifica se utilizzi un anno fiscale che non inizia a gennaio, indipendentemente dalle impostazioni locali selezionate.

## Esempi di stringhe formato per la data 31 dicembre 2013

Di seguito sono riportate stringhe formato di esempio per la data 31 dicembre 2013, dove m è un segnaposto per il mese o il giorno del mese. I segnaposto temporali, come ore, minuti e secondi, non determinano se un anno è su base settimanale o annuale.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Stringa formato</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Output formattato</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa[A]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2014 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa[a]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm aaaa[A]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">aaaa mm ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2013 12 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mm aaaa ss</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">12 2013 1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss mm aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss mm aaaa[A]</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 12 2014</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 (formato ambiguo)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa[a] mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa mm aaaa</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 12 2013</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ss aaaa aaaa mm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1 2014 2013 12</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">aaaa mm ss aaaa</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2013 12 1 2014</td></tr></tbody></table>