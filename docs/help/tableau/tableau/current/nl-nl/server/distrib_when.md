---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95836bdec32b93b06b5d84744e925758ef85b6ba037b099ce90fa9916bd94de4
title: Wanneer moet u knooppunten toevoegen en opnieuw configureren?
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_when.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 88c4d1e7abe3594d747b7d09e5c23205c05fd018f8cd3c396173cfb65b8c95eb
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wanneer moet u knooppunten toevoegen en opnieuw configureren?

Tableau Server kan worden opgeschaald en uitgebreid naarmate uw behoeften en vereisten evolueren. Hier zijn enkele richtlijnen om u te helpen bepalen of het tijd is om meer knooppunten aan uw systeem toe te voegen, de server opnieuw te configureren, of beide:

- **Meer dan 100 gelijktijdige gebruikers**: als uw implementatie gebruikersintensief is (>100 gelijktijdige lezers), is het belangrijk om voldoende VizQL-processen te hebben, maar niet zo veel dat ze de capaciteit van uw hardware te boven gaan. Het inschakelen van de [Gastgebruikersaccount](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor Tableau Server kan het aantal potentiële gelijktijdige lezers ook vergroten buiten de gebruikerslijst die u misschien denkt te hebben. De administratieve blik kan u helpen dit in kaart te brengen. Zie [Acties door specifieke gebruiker](https://help.tableau.com/current/server/nl-nl/adminview_user.htm) voor meer informatie.
- **Veelvuldig gebruik van extracten** en **frequente extractverversingen**: extracten kunnen veel geheugen en CPU-bronnen verbruiken. Er is niet één statistiek die bepaalt of een site wel of niet extractie-intensief in. Als u een paar extreem grote extracten hebt, kan uw site in deze categorie vallen. Maar ook wanneer u veel kleine extracten hebt. Sites waar extracten regelmatig worden vernieuwd (bijvoorbeeld meerdere keren per dag) worden vaak geholpen door meer nadruk te leggen op het achtergrondproces dat de vernieuwingstaken afhandelt. Gebruik de beheerweergave [Achtergrondtaken voor extracten](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd.htm) om uw huidige vernieuwingsfrequentie te zien. Extractie van zware sites profiteert van het isoleren van het Backgrounder-proces op diens eigen computer. Zie Configuratie met twee knooppunten in het onderwerp [Aanbevolen baselineconfiguraties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#two-node) voor meer informatie.
- **Query's uitvoeren in zware omgevingen**: als u trage queryprestaties ondervindt voor werkmappen die extracten gebruiken, kan het isoleren van knooppunten die query's op extracten van VizQL-processen afhandelen prestaties verbeteren en stabiliseren. Zie [Optimaliseren voor omgevingen met veel extract-query's](https://help.tableau.com/current/server/nl-nl/perf_tuning_long_queries_for_extracts.htm) voor meer informatie.
- **Mogelijke uitvaltijd**: als uw serversysteem als bedrijfskritisch wordt beschouwd en een hoog beschikbaarheidsniveau vereist, kunt u het zodanig configureren dat er rekening wordt gehouden met de serverprocessen die extracties verwerken, de opslagplaats en de gateway.