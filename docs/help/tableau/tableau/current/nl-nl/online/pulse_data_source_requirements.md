---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81cef013cc942174f45a029df503e42057230efa31c118c374e253a219b7a2e0
title: Uw Data instellen voor Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 831a63c80be2c276a019bdaabf4c18561e4d2598e3abcc97f90b8c168e1ef41f
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw Data instellen voor Tableau Pulse

U maakt een statistiekdefinitie in Tableau Pulse door verbinding te maken met een gepubliceerde databron op Tableau Cloud. Deze databron moet tijdreeksdata bevatten die compleet, goed gestructureerd en duidelijk gelabeld zijn. Volg de richtlijnen in dit artikel om uw databron te structureren. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor informatie over het maken van statistiekdefinities op basis van een databron.

## Algemene databronvereisten

Zorg ervoor dat de databron waarmee u werkt voldoet aan de volgende criteria.

- Het is een enkele gepubliceerde databron. U kunt geen verbinding maken met een databron die is ingesloten in een werkmap. Ook kunt u geen verbinding maken met meerdere databronnen en kunt u geen datacombinatie gebruiken, tenzij u de data combineert voordat u de databron publiceert. De databron kan een extract of een liveverbinding zijn. Er kan gebruik worden gemaakt van een virtuele verbinding of er kan rechtstreeks verbinding worden gemaakt met de data.
- U beschikt over de machtigingsopties Verbinding maken, Weergeven en Statistiekdefinities maken voor de databron.
- De databron bevat:
    - Een meetwaarde die moet worden geaggregeerd als een som, gemiddelde, mediaan, maximum of minimum, of een dimensie die moet worden geaggregeerd als een aantal of aantal (uniek).
    - Een tijddimensie voor de tijdreeks van de statistiek. Tableau Pulse bewaakt data over een langere tijdsperiode, dus waarden op één tijdstip leveren geen geldige statistiek op. De ondersteunde granulariteiten voor de tijdreeksen zijn dag, week, maand, kwartaal en jaar. Data die een lager granulariteitsniveau (uur of minuut) vereisen, zijn niet geschikt voor Tableau Pulse.
    - Minimaal één dimensie die kan worden gebruikt om de data en inzichten te filteren.

Tableau Pulse geeft de dimensienamen en -waarden weer die u toevoegt als filters voor statistieken en in inzichtteksten. Deze namen en waarden in uw databron moeten voor anderen gemakkelijk te begrijpen zijn. Volg deze aanbevelingen om de beste ervaring te creëren voor iedereen die de data bekijkt, zodat de namen en waarden aansluiten bij de spreektaal van Tableau Pulse.

- Pas het standaardgebruik van hoofdletters toe en vermijd woorden die alleen maar uit hoofdletters bestaan.
- Gebruik spaties in plaats van koppeltekens of onderstrepingstekens om woorden te scheiden.
- Gebruik geen speciale tekens.
- Gebruik geen Booleaanse velden die als volgt worden weergegeven: `true` of `false`.
- Gebruik geen velden die bestaan uit ID's of andere ingewikkelde tekenreeksen.

