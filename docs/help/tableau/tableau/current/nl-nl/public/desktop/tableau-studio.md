---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6b97d427fa3ca0519eadd7cf3a64e3b9a36051d9d8248c2557826c57a5c63b5
title: Aan de slag met Tableau Studio
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51252a07f3b0171abc1dbac0917651bf0785ad863530b265aa591f4c61cb189e
description: Tableau Studio brengt de kracht van Tableau Agent naar de Tableau Desktop-ervaring die u kent en waardeert
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Tableau Studio

Tableau Studio brengt de kracht van Tableau Agent naar de Tableau Desktop-ervaring die u kent en waardeert.Deze gids is ontworpen om uw ervaring bij het creëren te stroomlijnen en introduceert belangrijke mogelijkheden binnen het platform: navigeren op de opnieuw ontworpen startpagina, naadloos verbinding maken met uw databronnen en gebruikmaken van AI-ondersteuning met Tableau Agent.U leert ook hoe u uw visuele werkruimte optimaliseert met de Canvas-modus en de functionaliteit uitbreidt met aangepaste werkruimte-uitbreidingen en -pakketten.

## Algemene vereisten

Zorg ervoor dat u aan de volgende vereisten voldoet:

1. Download en installeer Tableau Desktop-versie 2026.3.1 en zorg ervoor dat uw productcode is ingericht voor Tableau Studio.
2. Controleer of u over Creator- of hogere sitemachtigingen beschikt.
3. Schakel Tableau Agent in voor uw site.
4. Meld u aan bij een Tableau-site met een geschikte licentie:
    
    - **Tableau Cloud**: vereist Tableau Cloud+, Tableau+ of een Tableau Cloud-proefversie voor een nieuwe site.Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie.
    - **Tableau Server** (versie 2026.3 en hoger): vereist Tableau Server+.Als u een aangepaste gateway met OAuth-verificatie gebruikt, is Tableau Agent in Dashboards niet beschikbaar.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

