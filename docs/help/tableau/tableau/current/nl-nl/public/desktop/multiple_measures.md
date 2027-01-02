---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3e471a9c4120ece2a2db2b7c92c7687d4bf34cbe9d70fcf3c7ef4d88664c7ff
title: Assen toevoegen voor meerdere meetwaarden in weergaven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/multiple_measures.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/multiple_measures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cda057a36239a8571bbefadedbf534ab5915d093c03e838faa6ad3d284c2b138
description: Add individual, blended, or dual axes to compare multiple measures in a view.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Assen toevoegen voor meerdere meetwaarden in weergaven

Er zijn verschillende manieren om meerdere meetwaarden in één weergave te vergelijken. U kunt:

- Voor elke meetwaarde afzonderlijke assen maken.
- Twee meetwaarden combineren om een as te delen.
- Dubbele assen toevoegen als er twee onafhankelijke assen in hetzelfde deelvenster zijn geplaatst.

In elk van deze gevallen kunt u de markeringen voor elke as aanpassen. Zo kunt u meerdere markeringstypen gebruiken en verschillende detailniveaus toevoegen. Weergaven met aangepaste markeringen worden combinatie- of combografieken genoemd.

**Opmerking**: zie [Assen bewerken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_editaxes.htm) voor meer informatie over hoe u assen kunt bewerken.

## Afzonderlijke assen toevoegen voor meetwaarden

Om afzonderlijke assen voor elke meetwaarde toe te voegen, sleept u de meetwaarden naar de containers Rijen en Kolommen.

- Wanneer u een continu veld toevoegt aan de container Rijen, wordt er een extra as toegevoegd aan de rijen van de tabel.
- Als u een continu veld toevoegt aan de container Kolommen, wordt er een extra as toegevoegd aan de kolommen van de tabel.

Het onderstaande voorbeeld toont kwartaalomzet en -winst. De assen Sales en Profit zijn afzonderlijke rijen in de tabel en hebben onafhankelijke schalen.

Het veld Order Date op het tabblad Kolommen is een discrete datumdimensie. Omdat deze dimensie discreet is, maakt deze kopteksten in plaats van een as. Zie [Assen bewerken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_editaxes.htm) voor meer informatie over het bewerken van assen.

![Een weergave met twee velden in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures1.png)

## Assen combineren voor meerdere meetwaarden tot één as

Meetwaarden kunnen op één as worden weergegeven, zodat alle markeringen in één deelvenster worden weergegeven.

Om meerdere meetwaarden te combineren, sleept u een meetwaarde of as naar een bestaande as.

![Een veld naar een visualisatie slepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addfield2.gif)

In plaats van dat u rijen en kolommen aan de weergave toevoegt, is er bij het combineren van meetwaarden één rij of kolom. Alle waarden voor elke meetwaarde worden langs één continue as weergegeven. In de onderstaande weergave worden de kwartaalomzet en -winst bijvoorbeeld op een gedeelde as weergegeven.

![Twee meetwaarden op de kaart Meetwaarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures2.png)

