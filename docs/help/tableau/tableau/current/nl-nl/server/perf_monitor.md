---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73d163b150d99ac9ef8f2d28c9540313de09fa4772a8a495eef3cc1e57e20311
title: Overzicht van prestatiebewaking
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/nl-nl/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a744e2f50df10a4620bdfc0bd2c44711680872a2f86734d59676b7ef53788b2
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Overzicht van prestatiebewaking

Wanneer u een server bewaakt, verzamelt en analyseert u data die aangeven of de server slecht presteert of problemen ondervindt. Als u bijvoorbeeld merkt dat uw server gedurende langere tijd 100% van de verwerkingscapaciteit gebruikt, weet u dat er een probleem is.

De data die u moet verzamelen en analyseren, kunnen worden onderverdeeld in de volgende brede categorieën:

- Data over resourcegebruik: hoe Tableau Server hardwareresources zoals schijfruimte, geheugen en processors gebruikt.
- Data over sessie- en laadtijden: hoe gebruikers omgaan met Tableau Server, inclusief hoe lang het duurt voordat weergaven worden geladen en hoeveel gelijktijdige gebruikers er zijn.
- Data over achtergrondtaken: hoe Tableau Server taken uitvoert die niet rechtstreeks aan een gebruikersactie zijn gekoppeld. Achtergrondtaken omvatten bijvoorbeeld extractvernieuwingstaken, abonnementstaken en meer.

Een deel van deze data, waaronder laadtijddata en data over het vernieuwen van extracten, zijn al toegankelijk via de beheerweergaven die in Tableau Server zijn ingebouwd. Om data over resourcegebruik te verzamelen, hebt u echter een externe tool voor prestatiebewaking nodig. (In dit gedeelte gebruiken we de Windows-prestatiemeter als voorbeeld, omdat dit onderdeel is van Windows Server.) Om aanvullende data over laadtijden en achtergrondtaken te verzamelen, kunt u verbinding maken met de Tableau Server-opslagplaats.

Nadat u de prestatiedata hebt verzameld die u wilt analyseren, kunt u de voorbeeldwerkmap in deze sectie gebruiken als uitgangspunt voor het analyseren van uw prestatiedata. Om het eenvoudiger te maken om uw prestatiedata op één plek te analyseren, kunt u de weergaven die u maakt, publiceren naar Tableau Server als aangepaste beheerweergaven.

Zie [Beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm) voor meer informatie over de ingebouwde beheerweergaven.

Zie [Aangepaste beheerweergaven maken](https://help.tableau.com/current/server/nl-nl/adminview_postgres.htm) voor meer informatie over aangepaste beheerweergaven.

Zie [Over Resource Monitoring Tool van Tableau](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm) voor meer informatie over geavanceerde monitoringtools.

**Opmerking:** Om de voorbeeldwerkmap te gebruiken en weergaven naar Tableau Server te publiceren, hebt u Tableau Desktop nodig.

## Andere artikelen in deze sectie