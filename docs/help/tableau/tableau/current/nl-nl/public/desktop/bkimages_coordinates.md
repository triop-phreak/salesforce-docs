---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5cfc8d94b2ddd3d5bf934ce7e1e9af0b5491d4481bf7c54199abe532048a5738
title: Coördinaten van achtergrondafbeelding zoeken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbc19e1b79382ad05e05cd34ced874c5ffbf43b1731275c193ec25f4ac37ce6b
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Coördinaten van achtergrondafbeelding zoeken

In veel scenario's wilt u uw data mogelijk op een achtergrondafbeelding in kaart brengen in plaats van op een Tableau-kaart. In dit artikel wordt uitgelegd hoe u datapunten op een achtergrondafbeelding kunt plotten.

Er zijn verschillende stappen in dit proces:

1. Maak een tabel in uw databron voor X- en Y-coördinaten.
2. Maak verbinding met uw databron in Tableau Desktop en voeg de coördinatentabel samen met de rest van uw data.
3. Importeer uw achtergrondafbeelding en bouw de weergave.
4. Annoteer punten op de achtergrondafbeelding.
5. Voeg coördinaten toe aan de coördinatentabel in uw databron.
6. Vernieuw uw databron in Tableau.

## Stap 1: De coördinatentabel maken

Maak een tabel in uw databron die kolommen bevat om een unieke markering te identificeren. In dit voorbeeld zijn er drie kolommen:

- De eerste kolom bevat de unieke identificatiecode voor elke markering.
- De andere twee kolommen zijn voor de X- en Y-coördinaten.

Nadat u uw kolommen hebt gemaakt, voegt u de nieuwe coördinatentabel toe aan de oorspronkelijke databron. De samenvoeging is gebaseerd op de unieke identificatiecode die wordt gebruikt in zowel de oorspronkelijke databron als de coördinatentabel (de identificatiecode die één markering vertegenwoordigt).

1. Selecteer een schaal die geschikt is voor uw achtergrondafbeelding. Als de afbeelding breder dan hoog is, gebruikt u X: 0-100 en Y: 0-50.
2. Voor dit voorbeeld opent u het Steekproef Superstore Excel-bestand vanuit uw Tableau-opslagplaats in Excel en selecteert u een nieuw bladtabblad.
3. Plaats op het nieuwe tabblad een enkele rij in een tabel die een van de unieke identificatiecodes bevat en de X- en Y-eindpunten die u voor uw twee schalen hebt geselecteerd.
    
    In dit geval is de **Productsubcategorie** een kolom in de Steekproef Superstore en een van de leden daarvan is **Tabellen**. Het **X**\-eindpunt is **100** en het **Y**\-eindpunt is **50** want dat is de schaal voor de achtergrondafbeelding.
    
    ![In een tabel wordt informatie over productsubcategorieën weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage1_1.png)
4. Wijzig de tabbladnaam in **Coördinaten** en sla het bestand op.

## Stap 2: Verbinding maken met de coördinatentabel

1. Selecteer in een nieuwe Tableau-werkmap **Verbinding maken met data**.
2. In het dialoogvenster **Verbinding maken met data** selecteert u **Microsoft Excel** en klikt u vervolgens op **Volgende**.
3. Doe het volgende op de databronpagina:

- Sleep het blad Orders naar het gebied Een join maken.
- Sleep het blad Coördinaten naar het gebied Een join maken.
- Klik op het pictogram een Join maken om de bestaande join te wijzigen.
- Selecteer in het dialoogvenster Een join maken dat wordt geopend de optie **Links** en selecteer vervolgens **Productsubcategorie** voor de **Databron**kolom, en **Productnaam (coördinaten)** voor de kolom **Coördinaten**.
    
    ![Een join-tabel met een linker-join op productsubcategorie en productnaam (coördinaten).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage13_1.png)

5. Sluit het dialoogvenster Een join maken en selecteer vervolgens het bladtabblad om naar een werkblad te gaan.

## Stap 3: De achtergrondafbeelding importeren

1. Selecteer in het nieuwe werkblad de optie **Kaarten** > **Achtergrondafbeeldingen**, **Steekproef - Superstore**. Hierdoor wordt het dialoogvenster Achtergrondafbeeldingen geopend.
2. Klik in het dialoogvenster **Achtergrondafbeeldingen** op **Afbeelding toevoegen**.
3. In het dialoogvenster **Achtergrondafbeelding toevoegen**, bladert u naar het bestand en selecteert u het.
4. Voor het **X-veld**, selecteer **X** in de lijst.
    
    **Opmerking:** Als u het X-veld niet in de lijst ziet, betekent dit dat u het X-veld moet wijzigen in een continu getal.  
      
    Als u het veld wilt wijzigen in een getal, klikt u met de rechtermuisknop op het **X**\-veld in het deelvenster Data en selecteert u **Datatype wijzigen** > **Getal (geheel)**. Als u het veld wilt converteren naar Continu, klikt u met de rechtermuisknop op het **X**\-veld in het deelvenster Data en selecteert u **Converteren naar continu**.  
      
    Herhaal deze stappen voor het **Y**\-veld.
