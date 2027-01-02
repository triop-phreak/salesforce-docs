---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e622196ed68c75db94435e9d64371466483f1693d36ddcb5284947b630070fb2
title: Standaardinstellingen van velden bewerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8075bae7aeb601708535eadbdcf3e4170f338660a5ab500104fd17f6c3ebb690
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Standaardinstellingen van velden bewerken

Wanneer u velden naar containers sleept, wordt de data in de weergave weergegeven als markeringen. De velden en hun markeringen worden in eerste instantie weergegeven op basis van hun standaardinstellingen. U kunt deze standaardinstellingen beheren door op de vervolgkeuzepijl in een veld te klikken.

Het menu Standaardeigenschappen bevat standaardinstellingen voor aggregatie, opmerkingen, getalopmaak, kleur, vorm en totalen (gebaseerd op het type veld).

## De standaardaggregatie voor een meetwaarde instellen

U kunt voor elke meetwaarde een standaardaggregatie opgeven. De standaardaggregatie wordt automatisch gebruikt wanneer de meetwaarde voor het eerst wordt opgeteld in de weergave.

1. Klik met de rechtermuisknop (Control + klik op een Mac) op een meetwaarde in het deelvenster Data en selecteer Standaardeigenschappen > Aggregatie.
2. Selecteer een aggregatie in de lijst Aggregatie.
    
    ![In een vervolgkeuzemenu worden opties voor data-aggregatie weergegeven, zoals gemiddelde, som en aantal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/default_aggregation1.png)
    
    U kunt kiezen uit verschillende aggregaties, ongeacht of u de aggregatie opgeeft voor een veld in een container of de standaardaggregatie in het deelvenster Data. Zie [Data-aggregatie in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_aggregation.htm) voor meer informatie over elk type aggregatie.

## Standaardopmerkingen toevoegen voor specifieke velden

Velden kunnen opmerkingen bevatten waarin ze worden beschreven. De opmerkingen worden weergegeven in de knopinfo in het deelvenster Data en in het dialoogvenster Berekende velden. Veldopmerkingen zijn een goede manier om meer context te bieden bij de data in uw databron. Opmerkingen zijn vooral handig als u een werkmap samenstelt die anderen kunnen gebruiken.

### Om een standaardopmerking voor een veld toe te voegen

1. Klik met de rechtermuisknop (Control + klik op een Mac) in een veld in het deelvenster Data en selecteer Standaardeigenschappen > Opmerking.
2. Plaats een opmerking in het volgende dialoogvenster. Opmerkingen ondersteunen RTF-tekst die in de knopinfo wordt weergegeven.
    
    ![Venster Opmerkingen bewerken voor de klantnaam, met een bewerkbaar tekstveld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/comment2.png)
3. Klik op OK als u klaar bent.
    
    Wanneer u nu de cursor over het veld in het deelvenster Data beweegt, ziet u de opmerking.
    
    ![De cursor beweegt over de pil met de naam van de klant en de volgende opmerking wordt weergegeven: de naam van de klant.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/comment3.png)

Er zijn diverse functies die een aanvulling kunnen vormen op de opmerking bij een veld, zoals informatie over relaties en tabelberekeningen. Al deze informatie wordt gecombineerd tot enkelvoudige knopinfo.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/unified_tooltip.png "Knopinfo voor een veld met informatie over relaties, tabelberekeningen en een gebruikersopmerking")

## De standaardgetalopmaak instellen

U kunt de standaard getalopmaak voor datum- en getalvelden instellen. Het kan bijvoorbeeld zijn dat u de verkoopwaarden altijd als valuta wilt weergeven met het Amerikaanse dollarteken en twee decimalen. Of misschien wilt u Korting altijd als percentage weergeven.

Om standaardopmaken in te stellen, klikt u met de rechtermuisknop (Control en klik op Mac) op een datum- of getalveld en selecteert u Datumopmaak of Getalopmaak in het menu Standaardeigenschappen. Er wordt een dialoogvenster geopend waarin u een standaardindeling kunt opgeven.

![De standaardeigenschappen van een veld wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/field_defaultnumberformat.gif)

## De standaardkleur instellen

Wanneer u een dimensie gebruikt om de weergave met kleuren te coderen, worden standaardkleuren toegewezen aan de veldwaarden. Kleurcoderingen worden gedeeld over meerdere werkbladen die dezelfde databron gebruiken. Zo kunt u consistente weergaven van uw data maken. Als u de westelijke regio bijvoorbeeld als groen definieert, zal deze automatisch groen zijn in alle andere weergaven in de werkmap. Om de standaard kleurcoderingen voor een veld in te stellen, klikt u met de rechtermuisknop (Control en klik op Mac) op het veld in het deelvenster Data en selecteert u Standaardeigenschappen > Kleur.

Zie [Kleurpaletten en -effecten](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor informatie over kleureigenschappen en hoe u kleuren in Tableau kunt configureren en aanpassen.

## De standaardvorm instellen

Wanneer u een vorm gebruikt om de weergave met kleuren te coderen, worden standaardvormen toegewezen aan de veldwaarden. Vormcoderingen worden gedeeld over meerdere werkbladen die dezelfde databron gebruiken. Zo kunt u consistente weergaven van uw data maken. Als u bijvoorbeeld definieert dat meubelproducten met een vierkante markering worden weergegeven, wordt dit in alle andere weergaven in de werkmap automatisch gewijzigd in een vierkante markering.

Als u de standaard vormcoderingen voor een veld wilt instellen, klikt u met de rechtermuisknop (Control en klik op Mac) op het veld in het deelvenster Data en selecteert u Standaardeigenschappen > Vorm.

## De standaard sorteervolgorde instellen voor de waarden binnen een categorisch veld

U kunt een standaard sorteervolgorde instellen voor de waarden binnen een categorisch veld. Zo worden de waarden telkens correct gesorteerd wanneer u het veld in de weergave gebruikt. Stel dat u bijvoorbeeld een veld Orderprioriteit hebt dat de waarden Hoog, Gemiddeld en Laag bevat. Wanneer u deze in de weergave plaatst, worden ze standaard weergegeven als Hoog, Laag, Gemiddeld omdat ze in alfabetische volgorde worden weergegeven. U kunt dan een standaardsortering instellen, zodat deze waarden altijd correct worden weergegeven.

Om de standaard sorteervolgorde in te stellen, klikt u met de rechtermuisknop (Control en klik op een Mac) op een dimensie en selecteert u Standaardeigenschappen > Sorteren. Gebruik vervolgens het dialoogvenster Sorteren om een sorteervolgorde op te geven.

**Opmerking:** de standaard sorteervolgorde bepaalt ook hoe veldwaarden in een filter in de weergave worden weergegeven.

## Andere artikelen in deze sectie