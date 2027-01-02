---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd7135a784bcc1de9e5fb37fd5e6882b2b9e599803d9de625a72f449f399dd49
title: Vertraging in achtergrondtaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server/nl-nl/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9861b5d2fdd6eb8e685bff09aeba570e3db2ddc1f5bcb868ebc9c3fbc4b0b342
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vertraging in achtergrondtaken

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders. Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**. Zie [Beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

In de weergave Vertragingen in achtergrondtaken wordt de vertraging weergegeven voor stroomtaken, extractvernieuwingstaken en abonnementstaken, dat wil zeggen de hoeveelheid tijd tussen het tijdstip waarop ze volgens de planning moeten worden uitgevoerd en het moment waarop ze daadwerkelijk worden uitgevoerd. U kunt de weergave gebruiken om plaatsen te identificeren waar u de serverprestaties kunt verbeteren door uw taakschema's te distribueren en door taken te optimaliseren.

![Een spreidingsdiagram geeft visueel de wachttijd voor extracten en abonnementen gedurende vijf dagen weer.](/tableau/current/nl-nl/server/nl-nl/Img/adminview_background_task_delay.png)

Hier volgen mogelijke redenen voor de vertragingen en manieren waarop u de vertragingen kunt verminderen:

- Veel taken zijn op hetzelfde tijdstip gepland. In de voorbeeldweergave worden taken met grote vertragingen elke dag op hetzelfde tijdstip geclusterd, waardoor er pieken in de wachttijd ontstaan. Houd er rekening mee dat u het filter Tijdlijn op één dag kunt instellen om taakvertragingen per uur te bekijken en de uren van de dag te identificeren waarop veel taken tegelijkertijd zijn gepland. Een oplossing voor dit probleem kan zijn om de taken te verdelen over de daluren om de belasting van de server te verminderen.
- Het duurt lang voordat bepaalde taken worden uitgevoerd, waardoor andere taken niet kunnen worden uitgevoerd. Er kan bijvoorbeeld een extractvernieuwingstaak zijn die verbinding maakt met een langzame databron of die een grote hoeveelheid data verwerkt. Gebruik de beheerweergave Achtergrondtaken voor extracten om te identificeren welke extractvernieuwingstaken langzaam worden uitgevoerd. Vervolgens kunt u de extractvernieuwingstaak optimaliseren door de data te filteren, de data samen te voegen of meerdere databronnen te maken voor afzonderlijke tabellen in een databron.
- Andere serverprocessen zijn tegelijkertijd actief en verbruiken serverresources en vertragen de prestaties. Houd het CPU- en geheugengebruik van serverprocessen in de gaten om te zien welke processen de meeste resources verbruiken en pas vervolgens de configuratie van processen op uw server aan. Raadpleeg [Data verzamelen met de Windows-prestatiemeter](https://help.tableau.com/current/server/nl-nl/perf_collect_perfmon.htm) voor meer informatie over monitoringprocessen. Raadpleeg [Prestaties verbeteren](https://help.tableau.com/current/server/nl-nl/perf_tuning.htm) voor meer informatie over het afstemmen van de prestaties van serverprocessen.