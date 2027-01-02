---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38861c68b3727e00036596844e9c36d8b6205de5761940a162db2db4f11b6c19
title: Werkmapprestaties configureren na een geplande vernieuwing
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/perf_workbook_scheduled_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/perf_workbook_scheduled_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e1d568b8ca600ad69100d01857f6139942b0ff06a244e8f4bf13e65e3fdf5ca
description: Configure workbook caching to improve load times after a scheduled extract refresh.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmapprestaties configureren na een geplande vernieuwing

Om de laadtijden voor werkmappen te verbeteren, slaat Tableau Server de resultaten van query's in werkmappen op in de cache. Voor de meeste werkmappen worden de queryresultaten berekend en opgeslagen in de cache wanneer ze voor het eerst door een gebruiker op Tableau Server worden bekeken. Voor werkmappen die verbinding maken met dataextracten, kan Tableau Server echter de queryresultaten opnieuw berekenen wanneer de bijbehorende extractvernieuwingstaken worden uitgevoerd. Hierdoor wordt de laadtijd voor deze werkmappen verkort wanneer u ze voor het eerst bekijkt. Daarom is deze optie standaard ingeschakeld voor werkmappen die onlangs zijn bekeken.

> [!IMPORTANT]
> 
> **Belangrijk!** Opwarmen van de externe querycache is verouderd in versie 2023.1. Om de laadtijden van weergaven voor Tableau Server\-werkmappen te verbeteren, moet u in plaats daarvan Weergaveversnelling toestaan op uw site. Zie [Weergaveversnelling](https://help.tableau.com/current/server/nl-nl/data_acceleration.htm) voor meer informatie.

## De impact op prestaties bepalen

Hoewel deze optie de initiële laadtijd voor werkmappen verkort, verhoogt het opnieuw berekenen van queryresultaten ook de belasting op Tableau Server. Als uw Tableau Server-installatie al te kampen heeft met prestatiebeperkingen, kunt u deze optie uitschakelen of de drempel voor het cachen van werkmappen verlagen.

Hier volgen enkele mogelijke redenen waarom u deze optie zou willen uitschakelen of de drempel zou willen verlagen:

- In de administratieve weergave [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/server-linux/nl-nl/adminview_backgrnd_nonextract.htm) worden veel langlopende taken weergegeven in de categorie Opwarmen van externe querycache bij datawijziging.
- In de administratieve weergave [Vertraging in achtergrondtaken](https://help.tableau.com/current/server-linux/nl-nl/adminview_background_task_delay.htm) worden lange vertragingen weergegeven.
- Het CPU- en geheugenverbruik voor de Backgrounder-processen is consistent hoog.

Houd er echter rekening mee dat dit slechts een van de opties is die van invloed is op de prestaties van achtergrondtaken. Zie [Prestaties](https://help.tableau.com/current/server-linux/nl-nl/perf_toc.htm) voor meer informatie over prestaties.

## Cachen van werkmappen uitschakelen voor de server

Om de belasting op Tableau Server te verminderen, kunt u het cachen van werkmappen uitschakelen na een geplande vernieuwing op serverniveau. Als u deze optie uitschakelt, worden de queryresultaten voor werkmappen in Tableau Server opgeslagen in de cache wanneer de werkmappen voor het eerst worden bekeken.

Gebruik de volgende tsm configuration set-optie om het cachen van werkmappen na een geplande vernieuwing uit te schakelen:

backgrounder.externalquerycachewarmup.enabled

Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm) voor meer informatie over het gebruik van tsm set-opties.

## Cachen van werkmappen uitschakelen voor een site

U kunt het cachen van werkmappen na een geplande vernieuwing ook uitschakelen voor een afzonderlijke site. U kunt dit bijvoorbeeld doen als er één specifieke site is met veel langzame werkmappen die de belasting op de server verhogen.

1. Selecteer in de vervolgkeuzelijst Sites de site waarvoor u het cachen van werkmappen wilt uitschakelen.
2. Klik op Instellingen.
3. Wis het selectievakje in de sectie Prestaties werkmap na een geplande vernieuwing.

**Opmerking**: Hoewel deze optie beschikbaar is bij de instellingen van een individuele site, moet u over serverbeheerdermachtigingen beschikken om dit te kunnen bekijken.

## De drempel voor het cachen van werkmappen configureren

Tableau Server berekent alleen opnieuw queryresultaten voor werkmappen die geplande vernieuwingstaken hebben en onlangs zijn bekeken.

U kunt het aantal werkmappen verhogen of verlagen dat na een geplande vernieuwing in de cache wordt opgeslagen met de volgende tsm configuration set-optie:

backgrounder.externalquerycachewarmup.view\_threshold

De drempel is standaard ingesteld op 2.0. De drempelwaarde is gelijk aan het aantal weergaven dat een werkmap in de afgelopen zeven dagen heeft ontvangen, gedeeld door het aantal geplande vernieuwingen in de komende zeven dagen. (Als een werkmap de afgelopen zeven dagen niet is bekeken, is de kans klein dat dit binnenkort gebeurt. Daarom besteedt Tableau Server geen resources aan het opnieuw berekenen van query's voor de werkmap.)