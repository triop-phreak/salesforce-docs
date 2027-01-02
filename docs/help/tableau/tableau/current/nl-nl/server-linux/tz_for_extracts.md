---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ff3ff350cb2c6b14fbebd9b78b360cc08357c5d61350009141be3c92faa2d69
title: De tijdzone van site voor extracten instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96d5b30994dba258bc1adc7169dd996fbd1f3eaf086b45f2b38127ffc572ea98
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De tijdzone van site voor extracten instellen

De standaardtijdzone voor op extracten gebaseerde databronnen op een site is UTC (gecoördineerde universele tijd). beheerders voor de Server kunnen een andere tijdzone instellen.

De tijdzone van de site voor extracten instellen:

1. Meld u als beheerder aan bij Tableau.
2. Klik op de site die u wilt configureren op `Settings`.
3. Selecteer in de sectie `Site Time Zone for Extracts` een tijdzone en klik vervolgens op `Save`.

In berekende velden zijn functies zoals NOW() of TODAY() afhankelijk van de tijdzone. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) in de Help bij Tableau Desktop voor meer informatie over extracten.

De tijdzone-instelling wordt niet alleen gebruikt voor op extracten gebaseerde databronnen, maar heeft ook invloed op interne extracten. Wanneer Tableau bijvoorbeeld verbinding maakt met op bestanden gebaseerde databronnen, zoals tekstbestanden, wordt er intern automatisch een extract gemaakt. Dit gebeurt ook wanneer Tableau een intern extract gebruikt om data van verschillende bronnen te integreren.

De tijdzone-instelling heeft ook invloed op de manier waarop bijschriften bij het relatieve-datumfilter worden weergegeven.

**Opmerking:** wanneer u een werkmap in een browser bekijkt, worden bijschriften bij relatieve-datumfilters (bijvoorbeeld 'Afgelopen 7 dagen') weergegeven in uw lokale tijdzone. Geëxporteerde bestanden (Downloaden > Afbeelding of Downloaden > PDF) worden echter gerenderd in de Tableau Cloud-pod, die de tijdzone van de pod gebruikt. Hierdoor kan het geëxporteerde filterbijschrift tot een dag afwijken van uw browserweergave. Dit is alleen van invloed op de bijschrifttekst: uw onderliggende data blijven accuraat. Om consistente bijschriften te behouden in alle browser- en geëxporteerde weergaven, gebruikt u in plaats daarvan een **Datumbereik**\-filter met vaste begin- en einddatums.