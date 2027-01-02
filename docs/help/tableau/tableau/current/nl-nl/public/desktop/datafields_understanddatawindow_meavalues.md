---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5162184dc7dad74d98724102d6c778e0d55dc18611b8fe53466d88bcfb1a44bf
title: Meetwaarden en namen van meetwaarden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_understanddatawindow_meavalues.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_understanddatawindow_meavalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32b9b059e796028a520b42a4ceda026ea61fc2d9dd26c3dfb2f908a53c0a3f92
description: Understand Measure Values and Measure Names fields for building views with multiple measures.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Meetwaarden en namen van meetwaarden

Het deelvenster Data bevat altijd een aantal velden die niet afkomstig zijn uit uw oorspronkelijke data. Hiervan zijn twee Meetwaarden en Namen van meetwaarden. Tableau maakt deze velden automatisch aan, zodat u bepaalde soorten weergaven kunt bouwen die meerdere meetwaarden omvatten.

- Het veld Meetwaarden bevat alle meetwaarden in uw data, verzameld in één veld met continue waarden. Sleep individuele meetwaardevelden uit de kaart Meetwaarden om ze uit de weergave te verwijderen.
- Het veld Namen van meetwaarden: bevat de namen van alle meetwaarden in uw data, verzameld in één veld met discrete waarden.

## Hoe u namen en waarden van meetwaarden kunt gebruiken

Tableau maakt deze velden automatisch aan, zodat u bepaalde soorten weergaven kunt bouwen die meerdere meetwaarden omvatten.

Meetwaarden en Namen van meetwaarden zijn in de meeste opzichten vergelijkbaar met andere velden in Tableau:

- U kunt een filter weergeven voor Namen van meetwaarden.
- U kunt Meetwaarden formatteren. De opmaak wordt vervolgens overgenomen als de standaardopmaak voor alle meetwaarden.
- U kunt Meetwaarden en Namen van meetwaarden in containers laten vallen.
- U kunt aliassen toewijzen aan de waarden voor Namen van meetwaarden.
- U kunt de handmatige sorteervolgorde van de waarden voor Namen van meetwaarden wijzigen.

## De kaart Meetwaarden

Wanneer Meetwaarden zich in de weergave bevindt, creëert Tableau een kaart Meetwaarden, hieronder rood omlijnd. Hierop worden de meetwaarden met hun standaardaggregaties in de databron vermeld.

![De kaart Meetwaarden op een Tableau-werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv1.png)

U kunt afzonderlijke meetwaarden uit de weergave verwijderen door ze te slepen uit de kaart Meetwaarden.

## Over namen van meetwaarden

Wanneer u meerdere meetwaarden in één weergave wilt weergeven, kunt u de velden Meetwaarden en Namen van meetwaarden gebruiken. Wanneer u Namen van meetwaarden toevoegt voor een weergave, worden alle namen van meetwaarden weergegeven als rij- of kolomkoppen in de weergave. De kopteksten bevatten de naam van elke meetwaarden. Deze functie wordt handig als u werkt met een teksttabel die meerdere meetwaarden weergeeft. Stel dat u bijvoorbeeld een teksttabel hebt met de totale winst van elke productcategorie per regio.

![Een tabel met de winst per regio en categorie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasource_omeasure1.png)

Stel nu dat u zowel Winst en de Verkoop wilt weergeven voor elke categorie en regio. Wanneer u Verkoop toevoegt aan de teksttabel (door deze in de weergave te slepen en neer te zetten), worden de meetwaarden gecombineerd en wordt het veld Meetwaarden toegevoegd aan Tekst. Het veld Namen van meetwaarden wordt automatisch toegevoegd aan de container Rijen.

![Een tabel waarin de winst en omzet per regio en categorie worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasource_omeasure2.png)

Let er op hoe de kopnamen het aggregatielabel standaard verwijderden. Mogelijk wilt u de aggregaties opnemen of deze 'Totale winst' en 'Totale omzet' noemen. Om de namen van meetwaarden te wijzigen, klikt u met de rechtermuisknop (Control en klikken op Mac) op het veld Meetwaarden op de container en selecteert u Aliassen bewerken. Breng de wijzigingen aan en klik op OK.

