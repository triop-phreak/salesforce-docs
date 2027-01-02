---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ee242abd7c689961740716adcf9e4ffdcf5fae9130d2c6a179b6e1293f42203
title: Belangrijke voortgangsindicatoren visualiseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/kpi.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/kpi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9607423c62a0903e990c8cee65c90c517aba2115429b3a6e8ed08c4510d9c262
description: Create a view that visualizes Key Progress Indicators using threshold calculations and shapes.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Belangrijke voortgangsindicatoren visualiseren

In dit artikel leest u hoe u een weergave maakt waarin belangrijke voortgangsindicatoren (KPI's) worden weergegeven. Een Key Performance Indicator is een meetbare waarde die aangeeft hoe effectief een bedrijf zijn belangrijkste bedrijfsdoelstellingen behaalt. Op hoog niveau moet u voor de procedure het volgende doen:

1. Maak een weergave met daarin het veld of de velden (metingen) die u wilt beoordelen.
2. Maak een berekend veld dat de drempelwaarde vastlegt die succes van falen onderscheidt.
3. Werk de weergave bij om KPI-specifieke vormmarkeringen te gebruiken om aan te geven welke waarden boven de drempelwaarde liggen en welke eronder liggen.

**Opmerking**: eventuele KPI-berekeningen die in de kubus zijn gedefinieerd, zijn niet beschikbaar in Tableau wanneer u verbonden bent met Microsoft Analysis Services. Maar zoals de onderstaande procedure aantoont, kunt u uw eigen KPI-berekeningen rechtstreeks in Tableau schrijven en vervolgens Tableau-parameters gebruiken om zeer flexibele what-if KPI-analyses te maken. Voor meer informatie over speciale overwegingen voor kubusdatabronnen, zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm).

Het scenario maakt gebruik van de datasource Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd om te laten zien hoe u een KPI-weergave bouwt die een groen vinkje weergeeft voor alle verkoopcijfers boven de $ 25.000 en een rode X voor alle verkoopcijfers onder de $ 25.000.

## Een weergave maken die het veld bevat dat u wilt beoordelen

In dit geval is dat veld Verkoop.

1. Maak verbinding met de databron Voorbeeld - Superstore.
2. Sleep vanuit het deelvenster Data Subcategorie naar Rijen en Regio naar Kolommen.
3. Sleep Verkoop vanuit het deelvenster Data naar Tekst op de kaart Markeringen.

## Een berekend veld maken dat de drempel vaststelt die succes van falen onderscheidt

1. In het menu Analyse selecteert Berekend veld maken om de berekeningseditor te openen. Geef de berekening de naam KPI en typ of plak het volgende in het formulegebied:
    
    `IF SUM ([Sales]) > 25000 THEN "Above Benchmark" ELSE "Below Benchmark" END`
2. Klik op OK.

## De weergave bijwerken om KPI-specifieke vormmarkeringen te gebruiken

1. Selecteer op de kaart Markeringen Vorm in de vervolgkeuzelijst met weergaven:
    
    ![Vorm geselecteerd uit de vervolgkeuzelijst Weergave op de kaart Markeringen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/kpi1.png)
2. Sleep het veld KPI van het gebied Meetwaarden van het deelvenster Data naar Vorm op de kaart Markeringen.
3. Klik op Vorm op de kaart Markeringen om het dialoogvenster Vorm bewerken te openen.
    
    Voor meer informatie over vormen, zie Vorm in [Het type markering in de weergave wijzigen](https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_marktypes.htm).
4. Vanuit de vervolgkeuzelijst Vormpalet selecteren kiest u KPI.
    
    Nu bent u klaar om specifieke waarden voor het KPI-veld aan specifieke vormen te koppelen.
5. Klik Boven de benchmark onder Data-item selecteren en klik vervolgens op het groene vinkje in het palet.
6. Klik Onder de benchmark onder Data-item selectere en klik vervolgens op de rode X in het palet.
    
    Het dialoogvenster Vorm bewerken zou er nu als volgt uit moeten zien:
    
    ![Dialoogvenster Vorm bewerken met opties om de vorm van de geselecteerde KPI te configureren.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/kpi2.png)
7. Klik op OK om het dialoogvenster Vorm bewerken te sluiten.
    
    De vormen in de weergave geven de juiste indicatoren weer. Nu hoeft u alleen nog maar de verkoopcijfers te verbergen.
8. Sleep SUM(Verkoop) op de kaart Markeringen naar Detail.
    
    ![De som van de verkoopdimensie wordt geplaatst op het gedeelte Details van de kaart Markeringen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/kpi3.png)

U beschikt nu over een compleet overzicht waarin u kunt zien hoe individuele producten (subcategorieën) presteren in alle vier de regio's:

![Een visualisatie van de prestaties van verschillende subcategorieën producten in vier regio's.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/kpi4.png)

Het overzicht is op zichzelf misschien niet zo spannend, maar het zou een mooie aanvulling zijn op een dashboard dat andere prestatiegegevens toont.