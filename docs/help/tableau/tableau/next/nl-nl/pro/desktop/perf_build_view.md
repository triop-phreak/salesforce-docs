---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4517dd7435fdcbf9e18346b8cdfa905c200704bc001cbbb5e21a797ec0d6157b
title: Ontwerpen met het oog op prestaties bij het maken van een weergave
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a7f76cc036b19cb244aeacc4f532e816526908abedad6e69fbb74d2dba5459e
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ontwerpen met het oog op prestaties bij het maken van een weergave

U bent verbonden met uw data en u hebt uw databron samengesteld. De volgende stap is het maken van een weergave in Tableau. Er zijn een paar dingen waar u rekening mee moet houden als u de werkmap maakt, zodat deze sneller presteert tijdens het maken en ook nadat hij gemaakt is.

## Het veld Beschrijven gebruiken om uw data te leren kennen

In plaats van een dimensie naar de container Rijen te slepen zodat u de data kunt bekijken (waarvoor Tableau de data moet weergeven als een kruistabel, een van de traagste visualisatietypen), gebruikt u de optie Veld beschrijven. Klik met de rechtermuisknop op het veld in het deelvenster Data om een beschrijving van het datatype te bekijken zoals gerapporteerd door de databron, evenals een voorbeeld van de dimensielidwaarden.

## Werkmappen tot een redelijke omvang beperken

Hoe minder werkbladen en databronnen er in een werkmap staan, hoe sneller de bewerkingen zullen verlopen. Als u een groot onderwerp wilt onderzoeken en de neiging hebt om alles in één monolithische werkmap te stoppen, denk daar dan nog eens over na. Let op of uw werkmap trager wordt wanneer u een nieuwe weergave en extra query's toevoegt. Als de prestaties achteruitgaan naarmate u de omvang van de werkmap vergroot, kunt u overwegen om uw werkmap op te splitsen in afzonderlijke bestanden.

## Automatische updates uitschakelen

Wanneer u een veld in een container plaatst, genereert Tableau de weergave door automatisch een query op de data uit te voeren. Als u een compacte dataweergave maakt, kunnen de query's veel tijd kosten en de systeemprestaties aanzienlijk doen verslechteren. In dit geval kunt u query's in Tableau uitschakelen terwijl u de weergave maakt. U kunt de query's vervolgens weer inschakelen wanneer u klaar bent om de resultaten te bekijken. Zie voor meer informatie [Automatische updates uitschakelen om prestaties te verbeteren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/queries_autoupdates.htm).

## Let op waarschuwingen

Tableau geeft een dialoogvenster met een prestatiewaarschuwing weer wanneer u een grote dimensie (met veel leden) in een container probeert te plaatsen. Het dialoogvenster biedt vier keuzes, zoals hieronder weergegeven. Als u ervoor kiest om alle leden toe te voegen, kan dit een aanzienlijke verslechtering van de prestaties opleveren.

![Een meldingsbericht wanneer het aantal leden dat aan een container is toegevoegd het aanbevolen maximum overschrijdt. Er wordt een optie weergegeven om te filteren en vervolgens toe te voegen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/wwd_warning.png)

U krijgt mogelijk ook een waarschuwing te zien wanneer u te veel deelvensters in een tabel probeert te maken. In dit geval waarschuwt Tableau u dat de aangevraagde tabel 'meer dan het aanbevolen maximale aantal deelvensters bevat'. Het is het beste om niet meer dan het aanbevolen aantal vensters weer te geven, deels omdat u dan geen bruikbare weergave krijgt.