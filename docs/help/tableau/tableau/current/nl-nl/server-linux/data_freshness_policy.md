---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae9c95fccc288e8130a0e2c276f1cf30c8555ee54191f03c66ac9d3a7a1e0e34
title: Een beleid voor nieuwheid van data instellen voor querycaches en weergaveversnelling
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/data_freshness_policy.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/data_freshness_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c54bc68a0bc43fe668702af7b86a7b541aa4a63b36b40bf32aaf60d64e461d1
description: Set a data freshness policy to control how long Tableau caches query results for a workbook.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een beleid voor nieuwheid van data instellen voor querycaches

## Nieuwheid van data begrijpen voor querycaches

U hebt uw werkmap opgebouwd en uw team is er dol op. Maar soms moeten mensen op de knop Vernieuwen klikken om de meest up-to-date data in de visualisatie te laten verschijnen. U hebt de werkmap gebouwd met behulp van een liveverbinding, dus waarom moeten de data worden vernieuwd? Het antwoord is prestaties.

Om de prestaties te verbeteren, plaatst Tableau de resultaten van de gebruikte query's in de cache om data op te halen, zodat bij volgende bezoeken de data in de cache sneller kunnen worden hergebruikt en geretourneerd. U kunt op de knop Vernieuwen klikken om bijgewerkte data op te halen, maar dit kan de potentiële prestatiekosten verhogen.

Om de prestaties en de nieuwheid van data in evenwicht te brengen, stelt u een beleid voor de nieuwheid van data in voor uw werkmap. Wanneer u een beleid voor de nieuwheid van data instelt, worden uw data vernieuwd op het door u opgegeven tijdstip. Tableau visualiseert geen data in de cache die niet voldoen aan het nieuwheidsbeleid dat u hebt ingesteld.

## Het beste kiezen voor uw werkmap

Sommige mensen willen misschien geen plaatsing in de cache, zodat ze altijd over de nieuwste data beschikken, terwijl andere mensen misschien grote caches willen om de overheadkosten te verminderen en de prestaties van de werkmap te verbeteren. De eerste stap bij het opstellen van een beleid voor nieuwheid van data is beslissen wat goed is voor uw bedrijf.

Tableau Cloud vernieuwt de data in de cache standaard elke 12 uur en eigenaren van werkmappen kunnen een beleid voor nieuwheid van data instellen op werkmapniveau.

In Tableau Server kunnen serverbeheerders [een standaardbeleid voor cachen instellen voor alle sites op de server](https://help.tableau.com/current/server/nl-nl/config_cache.htm) en eigenaren van werkmappen kunnen een beleid voor nieuwheid van data instellen op werkmapniveau.

**Opmerking:** Beleid voor nieuwheid van data is niet beschikbaar in Tableau Desktop of voor werkmappen die extract en op bestand gebaseerde databronnen gebruiken.

## Een beleid voor nieuwheid van data in een werkmap bewerken

Als u een beleid voor nieuwheid van data in een werkmap wilt bewerken, moet u de eigenaar van de werkmap zijn en moet de werkmap een liveverbinding met de databron hebben.

1. Meld u aan bij een site op Tableau Cloud of Tableau Server.
2. Navigeer vanaf de startpagina of de pagina Verkennen naar de werkmap waarvoor u een beleid wilt instellen.
3. Gebruik het pictogram met de drie stippen (meer opties) om het menu te openen.
4. Selecteer Beleid voor het vernieuwen van data bewerken....
5. Kies een van de volgende opties:  
    Standaard voor site (12 uur)  
    Altijd live (Tableau ontvangt altijd de nieuwste data)  
    Vernieuw de data elke  
    Zorg ervoor dat de data vernieuwd is op
6. Selecteer OK.

Standaard voor site vernieuwt uw data elke 12 uur, wat een goede optie is als uw doelgroep uw dashboard regelmatig gebruikt, maar niet elke minuut nieuwheid van data nodig heeft.

Altijd live biedt te allen tijde de meest recente data, wat de laadtijd kan verhogen.

Met Vernieuw de data elke... kunt u opgeven hoe vaak data worden vernieuwd, met een granulariteit van minuten, uren, dagen of weken.

Met Zorg ervoor dat de data vernieuwd is op... kunt u de tijd en dag plannen waarop data worden vernieuwd. Als u elke maandag, woensdag en vrijdag om 09.00 uur Pacific Time een belangrijke vergadering heeft, kunt u instellen dat de data elke maandag, woensdag en vrijdag om 08.45 uur worden vernieuwd, zodat u over de meest recente data beschikt wanneer uw vergadering begint.