**Opmerking:** als u een meetwaarde naar het canvas sleept en alleen een enkele liniaalindicator ziet in plaats van de dubbele liniaalindicator die hieronder wordt weergegeven, maakt Tableau dubbele assen in plaats van een gecombineerde as. Zie [Twee meetwaarden vergelijken met dubbele assen](#Dual) voor meer informatie het maken van dubbele assen.

Bij het combineren van meetwaarden wordt gebruik gemaakt van de velden Namen van meetwaarden en Meetwaarden. Dit zijn gegenereerde velden die alle namen van meetwaarden in uw databron en alle waarden van meetwaarden bevatten. De gedeelde as wordt gemaakt aan de hand van het veld Meetwaarden. Het veld Meetwaarden wordt toegevoegd aan Kleur op de Kaart Markeringen zodat voor elke meetwaarde een lijn wordt getrokken. Tenslotte wordt het veld Namen van meetwaarden gefilterd, zodat alleen de meetwaarden worden opgenomen die u wilt combineren.

**Opmerking:** het combineren van assen is het meest passend wanneer u meetwaarden met (een) vergelijkbare schaal en eenheden vergelijkt. Als de omvang van de twee meetwaarden sterk verschilt, kunnen de trends vertekend zijn.

## Twee meetwaarden vergelijken met dubbele assen

Met dubbele assen kunt u meerdere meetwaarden vergelijken. Dubbele assen zijn twee onafhankelijke assen die over elkaar heen vallen. Dubbele assen zijn handig voor het analyseren van twee meetwaarden met verschillende schalen.

Als u een meetwaarde als dubbele as wilt toevoegen, sleept u het veld naar de rechterkant van de weergave en zet u het daar neer wanneer een zwarte stippellijn wordt getoond.

U kunt ook met de rechtermuisknop (control-klikken op Mac) op de meetwaarde in de container Kolommen of Rijen klikken en Dubbele as selecteren.

![Een veld naar een visualisatie slepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addfield7.gif)

Het resultaat is een weergave met twee assen, waarbij de as Winst overeenkomt met de blauwe lijn en de as Verkoop overeenkomt met de oranje lijn.

U kunt maximaal vier gelaagde assen aan de weergave toevoegen: twee in de container Kolommen en twee in de container Rijen.

## Assen synchroniseren om dezelfde schaal te gebruiken

Om de twee assen in een diagram met twee assen uit te lijnen zodat dezelfde schaal wordt gebruikt, klikt u met de rechtermuisknop (Control-klik op Mac) op de secundaire as en selecteert u As synchroniseren. Hiermee wordt de schaal van de secundaire as afgestemd op de schaal van de primaire as.

In dit voorbeeld is de as Sales de secundaire as en de as Profit is de primaire as.

**Opmerking:** om assen te synchroniseren, moeten de datatypen voor beide meetwaarden hetzelfde zijn. Als de datatypen voor uw meetwaarden verschillen, raadpleeg dan het onderstaande gedeelte.  
  
U kunt dubbele assen synchroniseren voor numerieke datatypen die niet overeenkomen. U kunt bijvoorbeeld een as met een geheel getal als datatype synchroniseren met een as met een decimaal datatype.

Als u wilt wijzigen welke as de primaire as is en welke de secundaire as, selecteert u het veld in de container Kolommen of Rijen dat de secundaire as is en sleept u het voor het primaire veld in de container totdat een oranje driehoek wordt getoond.

In dit voorbeeld kunt u het veld SUM(Sales) in de container Rijen selecteren en deze voor het veld SUM(Profit) neerzetten. De as Sales is nu de primaire as en Profit de secundaire as.

![Er wordt een veld toegevoegd aan de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/addfield11.png)

## Assen synchroniseren met meetwaarden van verschillende datatypen

Met de optie **As synchroniseren** kunt u een geschaalde en correcte vergelijking maken in een diagram met twee assen. Soms is deze optie echter niet beschikbaar (grijs). Dit komt doordat het datatype van één van de assen verschilt van dat van de andere.

**Opmerking**: in een grafiek met dubbele assen kunt u vanaf versie 2018.1 dubbele assen synchroniseren voor numerieke datatypen die niet overeenkomen. U kunt bijvoorbeeld een as met een geheel getal als datatype synchroniseren met een as met een decimaal datatype.

Om dit probleem op te lossen, moet u het datatype van een van de assen wijzigen. Volg het onderstaande voorbeeld om het datatype voor een as te wijzigen.

1. Klik op het ![Het pictogram Nieuw werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/newworksheet_syncaxis.png) pictogram Nieuw werkblad om een nieuw werkblad te openen.
2. Sleep Order Date naar Kolommen, klik vervolgens op de vervolgkeuzepijl in het veld in de container en selecteer dan Month in het contextmenu.
3. Sleep Sales naar Rijen en sleep vervolgens Quantity naar de rechterkant van de weergave. Laat los wanneer u een zwarte stippellijn ziet, zodat er een dubbele as ontstaat.
    
    Als u met de rechtermuisknop klikt op de as Quantity, ziet u dat de optie **As synchroniseren** grijs is.
4. Klik in het deelvenster Data op de vervolgkeuzepijl in het veld Quantity en selecteer Datatype wijzigen > Getal (decimaal) in het contextmenu. Hiermee wijzigt u het datatype voor dit veld.

![Een vervolgkeuzemenu met opties om het datatype van een meetwaarde te wijzigen, waarbij getal (decimaal) is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/changedatatype_syncaxis.png)

6. Vervang de meetwaarde Quantity in de weergave.
7. Klik met de rechtermuisknop op de secundaire as en selecteer dan **As synchroniseren**.

## De markeringen voor een meetwaarde aanpassen

1. Selecteer de kaart Markeringen voor de meetwaarde die u wilt aanpassen. Er is een kaart Markeringen voor elke meetwaarde in de containers Rijen en Kolommen.
    
    ![De kaart Markeringen met twee meetwaarden voor twee assen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures5.png)
2. Selecteer een nieuw markeringstype voor de meetwaarde.
    
    ![Het type cijfer op meerdere Markeringen-kaarten wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures5a.gif)
    
    Wijzigingen in het markeringstype, de vorm, de grootte, de kleur, de details en andere eigenschappen van de markering worden toegepast op de geselecteerde meetwaarde.
    
    In de onderstaande weergave ziet u bijvoorbeeld dat de kaart Markeringen voor Sales actief is. Het Markeringstype is gewijzigd in Staaf . Wanneer Product Type wordt geplaatst op Colour op de kaart Markeringen voor Sales, worden de codering en het detailniveau alleen toegepast op de markeringen voor Sales. De markering Budget Sales is niet uitgesplitst op Product Type.
    
    ![Een staafdiagram en een lijndiagram waarmee de verkoop- en budgetverkopen van diverse koffie- en theeproducten worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures7.png)

### Tips

- Selecteer alleen een veld op de kaart Markeringen om de eigenschappen ervan te wijzigen.
- Selecteer de kaart Markeringen voor Alle om eigenschappen voor alle meetwaarden in één keer te wijzigen.
- Om de volgorde van de markeringen van een veld in de weergave te wijzigen, klikt u met de rechtermuisknop op de as en selecteert u **Markeringen naar voren verplaatsen**.

## Een combinatiediagram maken (verschillende markeringstypen toewijzen aan meetwaarden)

Wanneer u met meerdere meetwaarden in één weergave werkt, kunt u het markeringstype voor elke afzonderlijke meetwaarde aanpassen. Omdat elke meetwaarde aangepaste markeringen kan hebben, kunt u ook het detailniveau, de grootte, de vorm en de kleurcodering voor elke meetwaarde aanpassen.

![Twee meetwaarden in de container Rijen. De ene is de som van de verkopen, de andere de som van de winst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/multiple_measures4.png)

U kunt bijvoorbeeld een weergave maken waarin twee meetwaarden op twee assen worden weergegeven. De ene meetwaarde geeft de winst weer met een lijnmarkering en de andere meetwaarde geeft de omzet weer met staafmarkeringen. U kunt de meetwaarden ook als afzonderlijke assen of als gecombineerde assen weergeven.

Om een combinatiediagram te maken zoals in dit voorbeeld

1. Maak verbinding met de databron Voorbeeld - Superstore.
2. Sleep de meetwaarde Order Date naar de container Kolommen en klik vervolgens op Order Date om Year te wijzigen in Month.
    
    ![Selecteer de pil Besteldatum en vouw het menu uit om Jaar in Maand te wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combochart_1.gif)
3. Sleep de meetwaarde Sales naar de container Rijen.
    
    ![Versleep het verkoopbedrag en zet het neer in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combochart_2.gif)
4. Versleep de meetwaarde Profit naar de rechterkant van de weergave en laat deze los wanneer een zwarte stippellijn wordt getoond.
    
    ![Versleep de meetwaarde Profit naar de rechterkant van de weergave en laat deze los wanneer een zwarte stippellijn wordt getoond.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combochart_3.gif)
5. Klik op de kaart Sales. Wijzig het type markering voor Sales in Staaf.
    
    ![Wijzig het type markering voor Sales in Staaf.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combochart_4.gif)
    
    **Optioneel**: om de kleuren voor de markeringen Sales en Profit aan te passen:
    
    1. Klik op de kaart **Alle**, dan op Kleur en vervolgens op Kleuren bewerken.
    2. Klik op het datapunt Profit en vervolgens op een andere kleur in het palet. Klik op het datapunt Sales en vervolgens op een andere kleur in het kleurenpalet.
    3. Klik op Toepassen en vervolgens op OK.