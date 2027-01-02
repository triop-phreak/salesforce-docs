---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcb56266ab3846c157808236d9c30bebf8167fd203d28af4cecfce9bf6e25a33
title: Tableau Next Overzicht
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8441ffdd46c659ac488bc52e2c3ec3db8683bd7a8a78c5c646009c2b072e0cc9
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Next Overzicht

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Tableau Next is een flexibel, API-first analyseplatform dat is ontwikkeld met een uniforme datalaag en vertrouwde semantiek en waarin Salesforce is geïntegreerd met Agentforce. Benieuwd hoe Tableau Next bij Tableau past? Zie [Producten en functies van Tableau](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_tableau_product_overview.htm).

**Tip:** ga naar de [Tableau Next\-documentatie](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) (in het Engels) in het Salesforce-helpcentrum voor meer informatie over Tableau Next.

Tableau Next is opgebouwd rond het concept van [werkruimten](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) die als organisatorische eenheden fungeren voor [assets](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Assets zijn de 'stukken' die worden gebruikt in analyses. Ze beginnen met data, die worden verrijkt met semantiek, vervolgens geanalyseerd met visualisaties en statistieken en uiteindelijk gepresenteerd in dashboards.

Typen assets en waar ze worden gemaakt en zich bevinden:

- **[Data](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** zijn altijd een Data 360-object: een DMO, DLO, CIO of CSV die is opgeslagen als een DLO. Zie [Essentiële dataterminologie en -concepten](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_sf_datacloud_terms.htm#data-terms-essentials) voor meer informatie.
- **[Semantische modellen](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** kunnen worden gemaakt in Data 360 of Tableau Next. Ze worden gemaakt met de Semantische modelsamensteller.
- **[Statistieken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** worden gemaakt op basis van een semantisch model, in Data 360 of in Tableau Next.
- **[Visualisaties](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** worden gemaakt in Tableau Next. Visualisaties worden gemaakt met de Visualisatiebuilder.
- **[Dashboards](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** worden gemaakt in Tableau Next. Dashboards worden gemaakt met de Dashboardbuilder.

![](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tab_next_data.png)

Analyses zijn pas nuttig als iemand ze ziet en erop reageert. Het [delen en insluiten](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) van Tableau Next\-assets vindt plaats tijdens het uitvoeren van werkzaamheden, ook in [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). En dankzij de ingebouwde [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) hebt u altijd een agent binnen handbereik om u te helpen bij het maken of gebruiken van analyses.

## Werkruimten om uw analytische assets te organiseren, ontwikkelen en delen

Werkruimten kunnen deze assets zelf bevatten of ze kunnen verwijzingen naar een asset bevatten. Assets bevinden zich in de werkruimte zelf, in een andere werkruimte of in Data 360. Een verwijzing naar een asset is een link naar een asset die zich buiten de werkruimte bevindt. De lijst met assets in een werkruimte is een lijst met mogelijke onderdelen die samen kunnen worden gebruikt voor een analyse.

![een werkruimte met daarin de verschillende typen assets](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tableau_next_workspace.png)

Als algemene regel geldt dat u een nieuwe werkruimte moet maken wanneer u aan een afzonderlijk project werkt dat een eigen verzameling assets nodig heeft. Als dezelfde assets nodig zijn voor gerelateerde analyses, kan dezelfde werkruimte worden gebruikt. Bij verschillende analysevragen (ook al zijn sommige van dezelfde assets mogelijk relevant), kan het nuttig zijn om een andere werkruimte te maken.

Assets moeten zich in één werkruimte bevinden. Ze kunnen in meerdere werkruimten worden gebruikt door een verwijzing naar een bestaand asset toe te voegen. Wanneer u het asset als een verwijzing toevoegt, wordt het niet naar de andere werkruimte gekopieerd. Het wordt daar alleen als bladwijzer opgeslagen, zodat u het gemakkelijk kunt openen.

## Typen assets in werkruimten

**Data** bevinden zich in Data 360, of het kunnen externe data zijn waarnaar wordt verwezen door een Data 360-object. Een Tableau Next\-werkruimte bevat eenvoudigweg de verbindingsgegevens voor de data.

- Tableau Next kan verbinding maken met DMO's (gegevensmodelobjecten), DLO's (gegevens-lakeobjecten) en CIO's (berekend-inzichtobjecten) van Data 360.
- Een CSV-bestand kan worden gekoppeld aan een Tableau Next\-werkruimte en de data kunnen als een DLO worden geüpload en opgeslagen in Data 360.

Zie [Essentiële dataterminologie en -concepten](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_sf_datacloud_terms.htm#data-terms-essentials) voor een meer gedetailleerde uitleg van data in de context van Tableau en Tableau Next.

**Semantische modellen** vormen de semantische laag en bestaan uit een datamodel (welke DMO's moeten worden gebruikt en hoe deze zich tot elkaar verhouden) en bedrijfsdefinities voor de data (veldnamen, aggregaties, berekeningen, enzovoort). Semantiek voegt in essentie betekenis toe door een context te bieden voor ruwe data. Semantische modellen worden gebouwd met behulp van de Semantische modelsamensteller, die beschikbaar is in Tableau Next en Data 360. De semantische modellen worden aangestuurd door de Tableau Semantiek-technologie die ook de query's bestuurt die nodig zijn voor analyses.

Zie [Basisprincipes van datasemantiek](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_sf_datacloud_terms.htm#semantics-essentials) voor een gedetailleerde uitleg van semantische modellen in de context van Tableau en Tableau Next.

**Statistieken** zijn gebouwd op semantische modellen in Tableau Next of [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) en vormen een gestroomlijnde manier om wijzigingen in een meetwaarde in de loop van de tijd bij te houden. Statistieken kunnen worden gegroepeerd en gefilterd op verschillende dimensies. In tegenstelling tot visualisaties hebben statistieken een consistente opmaak, zodat u in één oogopslag inzicht krijgt in belangrijke datatrends.

**Visualisaties** zijn de analyse-eenheden. Een visualisatie is één grafiek of diagram, door middel van slepen en neerzetten gemaakt met de Visualisatiebuilder. Dit kunnen bijvoorbeeld staafdiagrammen, lijndiagrammen of spreidingsdiagrammen zijn.

**Dashboards** kunnen statistieken van Tableau Next of Data 360 bevatten, evenals visualisaties van Tableau Next en dashboardspecifieke widgets zoals tekst, filters en knoppen. Dashboards kunnen ook acties ophalen die worden aangestuurd door Salesforce-flows. Omdat u een dashboard kunt opmaken en er meer context aan kunt toevoegen dan aan een visualisatie, is het verstandig om de meeste analyses voor zakelijke gebruikers uit te voeren via dashboards in plaats van via visualisaties.

## Werken met Tableau Next

### Uw data en semantiek waar u ook bent

Naarmate we sterkere integraties blijven bouwen voor [Tableau Next en Tableau](https://help.tableau.com/current/online/nl-nl/tableau_next_tableau_product_overview.htm), voegen we de mogelijkheid toe om analyses uit te voeren waar u maar wilt, ongeacht waar uw data zich bevinden.

Is het handig om data op de ene plek te hebben en de analyses op een andere plek uit te voeren? Er zijn verschillende redenen waarom het beter is om analyses uit te voeren in een andere omgeving dan de omgeving waarin uw data zich bevinden:

- U wilt in een vertrouwde omgeving werken.
- U moet functionaliteit gebruiken die alleen op een specifiek platform beschikbaar is.
- U wilt de analyse uitvoeren op de locatie waar uw consumenten zich bevinden.

### Interoperabiliteit

Tableau Cloud, Tableau Server en Tableau Desktop hebben een [Tableau Semantiek-connector](https://help.tableau.com/current/pro/desktop/nl-nl/examples_tableau_semantics.htm) voor het openen en gebruiken van semantische modellen uit Tableau Semantiek.

Tableau Next heeft de mogelijkheid om een [semantisch model van een gepubliceerde databron (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) te maken in een Tableau Cloud-site.

- **Opmerking**: Voor het maken van een semantisch model op basis van een gepubliceerde databron, moet er een koppeling zijn tussen de Salesforce-gebruiker en een Tableau Cloud-gebruiker. Zie [Vertrouwen instellen tussen Salesforce en Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) in de Help van Salesforce voor meer informatie.

### Agentforce voor analyses

Agentforce is een integraal onderdeel van Tableau Next. Met [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5) kunt u data sneller omzetten in inzichten met Data Pro, Concierge en Inspector.

### Tableau Next instellen voor de sitebeheerder

Tableau Next is diep geïntegreerd met Data 360. Er zijn verschillende stappen nodig om analisten en analysegebruikers over te brengen naar Tableau Next:

1. Data 360 instellen voor Tableau Next
2. Tableau Semantiek instellen
3. De Tableau Next\-beheerder maken
4. Tableau Next inschakelen
5. De Tableau Next\-machtigingsset toewijzen aan een gebruiker

Zie [Beheerder: Tableau Next instellen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) in de Help van Tableau Next of de [Tableau Next-installatiehandleiding](https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_setup_guide.htm) in de Help van Tableau.