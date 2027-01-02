---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0631bd003e2efd82ad5727a0197b762979593723f336f47c247f56c4777b613c
title: Overzicht van prestatiebewaking
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b30785c486f15f8d5c4901447dae7654547f8437fdc3e5f0ed2c4f7dfd0ba9c
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overzicht van prestatiebewaking

Wanneer u een server bewaakt, verzamelt en analyseert u data die aangeven of de server slecht presteert of problemen ondervindt. Als u bijvoorbeeld merkt dat uw server gedurende langere tijd 100% van de verwerkingscapaciteit gebruikt, weet u dat er een probleem is.

De data die u moet verzamelen en analyseren, kunnen worden onderverdeeld in de volgende brede categorieën:

- Data over resourcegebruik: hoe Tableau Server hardwareresources zoals schijfruimte, geheugen en processors gebruikt.
- Data over sessie- en laadtijden: hoe gebruikers omgaan met Tableau Server, inclusief hoe lang het duurt voordat weergaven worden geladen en hoeveel gelijktijdige gebruikers er zijn.
- Data over achtergrondtaken: hoe Tableau Server taken uitvoert die niet rechtstreeks aan een gebruikersactie zijn gekoppeld. Achtergrondtaken omvatten bijvoorbeeld extractvernieuwingstaken, abonnementstaken en meer.

Een deel van deze data, waaronder laadtijddata en data over het vernieuwen van extracten, zijn al toegankelijk via de beheerweergaven die in Tableau Server zijn ingebouwd. Om data over resourcegebruik te verzamelen, hebt u echter externe tools voor prestatiebewaking nodig. Om aanvullende data over laadtijden en achtergrondtaken te verzamelen, kunt u verbinding maken met de Tableau Server-opslagplaats.

Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor meer informatie over de ingebouwde beheerweergaven.

**Opmerking:** Om de voorbeeldwerkmap te gebruiken en weergaven naar Tableau Server te publiceren, hebt u Tableau Desktop nodig.

## Andere artikelen in deze sectie