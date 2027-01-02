---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b864b15380c31256c3c3f8e64efb0e73ab56dcdf59d5af01fa5caf5cbaf69c0a
title: Verschillen tussen relaties en joins
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datasource_relationships_learnmorepage.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datasource_relationships_learnmorepage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbb9386783792c58d2b843417fa210266600ca180227efbcb5d0f8e8a8e76669
description: Understand how relationships differ from joins and when each is appropriate.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verschillen tussen relaties en joins

Relaties zijn een dynamische, flexibele manier om data uit meerdere tabellen te combineren voor analyse. U definieert geen join-typen voor relaties, dus u zult geen Venndiagram zien wanneer u deze maakt.

U kunt een relatie zien als een contract tussen twee tabellen. Wanneer u een visualisatie bouwt met velden uit deze tabellen, haalt Tableau data uit deze tabellen binnen met behulp van dat contract om een query met de juiste joins te bouwen.

- **Geen join-type vooraf**. U hoeft alleen maar overeenkomende velden te selecteren om een relatie te definiëren ([geen join-typen](#WhereAreJoins)). Tableau probeert eerst de relatie tot stand te brengen op basis van bestaande sleutelbeperkingen en overeenkomende veldnamen. Vervolgens kunt u controleren of dit inderdaad de velden zijn die u wilt gebruiken, of dat u meer veldparen wilt toevoegen om beter te definiëren hoe de tabellen aan elkaar gerelateerd moeten worden.
- **Automatisch en contextgevoelig**. Relaties stellen joins uit naar de tijd en context van de analyse. Tableau selecteert join-typen automatisch op basis van de velden die in de visualisatie worden gebruikt. Tijdens de analyse past Tableau de join-typen op intelligente wijze aan en blijft het oorspronkelijke detailniveau in uw data behouden. U kunt aggregaties op het detailniveau van de velden in uw visualisatie zien, zonder dat u hoeft na te denken over de onderliggende joins. U hoeft geen LOD-expressies zoals FIXED te gebruiken om data in gerelateerde tabellen te dedupliceren.
- **Flexibel**. Relaties kunnen veel-op-veel zijn en volledige buitenste joins ondersteunen. Wanneer u tabellen combineert met behulp van relaties, is het alsof u voor elk visualisatie een aangepaste, flexibele databron maakt, allemaal in één databron voor de werkmap. Omdat Tableau alleen query's uitvoert op tabellen die nodig zijn op basis van velden en filters in een visualisatie, kunt u een databron samenstellen die voor diverse analyseflows kan worden gebruikt.

Zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) en [Laat u niet afschrikken door relaties](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_dont_be_scared.htm) voor meer informatie.

> [!TIP]
> 
> **Joins zijn nog steeds beschikbaar als optie voor het combineren van uw data**. Dubbelklik op een logische tabel om naar het join-canvas te gaan. Zie [Waar zijn de joins gebleven?](#WhereAreJoins) voor meer informatie.

**Bekijk een video**: Bekijk deze video van 5 minuten voor een inleiding tot het gebruik van relaties in Tableau.

**Opmerking**: De interface voor het bewerken van relaties die in deze video wordt getoond, wijkt mogelijk enigszins af van de huidige versie, maar heeft dezelfde functionaliteit.

Zie ook videopodcasts over relaties van [Actieanalyses](https://action-analytics.com/library/), zoals [Waarom heeft Tableau relaties uitgevonden?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Klik op Videopodcast in de [Bibliotheek](https://action-analytics.com/library/) om meer te zien.

In de volgende Tableau-blogposts vindt u meer relevante informatie over hoe relatiequery's werken:

- [Relaties, deel 1: Introductie van nieuwe datamodellering in Tableau (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaties, deel 2: Tips en trucs (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaties, deel 3: Vragen stellen over meerdere gerelateerde tabellen (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

## Kenmerken van relaties en joins

Relaties zijn een dynamische, flexibele manier om data uit meerdere tabellen te combineren voor analyse. Wij adviseren om relaties als eerste aanpak te gebruiken bij het combineren van uw data, omdat dit de voorbereiding en analyse van data eenvoudiger en intuïtiever maakt. [Gebruik joins alleen als het echt nodig is](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

Hier volgen enkele voordelen van het gebruik van relaties om tabellen te combineren:

- Uw databron is eenvoudiger te definiëren, wijzigen en hergebruiken.
- Het is eenvoudiger om data uit meerdere tabellen op het juiste detailniveau (LOD) te analyseren.
- Er zijn geen LOD-expressies of LOD-berekeningen vereist voor analyse op verschillende detailniveaus.
- Query's worden alleen uitgevoerd op data uit tabellen met velden die in de huidige visualisatie worden gebruikt.

### Relaties

- Worden weergegeven als flexibele noedels tussen logische tabellen
- Vereisen dat u overeenkomende velden tussen twee logische tabellen selecteert
- Vereisen niet dat u een join-type moet selecteren
- Maken alle rij- en kolomdata uit gerelateerde tabellen mogelijk beschikbaar in de databron
- Handhaven het detailniveau van elke tabel in de databron en tijdens de analyse
- Maken onafhankelijke domeinen op meerdere detailniveaus. Voegen tabellen niet samen in de databron.
- Maken tijdens de analyse automatisch de juiste joins, op basis van de gebruikte velden.
- Dupliceren geen geaggregeerde waarden (wanneer prestatieopties zijn ingesteld op Veel-op-veel)
- Behouden niet-overeenkomende meetwaarden (wanneer prestatieopties zijn ingesteld op Sommige records komen overeen)

### Joins

Joins zijn een meer statische manier om data te combineren. Joins moeten vooraf, vóór de analyse, tussen fysieke tabellen worden gedefinieerd en kunnen niet worden gewijzigd zonder dat dit gevolgen heeft voor alle bladen die de betreffende databron gebruiken. Joins voegen tabellen altijd samen tot één tabel. Hierdoor ontbreken soms niet-overeenkomende waarden in samengevoegde data, of worden geaggregeerde waarden gedupliceerd.

- Worden weergegeven met Venndiagrampictogrammen tussen fysieke tabellen
- Vereisen dat u join-typen en join-componenten selecteert
- Joins voegen fysieke tabellen samen tot één logische tabel met een vaste combinatie van data
- Kunnen niet-overeenkomende meetwaarden kwijtraken
- Kunnen geaggregeerde waarden dupliceren wanneer velden zich op verschillende detailniveaus bevinden
- Ondersteunen scenario's waarvoor één datatabel nodig is, zoals extractfilters en aggregatie

## Vereisten voor het gebruik van relaties

- Bij het relateren van tabellen moeten de velden die de relaties definiëren hetzelfde datatype hebben. Als u het datatype op de pagina Databron wijzigt, wordt deze vereiste niet gewijzigd. Tableau gebruikt voor query's nog steeds het datatype in de onderliggende database.
- U kunt geen relaties definiëren op basis van geografische velden.
- Circulaire relaties worden niet ondersteund in het datamodel.
- U kunt geen relaties tussen gepubliceerde databronnen definiëren.

### Factoren die de voordelen van gerelateerde tabellen beperken

- Vervuilde data in tabellen kunnen de analyse met meerdere tabellen complexer maken. Dit betreft bijv. tabellen die niet zijn gemaakt met een goed gestructureerd model in gedachten en die een combinatie van meetwaarden en dimensies in meerdere tabellen bevatten.
- Het gebruik van databronfilters beperkt de mogelijkheid van Tableau om join-culling op de data toe te passen. Join-culling is een term voor de manier waarop Tableau query's vereenvoudigt door onnodige joins te verwijderen.
- Tabellen met veel ongeëvenaarde waarden in relaties.
- In versie 2020.2 tot en met 2024.1: Meerdere feitentabellen in verband brengen met tabellen met meerdere dimensies (pogingen om gedeelde of conformerende dimensies te modelleren). In versie 2024.2 en hoger kunt u relaties op basis van meerdere feitentabellen gebruiken om deze gevallen af te handelen. Zie [Analyse op basis van meerdere feitentabellen met relaties](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel.htm#multifact-analysis) en [Over datamodellen met relaties tussen meerdere feiten](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_multiple_base_tables.htm) voor meer informatie.

## Waar zijn de joins gebleven?

U kunt nog steeds joins tussen tabellen opgeven in de fysieke laag van een databron. Dubbelklik op een logische tabel om naar het Join/Vereniging-canvas in de fysieke laag te gaan en joins of verenigingen toe te voegen.

Elke logische tabel op het hoogste niveau bevat ten minste één fysieke tabel. Open een logische tabel om de fysieke tabellen te bekijken, bewerken of er joins tussen te maken. Klik met de rechtermuisknop op een logische tabel en klik vervolgens op Openen. U kunt ook dubbelklikken op de tabel om deze te openen.

![Datamodel met twee joins.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_model_singletable_joins.gif)

Wanneer u een databron maakt, bestaat deze uit twee lagen. De bovenste laag is de logische laag van de databron. U combineert data tussen tabellen in de logische laag met behulp van relaties.

De volgende laag is de fysieke laag van de databron. U combineert data tussen tabellen in de fysieke laag met joins. Zie [Logische en fysieke tabellen in het datamodel](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel.htm) voor meer informatie.

![Een datamodeldiagram toont een logische laag met twee tabellen die via een relatie met elkaar zijn verbonden, en een fysieke laag die aangeeft hoe de logische tabellen zijn opgebouwd uit fysieke tabellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_model_layers_sm.png)