![Een tabel met de totale winst- en verkoopcijfers voor meubilair, kantoorbenodigdheden en technologie per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasource_omeasure3.png)

## Een visualisatie maken met namen en waarden van meetwaarden

U kunt Meetwaarden en Namen van meetwaarden gebruiken om de waarden voor alle meetwaarden in uw databron tegelijkertijd weer te geven met behulp van hun standaardaggregaties. De onderstaande weergave is gemaakt met de databron Voorbeeld: Superstore. Hierin staan de waarden van alle meetwaarden in het deelvenster Data met behulp van hun standaardaggregaties.

**Om deze weergave te creëren**

Maak een nieuw werkblad met de voorbeeldwerkmap Superstore.

Sleep Meetwaarden naar Rijen

Klik op Teksttabel in Tonen.

Teksttabel van Tonen.

![De kaart Meetwaarden op een Tableau-werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv2.png)

Deze weergave is uiteraard niet geschikt voor meer dan een snel overzicht van uw data, omdat u niet veel inzicht kunt genereren door cijfers te vergelijken die niet hetzelfde meten: Winst en Verkoop zijn beide in dollars, maar Korting en Winstpercentage zijn percentages.

## Wanneer namen en waarden van meetwaarden automatisch aan de weergave worden toegevoegd

Tableau voegt de velden Namen van meetwaarden en Meetwaarden automatisch toe aan de weergave als reactie op bepaalde acties van u.

### Assen mengen

U kunt meerdere meetwaarden op dezelfde continue as weergeven door assen te laten overvloeien. Zie [Assen combineren voor meerdere meetwaarden tot één as](https://help.tableau.com/current/public/desktop/nl-nl/multiple_measures.htm#Blended) voor meer informatie. Wanneer u deze techniek gebruikt, voegt Tableau automatisch namen en waarden van meetwaarden toe aan de weergave. Hierdoor kunt u extra meetwaarden aan de gemengde as toevoegen.

### 'Toon mij wanneer er meerdere meetwaarden in de weergave zijn’ gebruiken

Wanneer de weergave meerdere meetwaarden bevat, voegt Tableau Namen van meetwaarden en Meetwaarden, of gewoon Namen van meetwaarden, automatisch toe wanneer u bepaalde visualisatietypen kiest uit Tonen.

- Als u aangrenzende staven kiest als er meerdere meetwaarden in de weergave zijn, voegt Tableau Meetwaarden en Namen van meetwaarden toe. Uw oorspronkelijke weergave kan bijvoorbeeld lijnen gebruiken om Verkoop en Winst na verloop van tijd weer te geven:
    
    ![Twee meetwaarden in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv3.png)
- Als u aangrenzende lijnen kiest in Tonen, wordt de weergave bijgewerkt om Namen van meetwaarden en Meetwaarden op te nemen:

![Het veld Meetwaarden in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv4.png)

- Als u in Tonen aangrenzende cirkels kiest als er meerdere meetwaarden in de weergave zijn, voegt Tableau Meetwaarden en Namen van meetwaarden toe.
    
    ![Het veld Meetwaarden in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv5.png)
- Als u dubbele lijnen kiest in Tonen als er meerdere metingen in de weergave zijn, voegt Tableau Namen van meetwaarden toe, maar niet Meetwaarden:
    
    ![Twee meetwaarden in de container Rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/mnmv6.png)
    
    Dit is vergelijkbaar met het mengen van assen, behalve dat Tableau afzonderlijke waardebereiken gebruikt (één aan de linkerkant van de weergave en één aan de rechterkant) om de lijnen zo goed mogelijk uit te lijnen. Bij gemengde assen gebruikt Tableau één waardebereik en kunnen de lijnen wel of niet goed uitgelijnd zijn.

## Hoe namen en waarden van meetwaarden werken met legenda's per meetwaarde

Wanneer Meetwaarden en Namen van meetwaarden zich in de weergave bevinden, kunt u de data voor elke afzonderlijke meetwaarde een kleurcode geven. Zie [Meetwaarden en kleurlegenda's](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#LegendsPerMeasure) voor details.