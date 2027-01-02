---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9f20b5141a269dea86e84b3c34345ddc35602e06765fbaea90572a325059c14
title: Werken met gepubliceerde databronnen op Tableau Public
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77fd74d776b803c0849685114f91d39d6862add6245ca4fe64244ccc06baa912
description: Om een visualisatie op Tableau Public te maken, moet u eerst verbinding maken met de data die u wilt visualiseren
products:
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werken met gepubliceerde databronnen op Tableau Public

Om een visualisatie op Tableau Public te maken, moet u eerst verbinding maken met de data die u wilt visualiseren.U kunt ervoor kiezen om verbinding te maken met een bestand, een connector voor data in de cloud te gebruiken of verbinding te maken met een gepubliceerde databron.Zie [Creators: Verbinding maken met data op het web](https://help.tableau.com/current/public/desktop/nl-nl/creator_connect.htm) voor meer informatie over verbinding maken met data op Tableau Public.

Als u verbinding maakt met een bestand of een connector gebruikt, worden het data-extract en de verbindingsinformatie ingesloten in uw visualisatie. Als u hetzelfde bestand als databron voor meerdere visualisaties wilt gebruiken, moet u het bestand voor elke visualisatie afzonderlijk uploaden. Een gepubliceerde databron scheidt de data van de visualisatie, zodat meerdere visualisaties verbinding kunnen maken met dezelfde databron en die databron wordt beheerd als een eigen entiteit.Dit betekent dat als de gepubliceerde databron wordt bijgewerkt, deze wijzigingen beschikbaar zijn voor alle verbonden visualisaties.

## Een visualisatie maken op basis van een gepubliceerde databron

Door verbinding te maken met een gepubliceerde databron kunt u eenvoudig experimenteren met Tableau Public.Met een gepubliceerde databron hoeft u zich geen zorgen te maken over het vinden van de juiste data en deze in de juiste vorm te krijgen voor gebruik met Tableau.Gepubliceerde databronnen staan vermeld op de Tableau Public-website en zijn klaar om verbinding mee te maken.

**Opmerking:** u kunt geen verbinding maken met gepubliceerde databronnen vanuit de Desktop-versie van Tableau Public.

1. Navigeer op de Tableau Public-website naar [Gepubliceerde databronnen](https://public.tableau.com/nl-nl/app/published-data-sources).Zorg ervoor dat u een desktopcomputer gebruikt om toegang te krijgen tot deze pagina.U kunt geen visualisaties maken op een mobiel apparaat.
2. Lees de beschrijvingen van de databronnen om er een te vinden die er interessant uitziet.
3. Selecteer onder Acties voor een databron de optie Visualisatie maken. U wordt rechtstreeks naar het Tableau Public-webauthoringcanvas geleid, waar u kunt beginnen met het visualiseren van de data.

U kunt ook verbinding maken met een gepubliceerde databron wanneer u een visualisatie vanaf nul maakt met Tableau Public-webauthoring.In het dialoogvenster Verbinding maken met data dat verschijnt wanneer u een visualisatie maakt, selecteert u Op deze site om door gepubliceerde databronnen te bladeren.

## Een gepubliceerde databron maken

Als u dezelfde databron opnieuw wilt gebruiken in meerdere visualisaties, maakt u een gepubliceerde databron.Wanneer u een databron publiceert naar Tableau Public, kunnen andere gebruikers ook visualisaties maken op basis van die databron.Als u de optie om een gepubliceerde databron te maken niet in uw profiel ziet, beschikt u niet over de machtiging om er een te maken.

1. Selecteer Maken > Databron in uw Tableau Public-profiel.
2. Selecteer in het dialoogvenster Verbinding maken met data het bestand of de connector die u wilt gebruiken voor uw databron.
3. Sleep de data op het tabblad Databron naar het canvas en configureer vervolgens eventuele relaties of joins.Zie [Databronnen instellen](https://help.tableau.com/current/public/desktop/nl-nl/datasource_prepare.htm) voor informatie over het configureren van databronnen.
4. Als u klaar bent met het configureren van uw data, selecteert u Publiceren als…
5. Voer een naam in voor de databron en selecteer Publiceren.
6. Voeg de beschrijving en tag voor de databron toe.Bij de Beschrijving voert u informatie in over wat de databron bevat, waar de data vandaan komen en desgewenst andere details.De beschrijving helpt andere gebruikers te beslissen of ze de databron willen gebruiken.Voer bij Tag één tag in om de databron te categoriseren.

Het tabblad Databronnen verschijnt in uw profiel.Vanuit de kolom Acties kunt u de databron bewerken.

## Een gepubliceerde databron bewerken of verwijderen

De databronnen die u hebt gepubliceerd, worden vermeld in uw Tableau Public-profiel.Nadat u een databron hebt gepubliceerd, kunt u de metadata of de databron zelf bewerken met de opties in de kolom Acties.Wijzigingen die u in een gepubliceerde databron aanbrengt, worden weergegeven in alle visualisaties die verbonden zijn met de databron.Als u een gepubliceerde databron verwijdert en andere gebruikers visualisaties hebben gemaakt op basis van die databron, werken deze visualisaties niet meer.

1. Selecteer het tabblad **Databronnen** in uw Tableau Public-profiel.
2. Selecteer in de kolom Acties het menu Meer acties (⋮).
3. Selecteer de actie die u wilt uitvoeren.U kunt de databron bewerken, de naam van de databron wijzigen, de tag voor de databron wijzigen, de beschrijving voor de databron bewerken en de databron verwijderen.