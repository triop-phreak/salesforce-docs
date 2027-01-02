---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b815713360e846d97ed5c7c200d9d044f759803f4eb6901d31d9512e72e69ef
title: Animaties opmaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_animations.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_animations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9de4a56fadf1c37faa9dab17c2f09f042dbcf36af1699a3c8c13f7945314e5ca
description: Format animations to highlight changing patterns and transitions in visualizations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Animaties opmaken

Maak gebruik van geanimeerde visualisaties om veranderende patronen in uw data beter te benadrukken, pieken en uitschieters te ontdekken en te zien hoe datapunten clusteren en zich van elkaar onderscheiden.

Animaties zorgen voor visuele overgangen tussen filter-, sorteer- en zoominstellingen, verschillende pagina's en wijzigingen in filter-, parameter- en setacties. Wanneer visualisaties geanimeerd worden op basis van de veranderingen, kunnen gebruikers duidelijker zien hoe de data verschillen. Zo kunnen ze beter geïnformeerde beslissingen nemen.

## Inzicht krijgen in gelijktijdige en achtereenvolgende animaties

Wanneer u animaties creëert, kunt u kiezen uit twee verschillende stijlen: gelijktijdig of achtereenvolgens. Hier zijn voorbeelden van elk type.

### Gelijktijdige animaties

De standaard gelijktijdige animaties zijn sneller en werken goed bij het weergeven van waardewijzigingen in eenvoudigere grafieken en dashboards.

![Een Tableau-animatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/animations.gif)  
Klik op de afbeelding hierboven om de animatie opnieuw af te spelen.

### Achtereenvolgende animaties

Achtereenvolgende animaties kosten meer tijd, maar maken complexe veranderingen duidelijker doordat ze stap voor stap worden gepresenteerd.

![Een achtereenvolgende animatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/animations_sequential.gif)  
Klik op de afbeelding hierboven om de animatie opnieuw af te spelen.

## Visualisaties animeren in een werkmap

Wanneer u een nieuwe werkmap maakt, schakelt Tableau standaard animaties voor uw visualisatie in. U kunt animaties op gebruikers- en werkmapniveau in- of uitschakelen.  

1. Kies Opmaak > Animaties.
2. Als u elk blad wilt animeren, klikt u onder Werkmapstandaard op Aan. Ga dan als volgt te werk:
    - Voor Duur kiest u een voorinstelling of geef een aangepaste duur op van maximaal 10 seconden.
    - Voor Stijl kiest u Gelijktijdig om alle animaties tegelijk af te spelen of Achtereenvolgens om markeringen te laten verdwijnen, ze te verplaatsen en sorteren, en ze vervolgens weer te laten verschijnen.
3. Om de standaardinstellingen van een werkmap voor een bepaald blad te overschrijven, wijzigt u de instellingen onder Geselecteerd blad.
    
    **Opmerking:** In het gedeelte Geselecteerd blad geeft '(Standaard)' een instelling aan die automatisch de bijbehorende instelling voor de Werkmapstandaard weerspiegelt.
    
    ![Het deelvenster Animaties met opties om animaties op werkmap- of werkbladniveau te configureren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/animations_pane.png)

Om een animatie opnieuw af te spelen, klikt u op de knop Opnieuw afspelen in de werkbalk. Met de knop Opnieuw afspelen kunt u ook de snelheid kiezen waarmee de animatie opnieuw wordt afgespeeld: werkelijke snelheid, 2x de snelheid of 1/2 snelheid.

![Vervolgkeuzemenu voor de knop Opnieuw afspelen voor het kiezen van de afspeelsnelheid](/tableau/current/nl-nl/public/desktop/nl-nl/Img/replay_speed.png)

## Animatie-instellingen voor een werkmap opnieuw instellen

U kunt animaties opnieuw instellen om een gehele werkmap terug te zetten naar de standaard animatie-instellingen. Houd er rekening mee dat animaties hiermee standaard zijn uitgeschakeld.

1. Kies Opmaak > Animaties.
2. In het midden van het deelvenster Animaties, klikt u op Alle bladen resetten.

## Alle animaties volledig uitschakelen

Wanneer u een nieuwe werkmap maakt, zijn animaties standaard ingeschakeld. Als u animaties storend vindt tijdens het bekijken van visualisaties, kunt u ze volledig uitschakelen, zodat ze nooit worden afgespeeld. (Dit is geen instelling die voor het hele systeem geldt; elke gebruiker moet deze afzonderlijk toepassen.)

- Kies in Tableau Desktop Help > Instellingen en prestaties en deselecteer Animaties inschakelen.
- Klik in Tableau Cloud of Tableau Server op uw profielafbeelding of initialen in de rechterbovenhoek van de browser en kies Mijn accountinstellingen. Scrol dan naar beneden op de pagina, deselecteer Animaties inschakelen en klik op Wijzigingen opslaan.

**Opmerking:** Wanneer animaties zijn uitgeschakeld, kunt u nog steeds Opmaak > Animaties kiezen in de auteursmodus en de instellingen aanpassen, maar dit heeft geen effect.

## Decimalen opmaken voor assenanimaties

Als het aantal decimalen voor een meetwaarde is ingesteld op de standaardwaarde, kan het aantal decimalen dat tijdens de animatie wordt weergegeven, variëren. Om dit te voorkomen, kunt u het aantal decimalen dat voor een meetwaarde wordt weergegeven, opmaken. Zie [Getallen en nullwaarden opmaken](https://help.tableau.com/current/pro/desktop/nl-nl/formatting_specific_numbers.htm) voor meer informatie.

## Waarom animaties niet worden afgespeeld

### Serverrendering

Animaties worden niet afgespeeld als een visualisatie door de server wordt gerenderd. Om ervoor te zorgen dat visualisaties op de computer of mobiel apparaat van een client worden weergegeven, gebruikt u de volgende technieken:

- Als u de auteur van een visualisatie bent, [vermindert u de complexiteit van de visualisatie](https://help.tableau.com/current/pro/desktop/nl-nl/perf_visualization.htm).
- Als u een Tableau-serverbeheerder bent, [verhoogt u de complexiteitsdrempel voor renderen op client](https://help.tableau.com/current/server/nl-nl/browser_rendering.htm).

**Opmerking:** Op computers met een lagere processorkracht kunnen animaties schokkerig lijken, maar gebruikers kunnen de visualisaties gewoon blijven gebruiken zonder dat er vertragingen optreden in de responstijd.

### Niet-ondersteunde browsers en functies

Animaties worden ondersteund door alle webbrowsers, behalve Internet Explorer.

De volgende Tableau-functies kunnen niet worden geanimeerd:

- Kaarten, veelhoeken en dichtheidsmarkeringen in webbrowsers
- Taart- en tekstmarkeringen
- Kopteksten
- Prognoses, trends en referentielijnen
- Paginageschiedenispaden (als een visualisatie dergelijke paden bevat, schakelt u animaties uit om onverwacht gedrag te voorkomen.)