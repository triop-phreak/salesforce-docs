---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d0c96050aa641864e42ad1255aafa58d9bc64e8e82d4c646b0af81504525884
title: Z-scores berekenen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculating_z_scores.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculating_z_scores.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b844953f8f2f1935ff4cec24e6adefa868b6e714e20f648f4a1d8eb1ce92d346
description: Calculate z-scores in Tableau using calculated fields for mean and standard deviation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Z-scores berekenen

In de statistiek is de z-score (of standaardscore) van een waarneming het aantal standaardafwijkingen dat deze boven of onder het populatiegemiddelde ligt.

Als u een z-score wilt berekenen, moet u het populatiegemiddelde en de standaardafwijking van de populatie kennen. In gevallen waarin het onmogelijk is om elke waarneming van een populatie te meten, kunt u de standaardafwijking schatten met behulp van een willekeurige steekproef.

Maak een visualisatie voor z-scores om vragen als de volgende te beantwoorden:

- Welk percentage van de waarden ligt onder een specifieke waarde?
- Welke waarden kunnen als uitzonderlijk worden beschouwd? Welke scores behoren tot de top vijf procent, bijvoorbeeld in een IQ-test?
- Wat is de relatieve score van de ene verdeling ten opzichte van de andere? Michael is bijvoorbeeld langer dan de gemiddelde man en Emily is langer dan de gemiddelde vrouw, maar wie is er relatief langer met betrekking tot hun geslacht?

Als algemene regel worden z-scores lager dan -1,96 of hoger dan 1,96 als ongebruikelijk en interessant beschouwd. Dat wil zeggen dat het statistisch gezien significante uitschieters zijn.

In dit artikel ziet u hoe u een z-score berekent in Tableau.

1. Maak verbinding met de databron Sample - Superstore die wordt geleverd bij Tableau Desktop.
2. Maak een berekend veld om de gemiddelde verkopen te berekenen.
    
    Kies Analyse > Berekend veld maken om de berekeningseditor te openen. Geef de berekening de naam Gemiddelde verkopen en typ of plak het volgende in het formulegebied:
    
    `WINDOW_AVG(SUM([Sales]))`
3. Maak nog een berekend veld om de standaardafwijking te berekenen. Geef de berekening de naam STDEVP-verkopen en typ of plak het volgende in het formulegebied:
    
    `WINDOW_STDEVP(SUM([Sales]))`
4. Maak nog een berekend veld. Hiermee wordt de z-score berekend. Geef de berekening de naam Z-score en typ of plak het volgende in het formulegebied:
    
    `(SUM([Sales]) - [Average Sales]) / [STDEVP Sales]`
5. Sleep Z-score vanuit het deelvenster Data naar Kolommen en Staat naar Rijen.
    
    Merk op dat er in het veld Z-score in Kolommen rechts een tabelberekeningspictogram (een kleine driehoek) staat:
    
    ![Een groene pil met het label Z-score](/tableau/current/nl-nl/public/desktop/nl-nl/Img/z-score1.png)
    
    De functie STDEVP Sales is gebaseerd op de functie WINDOW\_STDEVP, die een tabelberekeningsfunctie is. De functie Z-score is op zijn beurt een tabelberekeningsfunctie, omdat de definitie hiervan STDEVP Sales bevat. Wanneer u een berekend veld met een tabelberekeningsfunctie gebruikt in een weergave, is dat hetzelfde als het handmatig toevoegen van een tabelberekening aan een veld. U kunt het veld bewerken als een tabelberekening. Dat gaat u trouwens nu doen.
6. Klik op het veld Z-score in Kolommen en kies Berekenen met > Staat.
    
    Op die manier worden de z-scores per staat berekend.
7. Klik op de werkbalk op het pictogram Aflopend sorteren:
    
    ![Het pictogram Aflopend sorteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_descend.png)
8. Houd de Ctrl-toets ingedrukt en sleep het veld Z-score vanuit Kolommen naar Kleur.
    
    Met Ctrl + slepen kopieert u een veld in de huidige configuratie naar een aanvullende locatie.
9. Houd de Ctrl-toets ingedrukt en sleep Z-score nogmaals uit Kolommen. Zet het deze keer op Label.

U beschikt nu over een verdeling van z-scores, uitgesplitst per staat. Californië en New York hebben beide een z-score die hoger is dan 1,96. U zou hieruit kunnen concluderen dat Californië en New York een aanzienlijk hogere gemiddelde verkopen hebben dan andere staten.

![Een horizontaal staafdiagram van Z-scores per staat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/z-score2.png)