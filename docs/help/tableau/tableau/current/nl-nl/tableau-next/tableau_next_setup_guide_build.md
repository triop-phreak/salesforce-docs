---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 974f2b408318e232c321384cb8373be4d27ae6b0c76e20195afd9a32c434e091
title: "Stap 7: Tableau Next uitbouwen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99292534e4991093f2baf32e6b312c0996e77053cd25f5bf60e0604d0400faf4
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 7: Tableau Next uitbouwen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Elke gebruiker met de machtiging Tableau Next\-beheerder, Tableau Next\-platformanalist of Tableau Next\-selfservice-analist.

**Over deze stap:** nu de installatie is voltooid en de functies zijn ingeschakeld, zijn u en uw team klaar om de data in Tableau Next te analyseren en actie te ondernemen.

## Werkruimten maken

**Waarom:** alles in Tableau Next wordt binnen een werkruimte gemaakt. Een werkruimte is een flexibele plek waar analisten analytische middelen kunnen maken en hergebruiken om vragen over hun data te beantwoorden.

Hoe u dit doet

1. Klik op de startpagina van Tableau Next op Nieuwe werkruimte.
2. Geef de werkruimte een naam.
3. Voeg een beschrijving toe voor de werkruimte.

Meer informatie: [Data analyseren in Tableau Next\-werkruimten](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Verbinding maken tussen data en werkruimten

**Waarom:** Tableau Next maakt gebruik van data van Data Cloud. Dit kan door toegang te krijgen tot bestaande assets in Data Cloud of door data (zoals een CSV- of Excel-bestand) van Tableau Next naar Data Cloud te uploaden.

Hoe u dit doet

1. Voeg een bestaande data-asset toe.
    
    1. Klik op het tabblad Werkruimte op Toevoegen en selecteer vervolgens Bestaand activum.
    2. Ga naar het venster Een object selecteren, en selecteer de assets die u wilt uploaden.
    3. Om uw zoekopdracht te verfijnen, filtert u de assets op type of voert u een naam in het zoekvak in.
    4. Klik Selecteren.
2. Upload een bestand.
    
    1. Vanuit een nieuwe werkruimte: klik op Verbinden met nieuwe gegevens en klik vervolgens op Bestanden uploaden.
    2. Vanuit een bestaande werkruimte: klik op Toevoegen, selecteer Nieuwe gegevens en klik vervolgens op Bestanden uploaden.

Meer informatie: [Data toevoegen aan een Tableau Next\-werkruimte](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Semantische modellen maken

**Waarom:** Met semantische modellen worden uw data samengevoegd tot één bron van waarheid, die overal in Salesforce toegankelijk is. Met semantische modellen kunt u uw data op consistente wijze in Salesforce interpreteren door ze toe te wijzen aan gestandaardiseerde zakelijke termen en logica.

Hoe u dit doet

1. Klik vanuit uw werkruimte op Toevoegen en selecteer Nieuw semantisch model.
2. Selecteer het datamodelobject waarop u relaties wilt bouwen en klik op Selecteren.
3. Als u nog een data-object wilt toevoegen, klikt u op het pluspictogram onder Data-objecten.
4. Als u de data-objecten wilt verbinden op basis van een gemeenschappelijk veld, kunt u een relatie maken. Dit kan handmatig, of u kunt Einstein [relaties laten voorstellen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm) voor u.
5. Klik op Suggesties weergeven, bekijk de suggesties en pas ze indien nodig toe. U kunt suggesties altijd in- of uitschakelen met de keuzeschakelaar Voorgestelde relaties.
6. Ga door met het bouwen van uw model door meer data-objecten, berekende velden, parameters en logische weergaven toe te voegen. Zie [Data structureren binnen een semantisch model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm) voor meer informatie.

**Opmerking:** Als u Concierge wilt gebruiken om statistische details en dashboards met natuurlijke taal te verkennen, moet u 'Analytics Agent Readiness' inschakelen voor het semantische model waarop de statistiek of het dashboard zijn gebaseerd.

Meer informatie: [Over semantische modellen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Statistieken definiëren en toevoegen

**Waarom:** Een statistiek is een zakelijke KPI die u in de loop van de tijd kunt volgen en gebruiken om prestaties of bedrijfsprocessen te beoordelen. Een statistiek wordt afgeleid van één of meer meetwaarden. U kunt een sentiment toepassen op een statistiek (bijvoorbeeld: 'up' is goed of slecht), aggregatie (bijvoorbeeld: som, niet-cumulatief, gemiddelde, minimum, maximum) en andere bedrijfscontexten.

Hoe u dit doet

1. Ga naar uw werkruimte en open het model dat u wilt gebruiken om een statistiek te definiëren.
2. Als u een nieuw meetgegeven wilt maken, opent u het vervolgmenu Nieuw en kiest u Meetgegevens.
3. Geef een definitie voor de statistiek. Zie [Een statistiek maken voor een semantisch model in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm) voor meer informatie.

Meer informatie: [Over statistieken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Visualisaties en dashboards bouwen

**Waarom:** Tableau Next is een platform voor visuele analyses. Visualisaties en dashboards zijn essentieel voor het analyseren van data in Tableau Next.

Hoe u dit doet

Het maken van visualisaties en dashboards is te complex voor één stapsgewijze sectie in deze handleiding. Lees deze Help-documentatie om te kijken hoe u visualisaties en dashboards met veel functies kunt bouwen in Tableau Next.

- [Inzichtelijke visualisaties maken in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Visualisaties zijn visuele weergaven van uw data in de vorm van een diagram of grafiek. Visualisaties zijn een krachtige manier om data te verkennen en analyseren. In Tableau Next kunt u visualisaties bouwen met uitgebreide functies, filters, berekeningen en acties.

- [Effectieve dashboards maken met Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Het Tableau Einstein-dashboard is ontworpen om uw workflow te stroomlijnen door een duidelijk, intuïtief overzicht te bieden van alle belangrijke informatie die u nodig hebt. Of u nu prestatiedata bijhoudt, taken beheert of belangrijke data bewaakt, met dashboards wordt alle informatie samengebracht op één plek.

## Assets delen en insluiten

**Waarom:** Zo kunt u uw werkruimten en assets delen met andere gebruikers. U kunt bijvoorbeeld Tableau Next\-statistieken en dashboards opnemen in Lightning-pagina's.

Hoe u dit doet

1. Een Tableau Next\-asset delen met een gebruiker
    
    1. Ga naar een werkruimte, dashboard, visualisatie of semantisch model, en klik op Delen.
    2. Ga naar het tabblad Toegang beheren en voer de naam in van de gebruiker met wie u assets wilt delen. Selecteer vervolgens de gebruiker.
    3. Voor werkruimten selecteert u de rol Viewer of Editor voor de gebruiker. Voor andere assettypen is alleen de rol Viewer beschikbaar.
    4. Klik op Toevoegen.
    5. Klik op Gereed om de opties voor delen te sluiten.
2. Een Tableau Next\-dashboard toevoegen aan een Lightning-pagina
    
    1. Ga naar de Lightning-pagina waarin u een dashboard wilt insluiten, klik op het pictogram Instellingen en selecteer Pagina bewerken.
    2. Ga naar het Lightning App Builder-deelvenster met componenten, selecteer Tableau Next\-dashboard en sleep de component naar de pagina.
    3. In het deelvenster met componenteigenschappen opent u de vervolgkeuzelijst met dashboards om het dashboard te selecteren dat u wilt insluiten. Configureer hierna de overige eigenschappen.
    4. Nadat u uw component hebt ingesloten, slaat u uw Lightning-pagina op en activeert u deze.
3. Een Tableau Next\-dashboard toevoegen aan een Lightning-pagina
    
    1. Ga naar de Lightning-pagina waarin u een statistiek wilt insluiten, klik op het pictogram Instellingen en selecteer Pagina bewerken.
    2. Ga naar het Lightning App Builder-deelvenster met componenten, selecteer Tableau Next\-statistiek en sleep de component naar de pagina.
    3. Configureer de eigenschappen in het deelvenster met componenteigenschappen.
    4. Nadat u uw component hebt ingesloten, slaat u uw Lightning-pagina op en activeert u deze.

Meer informatie: [Delen en insluiten](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## U bent klaar!

Gefeliciteerd! U hebt analytische inhoud gemaakt in Tableau Next.

## Bronnen

- [Data analyseren in Tableau Next\-werkruimten](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Data toevoegen aan een Tableau Next\-werkruimte](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Een relatie maken op basis van de voorgestelde relaties](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Analytics Agent Readiness inschakelen](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Data structureren binnen een semantisch model](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Over semantische modellen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Een statistiek maken voor een semantisch model in Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Over statistieken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Inzichtelijke visualisaties maken in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Effectieve dashboards maken met Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Delen en insluiten](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)