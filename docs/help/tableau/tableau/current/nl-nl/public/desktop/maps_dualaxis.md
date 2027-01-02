---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f2117b821cfafda7f6f8662735a42c9b2cab5518f67ac4879250d6e55c41436
title: Kaarten met dubbele as (gelaagde kaarten) maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_dualaxis.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_dualaxis.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e93a08e09e23cf18aeaa2d22b5bd6cc75f255f8f2995f15fa3e6651540204bd1
description: Create dual-axis (layered) maps that overlay two sets of geographic data.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kaarten met dubbele as (gelaagde kaarten) maken in Tableau

In dit artikel wordt aan de hand van verschillende voorbeelden uitgelegd hoe u kaarten met dubbele as (gelaagde kaarten) kunt maken in Tableau. Een kaart met dubbele as is een kaart waarop twee sets met geografische data over elkaar heen worden gelegd. Bijvoorbeeld een gevulde kaart van Amerikaanse staten met daarbovenop de datapunten voor elke stad.

Er zijn drie manieren om een kaart met dubbele as te maken in Tableau:

- [Door de velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) in Tableau te gebruiken](#generated)
- [Door aangepaste breedtegraad- en lengtegraadvelden te gebruiken](#customonly)
- [Door een combinatie van de velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) en aangepaste breedtegraad- en lengtegraadvelden in Tableau te gebruiken](#custom)

Volg de onderstaande stappen om te leren hoe u met behulp van deze methoden een kaart met dubbele as kunt maken.

## Een kaart met dubbele as maken vanuit de velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) in Tableau

1. Open Tableau Desktop.
2. Maak in het deelvenster Verbinding, onder Opgeslagen databronnen, verbinding met de databron **Voorbeeld - Superstore**.
3. Dubbelklik in het deelvenster **Data**, onder Dimensies, op Staat.
    
    Er wordt een kaartweergave gemaakt.
    
    ![Een eenvoudige puntenkaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis1.png)
4. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Kaart.
    
    ![Keuzelijst met markeringen en geselecteerd kaarttype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis2.png)
5. Sleep in het deelvenster **Data**, onder Meetwaarden, de optie Verkoop naar Kleur op de kaart Markeringen.
    
    De kaart wordt bijgewerkt en toont de som van de verkopen per staat. De staten met meer verkopen zijn donkerblauw en de staten met minder verkopen zijn lichterblauw.
    
    ![Een eenvoudige ingevulde kaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis3.png)
6. Houd Control+Slepen (Command+Slepen op een Mac) in de container **Kolommen** op het veld Lengtegraad (gegenereerd) ingedrukt om het te kopiëren rechts van het eerste veld Lengtegraad te plaatsen.
    
    ![Maak een kaart met dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis4.gif)
7. Selecteer het bovenste tabblad **Lengtegraad (gegenereerd)** op de kaart Markeringen.
    
    ![Een kaart met twee assen en twee kaarten Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis5.gif)
8. Sleep in het deelvenster **Data**, onder Dimensies, de optie Regio naar Kleur op de kaart Markeringen.
    
    De kaartweergave aan de linkerkant wordt bijgewerkt.
    
    ![Twee kaarten van de Verenigde Staten naast elkaar met verschillende kleurenpaletten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis6.png)
9. Klik in de container Kolommen met de rechtermuisknop op het veld **Lengtegraad (gegenereerd)** aan de rechterkant en selecteer Dubbele as.
    
    De kaartweergaven overlappen elkaar nu. Het kan zijn dat u de kaart op de onderste laag niet ziet.
    
    ![Een kaart die de verkoop per regio in de Verenigde Staten weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis7.png)
10. Zorg ervoor dat op de kaart Markeringen het onderste tabblad Lengtegraad (gegenereerd) is geselecteerd en klik vervolgens op Kleur \> Kleuren bewerken.
11. Klik in het dialoogvenster Kleuren bewerken dat wordt geopend, op de vervolgkeuzelijst Palet en selecteer Grijs en klik vervolgens op OK.
    
    U ziet dat de kleuren van de kaart worden bijgewerkt.
    
    ![Een kaart van de Verenigde Staten met twee assen, waarop de verkopen per regio worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis8.png)
12. Klik op de kaart Markeringen nogmaals op Kleur.
13. Verplaats de schuifregelaar in het pop-upvenster Kleur onder Opaciteit naar ongeveer 75%.
    
    ![Pas kleuren toe op een kaart met dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis9.gif)

De kaart met dubbele as (gelaagd) is nu voltooid. Voor elke regio kunt u nu zien welke staten de meeste verkopen hebben.

**Tip**: Om te wijzigen welke kaart bovenaan staat, kunt u de velden Lengtegraad (gegenereerd) in de container Kolommen opnieuw ordenen.

![Een kaart met een dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis10.gif)

## Een kaart met dubbele as maken vanuit de aangepaste velden Breedtegraad en Lengtegraad

Als uw databron aangepaste velden voor breedtegraad en lengtegraad bevat, kunt u deze gebruiken in plaats van de velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) van Tableau om een kaart met dubbele as te maken. Volg de onderstaande stappen om te leren hoe u dit kunt doen.

1. Open Tableau en maak verbinding met een databron met aangepaste waarden voor breedtegraad en lengtegraad.
2. Navigeer naar een nieuw werkblad.
3. Klik in het deelvenster **Data** met de rechtermuisknop op het aangepaste breedtegraadveld en selecteer Geografische rol > Breedtegraad.
    
    ![Een contextmenu voor het veld Meetwaarde met de geografische rol Breedtegraad toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis27.png)
    
    Houd er rekening mee dat de geografische rol Breedtegraad mogelijk al aan het veld is toegewezen.
4. Klik in het deelvenster **Data** met de rechtermuisknop op het aangepaste lengtegraadveld en selecteer Geografische rol > Lengtegraad.
    
    Houd er rekening mee dat de geografische rol Lengtegraad mogelijk al aan het veld is toegewezen.
5. Sleep vanuit het deelvenster **Data** het aangepaste breedtegraadveld naar de container Rijen.
6. Sleep vanuit het deelvenster **Data** het aangepaste lengtegraadveld naar de container Kolommen.
7. Sleep vanuit het deelvenster **Data**, onder Dimensies, een geografisch veld naar Detail op de kaart Markeringen.
    
    In dit voorbeeld wordt het geografische veld Land (naam) gebruikt.
    
    ![Een kaart van Japan met een blauwe stip in het midden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis29.png)
8. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Kaart.
    
    ![Keuzelijst met markeringen en geselecteerd kaarttype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis2.png)
    
    De kaart wordt bijgewerkt naar een gevulde kaart.
9. Houd Ctrl+Klik (Command+Klik op een Mac) ingedrukt in de container Rijen en sleep het aangepaste breedtegraadveld naar rechts. Hiermee wordt het veld gekopieerd.
    
    Er wordt een tweede, identieke kaart gemaakt en de kaart Markeringen wordt bijgewerkt met drie tabbladen. Het middelste tabblad is voor de bovenste kaart en het onderste tabblad is voor de onderste kaart.
    
    ![Een kaart van Japan met twee assen, waarbij de ene kaart over de andere ligt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis30.png)
10. Klik op de kaart Markeringen op het onderste tabblad en verwijder het geografische veld door het uit de weergave te slepen.
11. Sleep vanuit het deelvenster **Data** een nieuw geografisch veld naar Detail op de kaart Markeringen.
    
    In dit voorbeeld wordt Luchthaven (stad) gebruikt.
    
    ![Een kaart van Japan met twee assen, waarbij de ene kaart over de andere ligt. De ene kaart is een gevulde kaart en de andere is een puntenkaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis31.png)
12. Klik op de kaart Markeringen op Kleur en selecteer een kleur voor de markeringen. In dit voorbeeld wordt de kleur oranje gebruikt.
13. Klik in de container Rijen met de rechtermuisknop op het aangepaste breedtegraadveld aan de rechterkant en selecteer Dubbele as.
    
    De twee kaarten zijn nu gecombineerd.
    
    ![Een kaart met twee assen waarop de locaties van 41 datapunten in Japan worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis32.png)

## Een kaart met dubbele as maken vanuit een combinatie van gegenereerde en aanpaste velden Breedtegraad en Lengtegraad

Volg de stappen in elk scenario om te leren hoe u een kaart met dubbele as maakt op basis van gegenereerde en aangepaste velden voor breedtegraad en lengtegraad.

* * *

### Best practices voor het maken van kaarten met dubbele as en twee sets velden voor breedtegraad en lengtegraad:

- De velden Breedtegraad (gegenereerd) en Lengtegraad (gegenereerd) moeten in de containers Kolommen en Rijen worden geplaatst.
- De aangepaste velden voor de breedtegraad en lengtegraad moeten op Detail op de kaart Markeringen worden geplaatst en vervolgens worden geconverteerd naar dimensies. Zie [stappen 11 en 12](#dimension) in scenario 1 voor meer informatie.
- Aan de aangepaste velden voor breedtegraad en lengtegraad moeten de geografische rollen Breedtegraad en Lengtegraad worden toegewezen. Zie [Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm) voor meer informatie.
- Gebruik een volledige buitenste join wanneer u databronnen koppelt. Zie [Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm) voor meer informatie.

* * *

### Scenario 1: Gegenereerde en aangepaste breedtegraad- en lengtegraadvelden uit één databron gebruiken

1. Open Tableau Desktop en maak verbinding met een databron.
    
    In dit voorbeeld wordt een Excel-spreadsheet gebruikt dat land- en stadsnamen bevat, evenals aangepaste kolommen voor breedtegraad en lengtegraad voor luchthavenlocaties over de hele wereld.
    
    ![Een tabel met luchthavendata, inclusief IATA-code, naam, stad, land en geografische coördinaten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis12.png)
2. Navigeer naar een nieuw werkblad.
    
    U ziet dat er in het deelvenster Data onder Meetwaarden twee sets met breedtegraad- en lengtegraadvelden zijn: de aangepaste breedtegraad- en lengtegraadvelden van de databron en de gegenereerde breedtegraad- en lengtegraadvelden die Tableau maakt op basis van uw geografische velden.
    
    ![Meetwaarden in het datavenster, met vier meetwaarden waarop geografische velden zijn toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis13.png)
3. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, de optie Lengtegraad (gegenereerd) naar de container Kolommen.
4. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, de optie Breedtegraad (gegenereerd) naar de container Rijen.
5. Sleep vanuit het deelvenster **Data**, onder Dimensies, een geografische locatie naar Detail op de kaart Markeringen.
    
    In dit voorbeeld wordt **Land (naam)** gebruikt. Er wordt een kaartweergave gemaakt met een datapunt voor elk land in de databron.
    
    ![Een eenvoudige puntenkaart van de wereld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis11.png)
6. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Kaart.
    
    ![Keuzelijst met markeringen en geselecteerd kaarttype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis14.png)
7. Houd Ctrl+Klik (Command+Klik op Mac) ingedrukt in de container Rijen en sleep het veld Breedtegraad (gegenereerd) naar rechts. Hiermee wordt het veld gekopieerd.
    
    Er wordt een tweede, identieke kaart gemaakt en de kaart Markeringen wordt bijgewerkt met twee tabbladen met de labels Breedtegraad (gegenereerd). Het bovenste tabblad is voor de bovenste kaart en het onderste tabblad is voor de onderste kaart.
    
    ![Voeg een dubbele as toe aan een kaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis15.gif)
8. Klik op de kaart Markeringen op het onderste **tabblad Breedtegraad (gegenereerd)** en verwijder Land (naam).
    
    ![Een kaart met een dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis16.gif)
9. Sleep vanuit het deelvenster Data, onder Meetwaarden, het aangepaste veld **Breedtegraad** naar Detail op de kaart Markeringen.
10. Sleep vanuit het deelvenster Data, onder Meetwaarden, het aangepaste veld **Lengtegraad** naar Detail op de kaart Markeringen.
11. Klik op de kaart Markeringen met de rechtermuisknop op het aangepaste veld **Breedtegraad** en selecteer Dimensie.
12. Herhaal stap 11 voor het aangepaste veld **Lengtegraad**.
    
    ![Converteer een meetwaarde naar een dimensie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis17.gif)
13. Klik op de kaart Markeringen op Kleur en selecteer vervolgens een nieuwe kleur.
    
    In dit voorbeeld wordt de kleur oranje gebruikt.
14. Klik in de container Rijen met de rechtermuisknop op het veld Lengtegraad (gegenereerd) aan de rechterkant en selecteer Dubbele as.
    
    ![Keuzelijst met veld Breedtegraad met optie voor dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis18.png)
    
    De twee kaarten zijn nu gecombineerd. U kunt de weergave indien nodig filteren of inzoomen op een bepaald gebied.
    
    ![Puntenkaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis19.png)

#### Controleer uw werk. Bekijk stappen 2-14 hieronder:

![Maak een kaart met dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis20.gif)

* * *

### Scenario 2: Een join maken van ruimtelijke data met een onafhankelijke databron en de data van beide op dezelfde kaart plotten

1. Open Tableau Desktop en maak verbinding met ruimtelijke data. Zie [Verbinding maken met ruimtelijke bestanden](https://help.tableau.com/current/public/desktop/nl-nl/maps_shapefiles.htm#Connect) voor meer informatie.
    
    In dit voorbeeld wordt een vormbestand met veelhoekdata voor Amerikaanse staten gebruikt.
2. Klik op de pagina Databron in het deelvenster Verbindingen op Toevoegen.
3. Maak verbinding met een andere databron.
    
    In dit voorbeeld wordt een Excel-spreadsheet met aangepaste kolommen voor breedtegraad en lengtegraad gebruikt.
4. Koppel de nieuwe databron aan de ruimtelijke data met behulp van een volledige buitenste join. Zie [Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm) voor meer informatie over joins maken van data.
    
    In dit voorbeeld is de Excel-spreadsheet gekoppeld aan het vormbestand met behulp van kolommen die de staatnamen van elke databron bevatten.
    
    ![Een volledige buitenste join van twee databronnen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis21.png)
5. Navigeer naar een nieuw werkblad.
    
    U ziet dat er in het deelvenster Data twee sets met Dimensies en twee sets met Meetwaarden staan: één voor elk van uw databronnen.
6. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, de optie Breedtegraad (gegenereerd) naar de container Rijen.
7. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, de optie Lengtegraad (gegenereerd) naar de container Kolommen.
    
    Er wordt een lege kaart gemaakt.
8. Sleep vanuit het deelvenster **Data** het veld Geometrie uit uw ruimtelijke databron of een geografisch veld uit uw Excel-databron naar Detail op de kaart Markeringen.
    
    Het veld dat u kiest, is voor uw onderste laag met data. Als u bijvoorbeeld veelhoekdata in uw ruimtelijk bestand hebt, gebruikt u het veld Geometrie zodat de onderste laag wordt gevuld met veelhoeken. Als u lineaire geometrieën in uw ruimtelijke bestand hebt, gebruikt u een geografisch veld uit uw Excel-databron en maakt u de kaart op als een gevulde kaart of als een puntenkaart.
    
    In dit voorbeeld is het veld **Geometrie** uit het vormbestand gebruikt. De kaart wordt bijgewerkt naar een gevulde kaart van de Verenigde Staten.
    
    ![Een gevulde kaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis22.png)
9. Houd Ctrl+Klik (Command+Klik op een Mac) ingedrukt in de container Rijen en sleep het veld Breedtegraad (gegenereerd) naar rechts. Hiermee wordt het veld gekopieerd.
    
    Er wordt een tweede, identieke kaart gemaakt en de kaart Markeringen wordt bijgewerkt met twee tabbladen met de labels Breedtegraad (gegenereerd). Het bovenste tabblad is voor de bovenste kaart en het onderste tabblad is voor de onderste kaart.
10. Klik op de kaart Markeringen op het onderste **tabblad Breedtegraad (gegenereerd)** en verwijder het geografische veld.
    
    In dit voorbeeld is COLLECT(Geometrie) verwijderd.
    
    ![Een kaart met een dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis23.gif)
11. Klik in het deelvenster **Data**, onder Meetwaarden, met de rechtermuisknop op het aangepaste breedtegraadveld en selecteer Geografische rol > Breedtegraad. Zie [Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm) voor meer informatie.
12. Klik in het deelvenster **Data**, onder Meetwaarden, met de rechtermuisknop op het aangepaste lengtegraadveld en selecteer Geografische rol > Lengtegraad.
13. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, het aangepaste veld Breedtegraad naar Detail op de kaart Markeringen.
    
    In dit voorbeeld wordt het aangepaste breedtegraadveld Y genoemd.
14. Sleep vanuit het deelvenster **Data**, onder Meetwaarden, het aangepaste veld Lengtegraad naar Detail op de kaart Markeringen.
    
    In dit voorbeeld wordt het aangepaste lengtegraadveld X genoemd.
    
    ![Kaart Markeringen met opties voor twee assen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis25.png)
15. Klik op de kaart Markeringen met de rechtermuisknop op het aangepaste veld Breedtegraad en selecteer Dimensie.
16. Herhaal stap 13 voor het aangepaste lengtegraadveld.
    
    ![Converteer een meetwaarde naar een dimensie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis24.gif)
17. Klik op de kaart Markeringen op Kleur en selecteer vervolgens een nieuwe kleur.
    
    In dit voorbeeld wordt de kleur oranje gebruikt.
18. Klik in de container Rijen met de rechtermuisknop op het veld Lengtegraad (gegenereerd) aan de rechterkant en selecteer Dubbele as.
    
    De twee kaarten zijn nu gecombineerd. U kunt de weergave indien nodig filteren of inzoomen op een bepaald gebied.
    
    ![Een kaart van de Verenigde Staten met twee assen. Eén met het markeringstype Kaart en de andere met het markeringstype Automatisch.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis26.png)

#### Controleer uw werk. Bekijk stappen 1-18 hieronder:

![Maak een kaart met dubbele as.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_dualaxis27.gif)

## Zie ook

[Een kaart met dubbele as maken op basis van ruimtelijke data](https://help.tableau.com/current/public/desktop/nl-nl/maps_shapefiles.htm#dual)

[Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm)

[Ruimtelijk bestand](https://help.tableau.com/current/public/desktop/nl-nl/examples_spatial_files.htm)

[Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm)