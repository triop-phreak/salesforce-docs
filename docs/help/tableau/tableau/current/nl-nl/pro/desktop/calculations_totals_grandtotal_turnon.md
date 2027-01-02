---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45e67c197706d7ce1f894ee09725ce42cd0a00b6a03bf092644311e755669cd6
title: Totalen weergeven in een visualisatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/calculations_totals_grandtotal_turnon.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/calculations_totals_grandtotal_turnon.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 952d13e7812f9f19c7c2b6e4e52991dbf79ec5526487781a9de8ea28f6971a5a
description: Show grand totals and subtotals in a visualization and customize how they are calculated.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Totalen weergeven in een visualisatie

In dit artikel wordt gedemonstreerd hoe u eindtotalen en subtotalen in een visualisatie kunt weergeven, en hoe u kunt aanpassen hoe deze totalen worden berekend en waar ze in de visualisatie verschijnen.

## Eindtotalen weergeven

Eindtotalen weergeven in een visualisatie:

1. Klik op het deelvenster **Analyse**.
2. In het deelvenster **Analyse**, onder Samenvatten, sleept u Totalen naar de optie Eindtotalen van rijen of Eindtotalen van kolommen van het dialoogvenster Totalen toevoegen.

![Sleep kolom- en rijtotalen naar een tekstdiagram in Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/totals1.gif)