**Opmerking**: als u geen Tableau+, Tableau Cloud+ of Tableau Server+ hebt, kunt u een proefversie van een nieuwe Tableau Cloud-site gebruiken om Tableau Studio te verkennen.Met de proefversie wordt een nieuwe Tableau Cloud-site gemaakt die losstaat van een bestaande site.Om te beginnen [meldt u zich aan voor een proefversie](https://www.tableau.com/nl-nl/products/trial).Meld u vervolgens aan als sitebeheerder bij de proefsite en schakel Tableau Agent in.Zie [AI in Tableau inschakelen met een Tableau Cloud-proefversie voor een nieuwe site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial) voor meer informatie.  
Als u Tableau+, Tableau Cloud+ of Tableau Server+ gebruikt, hebt u geen proefversie nodig.Download de nieuwste versie van Tableau Desktop en meld u aan met uw inloggegevens.Sitebeheerders moeten de Tableau Agent-site-instelling inschakelen voor alle gebruikers.

## Startpagina

Wanneer u Tableau Studio opent, is de nieuwe startpagina het eerste wat u ziet.De pagina biedt een vernieuwd, visueel bijgewerkt ontwerp waarmee u naadloos aan de slag kunt en dat is opgebouwd rondom het Tableau Agent-veld.

De startpagina weerspiegelt de directe chat-benadering van Tableau waarmee u meteen kunt gaan werken.Het doel is een frisse authoring-ervaring waarbij geen functies verloren gaan en ervaren gebruikers direct aan de slag kunnen in de volledige Tableau-interface die ze al kennen.

Vanuit hier kunt u natuurlijke taal gebruiken om via Tableau Agent met uw data te werken.De agent maakt gebruik van de informatie in uw verbonden databron om rechtstreeks in Tableau Studio wijzigingen voor te stellen, te bouwen en toe te passen.

### Verbinding maken met data

Wanneer u 'Verbinding maken' selecteert in Tableau Studio, heeft het nieuwe gelijknamige menu een nieuw en vereenvoudigd ontwerp dat de toegang tot uw data stroomlijnt.In plaats van een lange lijst met bestandstypen en servers kiest u uit vier duidelijke opties: Gepubliceerde databronnen, Bestanden, Connectors en Opgeslagen databronnen.Bij elke optie vindt u een pictogram en een korte beschrijving, zodat u direct ziet wat u kunt doen voordat u een optie selecteert.

Het menu Verbinding maken weerspiegelt hetzelfde doel als de rest van de nieuwe ervaring: een nieuwe manier om te beginnen waarbij geen mogelijkheden verloren gaan.De bestandstypen en databases die u voorheen in het deelvenster Verbinding vond, zijn nog steeds beschikbaar.U kunt ze nu bereiken via Bestanden en connectoren, waar u in de volledige lijst met bronnen kunt zoeken.

Van daaruit kunt u verbinding maken met data die op uw server zijn gepubliceerd, een bestand op uw computer openen, verbinding maken met een server of clouddatabase, of opnieuw verbinding maken met een databron die u hebt opgeslagen.Nadat u verbinding hebt gemaakt, kan Tableau Agent direct met uw databron werken.

## Tableau Agent

Tableau Agent is een AI-gestuurde authoring-assistent die is ingebouwd in Tableau Studio. Hiermee kunt u visualisaties maken en deze verfijnen via natuurlijke gesprekken.In plaats van diagrammen, berekende velden en werkbladen vanaf het begin handmatig te configureren, beschrijft u wat u wilt. Tableau Agent doet de rest en gebruikt uw verbonden databron om wijzigingen rechtstreeks in Tableau Studio voor te stellen, te bouwen en toe te passen.

### Studio-skills gebruiken

Tableau Studio-skills zijn beheerde mogelijkheden en herbruikbare analyseworkflows die de functionaliteit van Tableau Agent uitbreiden met behoud van de belangrijkste besturingselementen voor authoring, waaronder de hoofdwerkruimte, de chatinterface en slash-opdrachten.Ze bieden stapsgewijze begeleiding bij gespecialiseerde taken, zoals het controleren van de datakwaliteit, het oplossen van problemen met berekeningen of het beoordelen van werkmappen, zonder dat u ze handmatig hoeft te openen of uit te voeren.

Hoewel Tableau-skills vergelijkbaar zijn met algemene agentondersteuning, verschillen ze op de volgende manieren:

- **Betrouwbaarheid van de uitvoering:** algemene ondersteuning is gebaseerd op brede modelkennis en open formuleringen, terwijl geïnstalleerde skills beproefde, stapsgewijze workflows volgen die zijn afgestemd op specifieke taken.
- **Activeringsmechanisme**: algemene prompts vereisen beschrijvende uitleg, terwijl skills automatisch worden geactiveerd via korte triggerzinnen of slash-opdrachten.
- **Bronscope**: ingebouwde skills zijn vooraf geïnstalleerd in Tableau Studio, terwijl u aangepaste skills kunt maken of downloaden van Tableau Exchange om aan te sluiten op gespecialiseerde workflows.

Zie [Tableau Studio-skills toevoegen](https://help.tableau.com/current/pro/desktop/nl-nl/tableau-studio-agent-skills.htm) voor meer informatie over skills.

### Vibe-gecodeerde uitbreidingen

Met vibe-codering hebt u geen expertise van een ontwikkelaar meer nodig om een Tableau-uitbreiding te bouwen.U kunt eenvoudig uitbreidingen maken door simpelweg uw vereisten in begrijpelijke taal te beschrijven.

Tableau Agent beheert methoden voor 'scaffolding', lezen, patchen, valideren en publiceren van uitbreidingen, zelfs naar persoonlijke ruimtes.Het juiste oppervlak en de juiste hostingmodus worden automatisch geselecteerd en de authoringmogelijkheden van Tableau Agent bieden ondersteuning voor uitbreidingen voor visualisaties, dashboards en werkruimten.

## Canvasmodus

Met de canvasmodus breidt u uw visuele werkruimte uit met behoud van de belangrijkste besturingselementen voor ontwerpen, waaronder de hoofdwerkbalk (besturingselementen voor ongedaan maken/opnieuw uitvoeren, presentatie, focus, Laten zien en Tableau Agent), het tabblad Databron en de statusbalk onderaan.Hiermee verbergt u het tabblad Data, de containers Rijen en Kolommen en de kaarten Markeringen, Filters en Pagina's.

Hoewel vergelijkbaar met de presentatiemodus, verschilt de canvasmodus op de volgende manieren:

- **Statuspersistentie:** de instellingen voor de presentatiemodus worden opgeslagen in het .twb-bestand en hersteld bij het opnieuw openen.De status van de canvasmodus wordt niet opgeslagen en wordt dus opnieuw ingesteld wanneer u de werkmap opnieuw opent.
- Zichtbaarheid van de hoofdwerkbalk: de primaire werkbalk blijft zichtbaar in de canvasmodus, terwijl deze in de presentatiemodus verborgen is.

- **Tabblad Databron en statusbalk:** in de canvasmodus zijn beide toegankelijk, terwijl de presentatiemodus ze verbergt.

## Werkruimte-uitbreidingen

Werkruimte-uitbreidingen zijn een type Tableau-uitbreiding dat op werkruimteniveau wordt uitgevoerd en dus niet aan één werkmap is gekoppeld.Ze voegen aangepaste apps toe in het zijdeelvenster van Tableau Studio.Ze worden lokaal geladen vanuit de directory Mijn Tableau-opslagplaats.

1. Om een werkruimte-uitbreiding toe te voegen, downloadt u het .trex-bestand van de uitbreiding en plaatst u dit in uw Tableau-opslagplaats.
2. In Tableau Studio selecteert u Uitbreidingen en vervolgens Werkruimte-uitbreiding toevoegen.
3. Navigeer in het dialoogvenster dat verschijnt naar uw Tableau-opslagplaats en selecteer de uitbreiding die u wilt laden.

Opmerking: werkruimte-uitbreidingen kunnen niet worden verpakt in een .twbx.Als een werkruimte-uitbreiding aankomt in een geïmporteerd pakket, gebruikt u Pakket importeren.

Zie [Werkruimte-uitbreidingen gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/tableau-studio-workspace-extensions.htm) voor meer informatie over werkruimte-uitbreidingen.

## Pakketten

Met pakketten kunt u webinhoud samen met uitbreidingen (zoals werkruimte-, visualisatie- en dashboarduitbreidingen) rechtstreeks bundelen in een .twbx-bestand om het delen te vereenvoudigen.

Als u pakketten wilt aanpassen, kunt u ze bewerken met Tableau Agent of de bronbestanden uitpakken om ze in een IDE te wijzigen.

Toegang en distributie worden beheerd via machtigingen: standaard werkmapmachtigingen beheren het gebruik, voor publiceren zijn publicatierechten vereist en sitebeheerders bepalen de algehele beschikbaarheid, het pop-upgedrag en de downloadbronnen.

Beheerders kunnen pakketten op een site inschakelen door naar Instellingen te gaan en Pakketten te kiezen.

## Andere artikelen in deze sectie