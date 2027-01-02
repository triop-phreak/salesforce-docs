---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c257ee81ea9e5342a750b33a054c1de51a4e649f73700d5bc2da61e1f11d3e55
title: De prestaties van Bridge-vernieuwingen optimaliseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_eds_performance.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_eds_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 420e029057f8cca2b053892a3effc3cd25a612f64bc87f1f4b6e057f5d7e59ae
description: Optimize Tableau Bridge refresh performance for embedded data sources.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De prestaties van Bridge-vernieuwingen optimaliseren

Tableau Bridge ondersteunt het vernieuwen van extracten van gepubliceerde en ingesloten databronnen. Door databronnen te publiceren, vergroot u het bereik van uw data-analyses binnen uw organisatie. Ingesloten databronnen worden opgeslagen in een werkmap en kunnen eenvoudig worden gedeeld zonder dat u de databron afzonderlijk hoeft te delen.

Zowel gepubliceerde als ingesloten databronnen hebben voordelen. Over het algemeen is een gepubliceerde databronvernieuwing via een bridge het beste voor langdurige vernieuwingstaken. Een ingesloten databronvernieuwing via een bridge is het geschiktst voor kortdurende vernieuwingstaken en voor geïntegreerde databronnen.

In de onderstaande tabel staan enkele aanbevelingen voor uw keuze tussen gepubliceerde databronnen en ingesloten databronnen op basis van prestaties bij gebruik van Bridge.

**Opmerking**: de prestaties zijn afhankelijk van de hardware en infrastructuur waarmee u werkt.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 280px;"><col style="width: 300px;"></colgroup><tbody><tr><td><b>Een gepubliceerde databron gebruiken </b></td><td><b>Een ingesloten databron gebruiken</b></td></tr><tr><td>Het publiceren van databronnen is een stap in de richting van centraal databeheer. U kunt de databron delen met meerdere werkmappen en beleidsregels maken die gericht zijn op het minimaliseren van de verspreiding van databronnen en om mensen te helpen de juiste data te vinden voor het werk dat ze doen. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources_about.htm">Best practices voor gepubliceerde databronnen</a> voor meer informatie over gepubliceerde databronnen.</td><td>U wilt de databronnen niet delen. Data zijn alleen beschikbaar binnen de werkmap; ze is niet beschikbaar voor andere gebruikers om verbinding mee te maken.</td></tr><tr><td>Wanneer u verbinding maakt met een geïntegreerde databron die alleen privénetwerkverbindingen bevat of waarbij er naast privénetwerkverbindingen alleen lichte openbare verbindingen zijn.</td><td>De ingesloten databron bevat grote datasets van een openbare netwerkdatabron en kortlopende taken van privénetwerkverbindingen.</td></tr><tr><td>Voor langdurige vernieuwingstaken en afhankelijk van uw Bridge-implementatie kan een gepubliceerde databron betere prestaties leveren.</td><td><p>Voor kortdurende vernieuwingstaken. Het gebruik van ingesloten databronnen levert mogelijk geen optimale prestaties op als de vernieuwingstijd voor uw databron naar verwachting meer dan 10 minuten bedraagt in een bestaande gepubliceerde databron of werkmap met directe verbindingen met data.</p><p>Om ervoor te zorgen dat langlopende vernieuwingstaken niet alle systeembronnen in beslag nemen en het vernieuwen van andere extracten op uw site niet hinderen, hanteert Tableau Cloud een time-outlimiet van 120 minuten voor vernieuwingstaken. Zie <a href="https://help.tableau.com/current/online/nl-nl/schedule_add.htm">Tijdlimiet voor het vernieuwen van extracten</a>.</p></td></tr></tbody></table>

## Problemen oplossen bij het vernieuwen van een ingesloten databronextract

Als een vernieuwingstaak de time-outlimiet bereikt, kunt u het probleem proberen op te lossen met de volgende mogelijkheden.

- Verklein de grootte van extracten. Zie [Optimaliseren voor extracten](https://help.tableau.com/current/server/nl-nl/perf_optimize_extracts.htm) voor meer informatie.
- Als u volledige vernieuwing gebruikt, kan een incrementele vernieuwing in sommige gevallen nuttiger zijn. Zie [Binnen de time-outlimiet blijven](https://help.tableau.com/current/online/nl-nl/schedule_add.htm) voor meer informatie.
- Converteer de ingesloten databron naar een gepubliceerde databron.