Voor aangepaste kalenders, doelen en drempelwaarden moeten aanvullende data aan uw databron worden toegevoegd. Zie [Vereisten voor aangepaste kalenders](#ds-requirement-calendar) en [Vereisten voor doelen en drempelwaarden voor databronnen](#ds-requirement-goals) voor informatie over het instellen van uw databron voor deze functies.

## Vereisten voor aangepaste kalenders

Stel een aangepaste kalender in Tableau Pulse in als uw organisatie niet de standaard Gregoriaanse kalender gebruikt. U kunt bijvoorbeeld een agenda definiëren die aansluit bij de [4-5-4 kalender van de National Retail Federation](https://nrf.com/resources/4-5-4-calendar).

Er moet een aangepaste kalender zijn gedefinieerd in uw databron en alle kalendervelden moeten in dezelfde tabel staan. De aangepaste kalender hoeft niet in dezelfde tabel te staan als uw statistiekdata. Als de aangepaste agenda zich in een aparte tabel bevindt, maakt u een relatie tussen die tabel en de tabel met statistiekdata.

Voeg geen beveiliging op rijniveau of databronfilters toe waarmee datums uit de kalendertabel worden verwijderd. Als u een filter toevoegt aan de transactietabel in uw databron, zorg er dan voor dat het filterbereik alleen is ingesteld op die tabel en niet op die tabel en de gerelateerde tabellen. Zie [Een databronfilter maken](https://help.tableau.com/current/pro/desktop/nl-nl/filtering_datasource.htm#create-filter) voor informatie over het instellen van het bereik voor databronfilters.

Elke rij in de aangepaste kalender vertegenwoordigt een datum en bevat deze velden.

- Referentiedatum

- De standaard Gregoriaanse datum die u aan de aangepaste kalender toewijst
- Datatype: datum
- Voorbeeld: 1 januari 2025

- Dag van het jaar

- Datatype: getal (continue dimensie)
- Voorbeeld: 333

- Week van het jaar

- Datatype: getal (continue dimensie)
- Voorbeeld: 48

- Maand van het jaar

- Datatype: getal (continue dimensie)
- Voorbeeld: 11

- Naam van de maand

- Datatype: tekenreeks
- Voorbeeld: december

- Kwartaal

- Datatype: getal (continue dimensie)
- Voorbeeld: 4

- Jaar

- Datatype: getal (continue dimensie)
- Voorbeeld: 2024

De notatie voor datums in Tableau varieert afhankelijk van de landinstellingen die de gebruiker heeft ingesteld. Bovendien worden niet alle velden in alle landinstellingen gebruikt. Bijvoorbeeld, bij landinstellingen die zijn ingesteld op Japans of Chinees, wordt 'maand van het jaar' weergegeven in plaats van 'naam van de maand'.

Nadat u de aangepaste agenda aan uw databron hebt toegevoegd, configureert u de agenda als onderdeel van de statistische definitie. Zie [Een aangepaste kalender instellen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#custom-calendar) voor meer informatie.

### Validatie van aangepaste kalenders

Controleer of de aangepaste kalender compleet en consistent is, en of er geen datums of getallen ontbreken. Volg deze richtlijnen om ervoor te zorgen dat uw aangepaste kalender geldig is.

- Voor elke referentiedatum zijn alle velden aanwezig.
- De velden hebben het juiste datatype.
- De eerste vermelding in de tabel is de eerste referentiedatum.
- De referentiedata staan in chronologische volgorde.
- De referentiedatum bevat alle dagen van het jaar, zelfs als er voor die dag geen bedrijfsdata beschikbaar zijn.
- De dag van het jaar, de week van het jaar, de maand van het jaar en het kwartaal van het jaar beginnen met 1 en worden met 1 opgehoogd, zonder dat er cijfers worden overgeslagen.
- Er zijn 7 dagen in een week. Als een jaar eindigt met een gedeeltelijke week, moet het volgende jaar beginnen met een gedeeltelijke week, zodat de 2 weken samen 7 dagen bedragen. Bijvoorbeeld: Als week 53 van een jaar maar 2 dagen heeft, dan moet week 1 van het volgende jaar 5 dagen bevatten om een week van 7 dagen te vormen. Week 2 zou dan de dagen 6-12 bevatten.
- De naam van de maand is identiek voor elk maandnummer, ongeacht het jaar van de kalender.
- Een jaar heeft 4 kwartalen.
- Elk kwartaal begint en eindigt met een volledige maand. Maanden kunnen niet over kwartalen worden verdeeld.
- De data omvatten de 2 voorgaande kalenderjaren. Voor statistieken die een vergelijking uitvoeren met het voorgaande jaar worden die datums gebruikt om de juiste vergelijking te bepalen.
- De data zijn compleet tot en met het einde van een aangepast jaar. Als toekomstige data in een nieuw aangepast jaar vallen, moet u de volledige set datums voor dat jaar opnemen, maar niet meer dan 4 jaar na het einde van het huidige aangepaste jaar.

Tableau Pulse valideert de velden in de aangepaste kalender. Als er een probleem is met uw aangepaste kalender, ziet u een foutmelding waarmee u het probleem kunt oplossen.

| Probleem | Voorbeeld van foutbericht |
| --- | --- |
| Referentiedatum overgeslagen | Er is een referentiedatum overgeslagen voor de datum vóór 1 februari 2026. De aangepaste kalender moet alle dagen van het jaar bevatten. |
| Dubbele referentiedatum | Er is een dubbele vermelding voor 1 februari 2026. Elke referentiedatum mag slechts één keer voorkomen. |
| Dag van het jaar overgeslagen | Op 1 februari 2026 wordt een dag van het jaar overgeslagen. Het dagnummer moet met 1 toenemen, zonder dat er nummers worden overgeslagen. |
| Week van het jaar overgeslagen | Op 1 februari 2026 wordt een week overgeslagen. Het weeknummer moet met 1 toenemen, zonder dat er nummers worden overgeslagen. |
| Onvolledige week van het jaar | Vóór 1 februari 2026 is er een onvolledige week van het jaar. Een week moet 7 dagen hebben. |
| Er zijn niet genoeg dagen in het jaar om de week van het jaar mogelijk te maken. | De week van het jaar waarin 1 februari 2026 valt, is niet geldig. Een week moet 7 dagen hebben. |
| Maand van het jaar overgeslagen | Op 1 februari 2026 wordt de maand overgeslagen. Het maandnummer moet met 1 toenemen, zonder dat er nummers worden overgeslagen. |
| Inconsistente naam van maand | De naam van de maand op 1 februari 2026 is inconsistent. De naam van de maand moet voor elke corresponderende maand van het jaar hetzelfde zijn. |
| Ontbrekende naam van maand | Er is geen naam van de maand op 1 februari 2026. Voor elke referentiedatum zijn alle velden vereist. |
| Dubbele naam van maand | De naam van de maand op 1 februari 2026 is al in gebruik voor een ander maandnummer. De naam van de maand moet overeenkomen met één enkel maandnummer. |
| Kwartaal overgeslagen | Er is een overgeslagen kwartaal op 1 februari 2026. Het kwartaalnummer moet met 1 toenemen, zonder dat er nummers worden overgeslagen. |
| Niet genoeg kwartalen | Het jaar dat eindigt op 31 januari 2026 telt minder dan vier kwartalen. Een jaar moet vier kwartalen hebben. |
| Extra kwartaal | Er zijn meer dan vier kwartalen in een jaar dat begint op 31 januari 2026. Een jaar moet vier kwartalen hebben. |
| Er zijn niet genoeg maanden in het jaar om het kwartaal mogelijk te maken. | Het kwartaal dat begint op 1 februari 2026 is niet geldig. Het kwartaal mag niet groter zijn dan de maand van het jaar. |
| Jaar overgeslagen | Op 1 februari 2026 wordt een jaar overgeslagen. Het jaartal moet met 1 toenemen, zonder dat er nummers worden overgeslagen. |
| Het veld begint niet bij 1. | De eerste dag van het jaar, de eerste week van het jaar, de eerste maand van het jaar of het eerste kwartaal heeft een andere waarde dan 1 voor het jaar dat begint op 1 februari 2026. Deze velden moeten aan het begin van een jaar met een 1 beginnen. |
| De waarde is kleiner dan 1 | Op 1 februari 2026 is de dag, week, maand van het jaar, of het kwartaal 0 of een negatieve waarde. Dit veld moet beginnen met 1. |
| De kalender eindigt vóór de huidige datum. | De aangepaste kalender eindigt op 30 november 2025 en omvat niet de huidige periode. Neem verwijzingsdatums op tot en met het einde van het huidige aangepaste kalenderjaar. |

### Voorbeeld van een aangepaste kalender

[Download een voorbeeld van een aangepaste kalender](http://help.tableau.com/samples/nl-nl/pulse/pulse_custom_calendar.csv) om te begrijpen hoe u uw aangepaste kalender kunt structureren. De onderstaande tabel toont tien rijen uit het voorbeeld van een aangepaste agenda.

| Referentiedatum | Dag van het jaar | Week van het jaar | Maand van het jaar | Naam van de maand | Kwartaal | Jaar |
| --- | --- | --- | --- | --- | --- | --- |
| 1 januari 2025 | 333 | 48 | 11 | December | 4 | 2024 |
| 2 januari 2025 | 334 | 48 | 11 | December | 4 | 2024 |
| 3 januari 2025 | 335 | 48 | 11 | December | 4 | 2024 |
| 4 januari 2025 | 336 | 48 | 11 | December | 4 | 2024 |
| 5 januari 2025 | 337 | 49 | 12 | Januari | 4 | 2024 |
| 6 januari 2025 | 338 | 49 | 12 | Januari | 4 | 2024 |
| 7 januari 2025 | 339 | 49 | 12 | Januari | 4 | 2024 |
| 8 januari 2025 | 340 | 49 | 12 | Januari | 4 | 2024 |
| 9 januari 2025 | 341 | 49 | 12 | Januari | 4 | 2024 |
| 10 januari 2025 | 342 | 49 | 12 | Januari | 4 | 2024 |

## Vereisten voor doelen en drempelwaarden voor databronnen

Er zijn twee manieren om doelen en drempelwaarden in te stellen: handmatig of als onderdeel van de databron. Een handmatig doel of handmatige drempelwaarde is gewoon een statisch getal dat voor een individuele statistiek wordt ingevoerd. Er zijn dus geen vereisten ten aanzien van de databron. Een doel of drempelwaarde voor een databron wordt op definitieniveau ingesteld. Deze doelen of drempelwaarden gebruiken een veld uit uw databron om een dynamische waarde weer te geven over de statistieken op basis van die definitie. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) en [Handmatig doelen en drempels instellen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm) voor meer informatie.

Als u een doel of drempelwaarde voor een databron wilt opnemen als onderdeel van een statistiekdefinitie, zijn er aanvullende overwegingen voor de databron.

- Neem het veld dat de doel- of drempelwaarden specificeert op als onderdeel van de databron waarmee de definitie verbinding maakt. Statistiekdefinities zijn slechts met één databron verbonden. U kunt dus geen verbinding maken met een afzonderlijke databron voor deze data.
- Als de doel- of drempelwaardedata zich in een andere tabel bevinden dan de kerndefinitiedata, maakt u een relatie tussen de twee tabellen. Als u een join maakt tussen de tabellen in plaats van ze aan elkaar te relateren, kan de databron dubbele doel- of drempelwaarden bevatten. Zie [Relaties gebruiken voor data-analyse met meerdere tabellen](https://help.tableau.com/current/online/nl-nl/datasource_multitable_normalized.htm) voor informatie over het maken van relaties tussen data.
- Als u wilt dat een doel met een fijnere detaillering of drempelwaarde wordt weergegeven wanneer gebruikers dimensionale filters op statistieken toepassen, neemt u dat detailniveau op in uw data. Anders geeft Tableau Pulse de totale doel- of drempelwaarde voor een dimensie weer, zelfs als de data zijn gefilterd op een subset van waarden.

Deze twee tabellen tonen voorbeelddatabronnen met doelen met een verschillende granulariteit. Als er geen doel- of drempelwaardedata beschikbaar zijn voor elke rij, bijvoorbeeld wanneer er alleen een maandelijks doel is, hoeft u die waarde slechts één keer op te nemen. Dupliceer de waarde niet in elke rij.

Dagelijkse doelen voor elke waarde in een dimensie
| Datum | Accountmanager | Verkoop | Verkoopdoel (dagelijks) |
| --- | --- | --- | --- |
| 1 juni 2025 | Fred Suzuki | 658 | 600 |
| 1 juni 2025 | Jane Johnson | 505 | 700 |
| 1 juni 2025 | Laura Rodriquez | 623 | 650 |
| 2 juni 2025 | Fred Suzuki | 678 | 600 |
| 2 juni 2025 | Jane Johnson | 527 | 700 |
| 2 juni 2025 | Laura Rodriquez | 656 | 650 |
| 3 juni 2025 | Fred Suzuki | 607 | 600 |
| 3 juni 2025 | Jane Johnson | 753 | 700 |
| 3 juni 2025 | Laura Rodriquez | 558 | 650 |

 Maandelijkse doelen voor elke waarde in een dimensie
| Datum | Accountmanager | Verkoop | Verkoopdoel (maandelijks) |
| --- | --- | --- | --- |
| 1 juni 2025 | Fred Suzuki | 658 | 15000 |
| 1 juni 2025 | Jane Johnson | 505 | 17000 |
| 1 juni 2025 | Laura Rodriquez | 623 | 16000 |
| 2 juni 2025 | Fred Suzuki | 678 |  |
| 2 juni 2025 | Jane Johnson | 527 |  |
| 2 juni 2025 | Laura Rodriquez | 656 |  |
| 3 juni 2025 | Fred Suzuki | 607 |  |
| 3 juni 2025 | Jane Johnson | 753 |  |
| 3 juni 2025 | Laura Rodriquez | 558 |  |