Eindtotalen van rijen verschijnen automatisch aan de rechterkant van de visualisatie. Eindtotalen van kolommen verschijnen automatisch aan de onderkant aan de visualisatie. Zie [Totalen verplaatsen](#Move) voor informatie over hoe u de plaats waar totalen verschijnen kunt wijzigen.

### Eindtotalen inschakelen:

- De weergave moet ten minste één koptekst hebben. Kopteksten worden weergegeven wanneer u een dimensie in de container Kolommen of de container Rijen plaatst. Als kolomkopteksten worden weergegeven, kunt u de eindtotalen voor kolommen berekenen. Als rijkopteksten worden weergegeven, kunt u de eindtotalen voor rijen berekenen.
- Meetwaarden moeten worden geaggregeerd. De aggregatie bepaalt de waarden die voor de totalen worden weergegeven. Zie [Eindtotalen en aggregaties](#Agg) voor meer informatie.
- Eindtotalen kunnen niet worden toegepast op continue dimensies.

U kunt ook totalen weergeven voor grafische weergaven van data. In de onderstaande afbeelding worden alleen kolomtotalen berekend omdat de tabel alleen kolomkopteksten bevat.

![Een staafdiagram dat de winst per regio weergeeft, gesegmenteerd per categorie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_total3.png)

**Opmerking:** Standaard worden totalen berekend op de server als u verbonden bent met een Microsoft Analysis Services-databron, en lokaal als u verbonden bent met een Essbase-databron, met behulp van de aggregatie die is opgegeven in de kubus. Raadpleeg [Totale aggregatie configureren](#Configure) voor meer informatie.

### Opties voor het berekenen van eindtotalen

Wanneer u eindtotalen voor het eerst inschakelt, worden de totalen berekend met behulp van gedesaggregeerde data in de onderliggende databron. Kijk eens naar de volgende weergave:

![Een tabel met de verkoopcijfers voor verschillende productcategorieën en subcategorieën en de verzendmethoden ervan, uitgesplitst per regio. De totale omzet van $ 339 is gemarkeerd voor meubels die met de verzendmethode Eerste klas naar alle regio's zijn verzonden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_total6.png)

Het gemiddelde dat u rechts van de eerste rij onder Eindtotaal ziet, is 339 $. Maar als u het gemiddelde berekent voor de vier waarden die u in de rij ziet (329 $, 306 $, 390 $, 348 $), is het resultaat 343,25 $, niet 339 $. Het verschil is te wijten aan het feit dat Tableau het gemiddelde neemt van de data in de onderliggende databron. In dit geval zijn er meer dan vier getallen waarvan het gemiddelde wordt genomen, misschien heel veel meer. Het resultaat wordt verkregen door het gemiddelde te nemen van alle waarden met de eigenschappen Verzendmethode = Eerste klas, Categorie = Meubels, ongeacht de regio.

Als u totalen wilt zien die overeenkomen met de getallen die u in de weergave ziet, zijn er twee middelingsbewerkingen in Tableau nodig. Eerst moeten waarden voor de afzonderlijke markeringen (of cellen) in de weergave worden afgeleid, bijvoorbeeld door het gemiddelde te nemen van alle waarden met de eigenschappen Verzendmethode = Eerste klas, Categorie = Meubels en Regio = Centraal. Vervolgens moeten de resultaten voor elke regio worden afgeleid, door het gemiddelde van de resultaten voor de afzonderlijke markeringen te nemen. Gelukkig hoeft u geen twee handelingen uit te voeren. Om een resultaat van dit type weer te geven, kiest u in het menu Analyse voor Totalen \> Totaal van alle in gebruik > Gemiddelde. Nu wordt het gemiddelde berekend op basis van de waarden die u ziet, en niet op de gedesaggregeerde data in de databron:

![Een tabel met de verkoopcijfers voor verschillende productcategorieën en subcategorieën en de verzendmethoden ervan, uitgesplitst per regio. De totale omzet van $ 343 is gemarkeerd voor meubels die met de verzendmethode Eerste klas naar alle regio's zijn verzonden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_total4.png)

Dit soort totaal wordt soms een tweetrapstotaal genoemd, omdat het gemiddelde dat u in de eindtotalenkolom ziet twee keer wordt geaggregeerd: één keer om de kolom- of rijwaarde te bepalen, en dan nog een keer over de kolommen of rijen heen om het eindtotaal te bepalen.

### Eindtotalen en aggregaties

Wanneer u eindtotalen inschakelt, worden de initiële waarden berekend op basis van de huidige aggregatie voor de velden in de weergave. In dit geval zijn de totalen gebaseerd op de onderliggende data in plaats van op de data in de weergave.

Als u bijvoorbeeld het totaal van de SUM(Winst) voor meerdere producten wilt bepalen, zal het eindtotaal de som zijn van de winstsommen. Voor aggregaties zoals SUM kunt u eenvoudig het eindtotaal verifiëren, omdat een optelling van een groep sommen nog steeds een optelling is. Houd er echter rekening mee dat uw resultaten onverwacht kunnen zijn als u andere aggregaties gebruikt, vooral aangepaste aggregaties. Zie [Totale aggregatie configureren](#Configure) voor meer details. U kunt elke berekening, zoals een aggregatie of een eindtotaal, verifiëren door de onderliggende, gedesaggregeerde data weer te geven.

De volgende tabel geeft een overzicht van de standaardaggregaties en de eindtotalen die standaard worden berekend wanneer Totalen > Totaal van alle in gebruik in het menu Analyse is ingesteld op de standaardwaarde Automatisch.

**Opmerking**: Alleen Automatische totalen zijn beschikbaar voor tabelberekeningen en velden van een secundaire databron. Totale aggregatie kan niet worden toegepast op tabelberekeningen of velden van een secundaire databron.  
  
Raadpleeg [Eindtotalen met gemengde data weergeven](http://kb.tableau.com/articles/HowTo/showing-grand-totals-with-blended-data?lang=nl-nl) en [Eindtotalen en subtotalen geven niet de verwachte getallen weer bij tabelberekeningen](https://help.salesforce.com/s/articleView?id=001473705&type=1) in de Tableau Knowledgebase voor meer informatie.

  

| Aggregatie | Beschrijving van berekening |
| --- | --- |
| Som | Toont de som van de waarden die in de rij of kolom worden weergegeven. |
| Gemiddeld | Toont het gemiddelde van de waarden die in de rij of kolom worden weergegeven. |
| Mediaan | Toont de mediaan voor de waarden die in de rij of kolom worden weergegeven. |
| Aantal;  
Aantal uniek | Toont hoeveel waarden of verschillende waarden worden weergegeven in de rijen en kolommen in de weergave. |
| Minimum | Toont de minimale waarde die in de rij of kolom wordt weergegeven. |
| Maximum | Toont de maximale waarde die in de rij of kolom wordt weergegeven. |
| Percentiel | Toont het gemiddelde percentiel voor alle waarden die in de rij of kolom worden weergegeven. |
| Standaardafwijking | Het eindtotaal met standaardafwijking is de standaardafwijking van de waarden die in de rij of kolom worden weergegeven. |
| Variantie | Het eindtotaal met variantie, is niet de variantie van de rijen en kolommen waarin ze zich bevinden, maar van de onderliggende data van de rij of kolom. |

## Subtotalen weergeven

Subtotalen weergeven in een visualisatie:

1. Klik op het deelvenster **Analyse**.
2. In het deelvenster **Analyse**, onder Samenvatten, sleept u Totalen naar Subtotalen in het dialoogvenster Totalen toevoegen.
    
    ![Versleep subtotalen naar een tekstdiagram in Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/totals2.gif)

## Totalen verplaatsen

Standaard verschijnen de eindtotalen en subtotalen van rijen aan de rechterkant van de weergave, en de eindtotalen en subtotalen van kolommen aan de onderkant van de weergave.

In Tableau Desktop kunt u er ook voor kiezen om de totalen aan de linker- of bovenkant van de weergave weer te geven.

#### Rijtotalen naar de linkerkant van de weergave verplaatsen:

- Selecteer Analyse \> Totalenen selecteer vervolgens Rijtotalen naar links.

#### Kolomtotalen naar de bovenkant van de weergave verplaatsen:

- Selecteer Analyse \> Totalenen selecteer vervolgens Kolomtotalen naar boven.

## Totale aggregatie configureren

Wanneer totalen in de visualisatie zijn ingeschakeld (eindtotalen, subtotalen of beide), kunt u opgeven hoe totalen moeten worden berekend. U kunt er bijvoorbeeld voor kiezen om totalen te berekenen met behulp van een som, gemiddelde, minimum of maximum.

#### Alle totalen configureren:

- Selecteer Analyse \> Totalen \> Totaal van alle in gebruik en selecteer vervolgens een aggregatie in de lijst.

#### Totalen voor een specifiek veld configureren:

- Klik met de rechtermuisknop (Control-klik op een Mac) op een veld in de weergave, selecteer Totaal met gebruik van en selecteer vervolgens een aggregatie in de lijst.

Wanneer u Automatisch kiest, zijn de totalen gebaseerd op de onderliggende data die zijn gedesaggregeerd, en niet op de data in de weergave. Zie [Opties voor het berekenen van eindtotalen](#Options). Zie [Eindtotalen en aggregaties](#Agg) voor meer informatie over hoe Tableau totalen berekent met behulp van de huidige aggregatie.

Wanneer u een van de andere waarden kiest (Som, Gemiddelde, Minimum, of Maximum), worden alle totalen berekend met behulp van de geselecteerde aggregatie. De berekeningen worden uitgevoerd op de geaggregeerde data die u in de weergave ziet.

Een extra waarde, **Server**, is mogelijk beschikbaar. Serverberekeningen zijn niet altijd beschikbaar en soms zijn de totalen leeg voor specifieke leden in de weergave. Houd bij het gebruik van serverberekeningen rekening met het volgende:

- Serverberekeningen zijn alleen beschikbaar voor ASO-kubussen.
- Serverberekeningen zijn niet beschikbaar voor dynamische hiërarchieën. Dit betekent dat als de leden in de weergave deel uitmaken van een dimensie of hiërarchie die als dynamisch is gemarkeerd, ze niet kunnen worden opgenomen in de set waarden die u gebruikt om de totalen te berekenen en leeg zullen zijn in de weergave.
- Als u totalen berekent voor een berekend veld waarvan de formule aannames doet over andere berekende leden op verschillende niveaus in de hiërarchie, zullen de totalen leeg zijn in de weergave.

## Zie ook

[Geavanceerde analyse toepassen op een weergave (deelvenster Analyse)](https://help.tableau.com/current/pro/desktop/nl-nl/environ_workspace_analytics_pane.htm)