5. In het tekstvak **Rechts**, typ **100** (100 is het getal dat u in de coördinatentabel hebt gebruikt).
6. Voor het **Y-veld**, selecteer **Y** in de lijst.
7. In het tekstvak **Boven**, typ **50** (50 is het getal dat u in de coördinatentabel hebt gebruikt). Zorg ervoor dat u in het juiste tekstvak typt.
    
    ![Het dialoogvenster Achtergrondafbeelding toevoegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage3_1.png)
8. Klik op **OK** en klik vervolgens op **OK** in het dialoogvenster **Achtergrondafbeeldingen**. (Negeer de instelling **Geldig** van **Nee** in het dialoogvenster **Achtergrondafbeeldingen**.)

## Stap 4: De coördinaten zoeken

1. Sleep vanuit het deelvenster Data **X** naar de container **Kolommen** en **Y** naar de container **Rijen**.
2. Op de container **Kolommen**, klik met de rechtermuisknop op **X** en selecteer **Dimensie**.
3. Op de container **Rijen**, klik met de rechtermuisknop op **Y** en selecteer **Dimensie**.
    
    **Opmerking:** Deze stap is alleen nodig als de X- en Y-velden als Meetwaarden zijn ingevoerd in Tableau.
    
    De achtergrondafbeelding verschijnt in de weergave.
    
    ![Een dashboard met een achtergrondafbeelding.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage4_1.png)
4. Klik met de rechtermuisknop op de X-as en selecteer **As bewerken**.
    
    ![De optie As bewerken in een vervolgkeuzemenu.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage5_0_0.png)
5. In het dialoogvenster **As bewerken**, selecteer **Vast**. In het tekstvak **Begin**, typ **0**, en in het tekstvak **Einde**, typ **100**.
6. Klik op **OK**.
7. Klik met de rechtermuisknop op de Y-as en selecteer **As bewerken**.
8. In het dialoogvenster **As bewerken**, selecteer **Vast**. In het tekstvak **Begin**, typ **0**, en in het tekstvak **Einde**, typ **50**.
9. Klik op **OK**.
    
    De assen beginnen nu bij nul.
    
    ![Een achtergrondafbeelding van een plattegrond.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage7_1.png)
10. Klik met de rechtermuisknop ergens op de afbeelding waar u de coördinaten wilt vinden, en selecteer **Annoteren** > **Punt**.
    
    Zie het onderwerp [Annotaties toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/annotations_annotations_add.htm) in de Tableau Help voor meer informatie over het annoteren van markeringen of punten in de weergave.
    
    ![Een vervolgkeuzemenu met opties om een punt of gebied te annoteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage8_1.png)
11. In het dialoogvenster **Annotatie bewerken**, klik **OK**.
12. Herhaal stappen 10 en 11 voor elk punt dat u wilt annoteren.
    
    De coördinaten verschijnen als toelichting op de achtergrondafbeelding. U kunt een toelichting verplaatsen naar een locatie waar deze beter wordt weergegeven door de toelichting gewoon te verslepen. U kunt het formaat van de toelichting ook wijzigen door een van de formaatgrepen te verslepen. U kunt een coördinaatpunt naar een nieuwe locatie verplaatsen door op de pijlpunt te klikken en deze te verslepen; de coördinaten in de toelichting veranderen om de nieuwe locatie weer te geven.
    
    ![Een rode rechthoek markeert de coördinaten op een plattegrond.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage10_1.png)
13. Voeg deze coördinaten toe aan het blad Coördinaten in het Steekproef - Superstore Excel-bestand en sla de wijzigingen op.
    
    ![In de tabel worden de productsubcategorieën en hun respectievelijke X- en Y-waarden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage11_1.png)
14. Selecteer in Tableau **Data** > **Steekproef - Superstore** > **Vernieuwen**.
    
    In de vernieuwde weergave worden markeringen op de coördinaatlocaties weergegeven.
    
    Als u de toelichtingen niet wilt blijven weergeven, kunt u ze selecteren en verwijderen uit de achtergrondafbeelding.
    
    ![Een plattegrond met vier blauwe stippen met coördinaten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/BackgroundImage12_1.png)

## Andere ideeën

Probeer een andere Meetwaarde op de container Formaat te plaatsen en plaats een Dimensie of Meetwaarde op Kleur op de kaart Markeringen. Voeg uw eigen aangepaste vormen toe. Ontwikkel krachtige en unieke analyses door Acties te creëren tussen deze weergave en uw andere analyses.

Als u de X- en Y-schalen wilt verbergen, klikt u met de rechtermuisknop op het betreffende veld in de container Kolommen of Rijen en wist u **Koptekst tonen**.

## Zie ook

- [Achtergrondafbeeldingen gebruiken in uw weergaven](https://help.tableau.com/current/public/desktop/nl-nl/bkimages.htm)
- [Kaarten en geografische data-analyse in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps.htm)