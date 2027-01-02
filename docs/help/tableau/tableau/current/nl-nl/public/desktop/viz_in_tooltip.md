---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5016275e498ff53589266fa516093a545f0e16b4d3dce83bcf5397fdc28c59c8
title: Weergaven maken voor Knopinfo (Knopinfo-visualisatie)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viz_in_tooltip.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viz_in_tooltip.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41f3e9692bdcfd4956a8430b1e8d29182efccb19cad1ee1530e52d4d05d163ff
description: Embed a visualization within a tooltip using Viz in Tooltip.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven maken in Knopinfo (visualisatie in Knopinfo)

Terwijl u weergaven maakt en zoekt naar manieren om meer details over data aan uw doelgroep te onthullen, kunt u visualisaties in knopinfo insluiten (ook wel "Knopinfo-visualisatie" genoemd).

![Wanneer u met de muis over een markering in een staafdiagram beweegt, wordt in de knopinfo een tabel weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ViT-basic.png)

Wanneer een gebruiker met de muis over een markering beweegt, worden in de knopinfo relevante data en details uit een andere visualisatie weergegeven die op die markering zijn gefilterd.

U kunt gerelateerde visualisaties tonen in knopinfo, zodat uw doelgroep op een ander of dieper niveau met de data kan omgaan. Zo blijft iedereen binnen de huidige context en wordt de beschikbare ruimte voor de huidige weergave optimaal benut.

**Bekijk een video**: Voor geavanceerde tips, bekijkt u [Volgende niveau Knopinfo-visualisatie](https://youtu.be/0V6PvROxv3s), een gratis videopresentatie van 55 minuten.  
  
Zie [Knopinfo opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_titlecaption.htm#Format_tooltips) voor informatie over het bewerken van gewone knopinfo.

## Algemene stappen om een Knopinfo-visualisatie te maken

1. Maak een visualisatie in het _bron_werkblad in Tableau.
2. Maak een visualisatie in een _doel_werkbladweergave om te dienen als de Knopinfo-visualisatie. Geef het werkblad een naam waarmee u het in de Knopinfo-visualisatie kunt herkennen.
3. Klik in het bronwerkblad op Knopinfo op de kaart Markeringen. Voeg in de Knopinfo-editor een verwijzing in naar het doelwerkblad Knopinfo-visualisatie. Zie [Een Knopinfo-visualisatie configureren](#ConfigureViT) voor meer informatie.
4. **Optioneel**: Verberg het doelblad voor de Knopinfo-visualisatie. Zie [Weergaven maken in Knopinfo (visualisatie in Knopinfo)](#hidesheet) voor meer informatie.
5. Test de resulterende Knopinfo-visualisatie door met de muis over verschillende markeringen in de bronwerkbladweergave te bewegen. Als de Knopinfo-visualisatie te groot is voor het Knopinfo-venster, past u de hoogte en breedte van de doelwerkbladvisualisatie aan. U kunt ook overwegen om de structuur en details in de doelvisualisatie te vereenvoudigen. Zie [Het formaat van de Knopinfo-visualisatie wijzigen](#Size) voor meer informatie.

**Opmerkingen**:

Standaard wordt de Knopinfo-visualisatie gefilterd op _Alle velden_. Wijzig het detailniveau voor de Knopinfo-visualisatie door een filter te definiëren op _Geselecteerde velden_. Zie [Het filter voor de Knopinfo-visualisatie wijzigen](#Filters) voor meer informatie.

In Tableau versie 2023.3 en hoger is Knopinfo-visualisatie niet beschikbaar voor totalen en eindtotalen.

**Opmerkingen**: Standaard wordt de Knopinfo-visualisatie gefilterd op _Alle velden_. Wijzig het detailniveau voor de Knopinfo-visualisatie door een filter te definiëren op _Geselecteerde velden_. Zie [Het filter voor de Knopinfo-visualisatie wijzigen](#Filters) voor meer informatie.  
  
In Tableau versie 2023.3 en hoger is Knopinfo-visualisatie niet beschikbaar voor totalen en eindtotalen.

## Een Knopinfo-visualisatie configureren

U hebt een _bron_werkblad-visualisatie en een _doel_werkblad-visualisatie nodig om een Knopinfo-visualisatie te maken.

In deze stappen wordt gebruikgemaakt van het voorbeeld van een bronweergave, een kaart met de verkoopwinsten per staat en een doelblad met een grafiek die de winsten per productsubcategorie weergeeft.

### De bron- en doelvisualisaties in een werkblad maken

1. Bepaal in Tableau welk werkblad u als bronvisualisatie wilt gebruiken. Of maak een nieuwe visualisatie op een nieuw werkblad. Dit is uw bronweergave.
2. Maak een nieuw werkblad dat als doelvisualisatie dient.
    
    Beperk het aantal filters dat u in de doelweergave gebruikt tot een minimum.
3. Geef de doelweergave een naam, zodat u deze in een lijst met andere bladen kunt herkennen.

### Een verwijzing naar het doelwerkblad in de knopinfo van het bronwerkblad invoegen

1. Klik in het bronblad op de knop Knopinfo op de kaart Markeringen om de Knopinfo-editor te openen.
    
    ![Het venster Knopinfo bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-tooltipeditor-novit.png)
2. Klik op het menu Invoegen in de Knopinfo-editor. Selecteer in het menu Invoegen de optie Bladen en selecteer vervolgens een doelblad.
    
    Bijvoorbeeld:
    
    ![Het menu Invoegen met de optie Bladen, waarmee u een doelblad kunt selecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-insert-targetsheet.png)
    
    De markering voor de Knopinfo-visualisatie wordt automatisch toegevoegd. (In dit voorbeeld zijn de oorspronkelijke velden voor markering verwijderd.)
    
    ![De opmaak voor een visualisatie in knopinfo.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-targetsheetmarkup-default.png)
    
    _Voorbeeld van automatisch gegenereerde markering voor Knopinfo-visualisatie_
    
    Dit is de resulterende markering voor dit voorbeeld:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="300" filter="<All Fields>">`
    
    Standaard wordt de Knopinfo-visualisatie gefilterd op Alle velden (gefilterd op alle mogelijke velden en op het meest specifieke detailniveau).
    
    Klik op OK.
3. Ga terug naar het bronblad en test de Knopinfo-visualisatie. Beweeg de muis over de verschillende markeringen om de resulterende Knopinfo-visualisatie te bekijken. Pas indien nodig de doelweergave aan om de Knopinfo-visualisatie te verbeteren.
    
    ![Een visualisatie in knopinfo vóór wijzigen van het formaat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-sourcesheet-test.png)
    
    De Knopinfo-visualisatie in dit voorbeeld toont een bericht dat aangeeft dat sommige data in de doelweergave niet worden getoond. Als u dit bericht ziet, kunt u de hoogte- en breedte-instellingen in de parameters voor de Knopinfo-visualisatie aanpassen om de weergave groter te maken.

## Het formaat van de Knopinfo-visualisatie wijzigen

U kunt de waarden `maxwidth` en `maxheight` handmatig wijzigen om de grootte van de Knopinfo-visualisatie aan te passen. De standaardgrootte is 300 bij 300 pixels. Om het formaat te wijzigen, vervangt u handmatig `"300"` door een andere waarde. Als u een waarde groter dan 600 pixels wilt instellen, moet u wellicht opnieuw overwegen of de doelweergave wel een goede kandidaat is voor Knopinfo-visualisatie.

1. Klik in het bronblad op de knop Knopinfo op de kaart Markeringen om de Knopinfo-editor te openen.
2. Selecteer de numerieke waarde voor `maxwidth` en `maxheight` en typ een andere waarde om deze te vervangen. Bijvoorbeeld:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="500" maxheight="500" filter="<All Fields>">`
3. Klik op OK
    
    ![Een visualisatie in Knopinfo na het wijzigen van het formaat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-resized.png)
    
    Voorbeeld van een Knopinfo-visualisatie ingesteld op 500 pixels breedte en hoogte. De auteur heeft ook meer ruimte gecreëerd voor de koptekst in de doelwerkbladweergave.

## Het filter voor de Knopinfo-visualisatie wijzigen

Standaard wordt de Knopinfo-visualisatie gefilterd op _Alle velden_. Dit betekent dat de weergave wordt gefilterd op alle dimensies in de huidige weergave (met uitzondering van velden in de container Filters), op het meest specifieke detailniveau.

U kunt het detailniveau voor Knopinfo-visualisatie wijzigen door een filter te definiëren voor geselecteerde velden, vergelijkbaar met het filteren op Geselecteerde velden in Filteracties.

1. Klik in het bronblad op de knop Knopinfo op de kaart Markeringen om de Knopinfo-editor te openen.
2. Plaats uw cursor binnen de filterwaarde (`filter="<_place cursor here_>"`) en klik vervolgens op het menu Invoegen om een beschikbaar veld te selecteren. U kunt de waarde <_All Fields_\> ook handmatig vervangen door de naam van een veld in de weergave. Bijvoorbeeld:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<State>">`
    
    U kunt ook meer dan één geselecteerd veld filteren door de veldnamen met een komma te scheiden. Bijvoorbeeld:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<Country>,<State>">`
    
    Als u op datumniveau wilt filteren, moet u de tekenreeks die het datumniveau specificeert, opnemen in de veldnaam. Bijvoorbeeld:
    
    `<Sheet name="Tooltip: Profit by Month" maxwidth="300" maxheight="300" filter="<MONTH(Order Date)>">`
    
    **Opmerking**: Het datumfilter in het script voor Knopinfo-visualisatie moet exact overeenkomen met het datumniveau van het veld in de weergave.

## Een werkblad voor Knopinfo-visualisatie verbergen of tonen

U kunt een werkblad dat voor Knopinfo-visualisatie wordt gebruikt, verbergen en tonen, met opties die vergelijkbaar zijn met die voor dashboards en verhalen.

### Een werkblad voor Knopinfo-visualisatie verbergen

**Opmerking**: Als het bronblad verborgen is voor een dashboard, moet u het werkblad eerst zichtbaar maken op het dashboard om er toegang toe te krijgen. Zie [Bladen beheren in dashboards en verhalen](https://help.tableau.com/current/public/desktop/nl-nl/environ_workbooksandsheets_sheets_hideshow.htm) voor meer informatie.

Als u een werkblad voor Knopinfo-visualisatie wilt verbergen, selecteert u Verbergen op het tabblad voor het doelwerkblad van Knopinfo-visualisatie.

![Werkblad verbergen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/hide-vit-sheet.gif)

### Een werkblad voor Knopinfo-visualisatie tonen

Om een werkblad voor Knopinfo-visualisatie te tonen, selecteert u op het tabblad voor het bronwerkblad Alle bladen zichtbaar maken.

![Een verborgen werkblad zichtbaar maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/show-vit-sheet.gif)

## Voorbeelden van Knopinfo-visualisatie

Wanneer u een Knopinfo-visualisatie maakt, kunnen gebruikers met de muis over een markering bewegen om details op aanvraag te bekijken, binnen de context van de oorspronkelijke weergave. Een Knopinfo-visualisatie is een statische afbeelding van data uit een andere weergave die relevant zijn voor een markering in de huidige weergave. Door de muisaanwijzer over de markering te bewegen of deze te selecteren, worden data van een ander blad, gefilterd voor die markering, in de knopinfo weergegeven.

**Bekijk een video**: Voor meer voorbeelden en gerelateerde concepten, bekijkt u [Volgende niveau Knopinfo-visualisatie](https://youtu.be/0V6PvROxv3s), een gratis videopresentatie van 55 minuten.  

Gebruik Knopinfo-visualisatie om het volgende weer te geven:

- Data op een ander detailniveau
    
    ![Wanneer u met de muis over een markering in een staafdiagram beweegt, wordt in de knopinfo een tabel weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ViT-basic.png)
- Verschillende, maar relevante data
    
    ![In een visualisatie in knopinfo wordt een ander diagram weergegeven wanneer u de muisaanwijzer op een markering in een staafdiagram plaatst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-contextfilter.png)
- Hoe de waarde van een markering in de loop van de tijd verandert
    
    ![Wanneer u met de muis over een markering in een staafdiagram beweegt, wordt in de knopinfo een lijndiagram weergegeven om de verandering in de loop van de tijd weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-currentperiodtrendovertime.png)
- Meerdere visualisaties in één knopinfo
    
    ![Wanneer u met de muis over een markering in een staafdiagram beweegt, worden in de knopinfo een lijndiagram en een staafdiagram weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-multipleviewsintooltip.png)
- Een legenda voor de hoofdweergave
    
    ![Een visualisatie in knopinfo toont een legenda voor de hoofdweergave.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/vit-legend.png)

Wanneer u gerelateerde weergaven in de knopinfo toont, kunt u uw doelgroep helpen om op een dieper niveau met de data om te gaan, terwijl u tegelijkertijd de beschikbare ruimte voor de huidige weergave optimaal benut.

## Tips en opmerkingen over het gebruik en de configuratie van Knopinfo-visualisatie

- U kunt werkbladen gebruiken om een ​​Knopinfo-visualisatie te maken, maar u kunt geen dashboards of verhalen gebruiken om een ​​Knopinfo-visualisatie te maken.
- Een Knopinfo-visualisatie is een statische afbeelding van een doelweergave en niet een interactief blad. Een Knopinfo-visualisatie kan geen eigen Knopinfo-visualisatie hebben.
- U hebt een _bron_werkblad-visualisatie en een _doel_werkblad-visualisatie nodig om een Knopinfo-visualisatie te maken. U moet een doelweergave maken om deze beschikbaar te maken in de Knopinfo-editor.
- Gebruik een standaardschema voor naamgeving voor de doelbladen die u in de knopinfo wilt weergeven, zoals Knopinfo: _Naam van weergave_. Door een standaardschema voor naamgeving te gebruiken, kunt u gemakkelijker bijhouden welke weergaven u in de knopinfo gebruikt.
- Houd voor de doelweergave rekening met het formaat van de weergavedata en hoe de weergave eruitziet in de knopinfo. U kunt het formaat van de Knopinfo-visualisatie opgeven wanneer u deze configureert, maar u moet dan wel controleren hoe deze wordt weergegeven en mogelijk aanpassingen maken in de weergave voordat u deze publiceert.
    
    Onthoud dat de doelweergave wordt weergegeven in de context van de bronweergave. Door de doelvisualisatie eenvoudig te houden, kunt u de prestaties verbeteren en de cognitieve belasting verminderen.
- Als u op "Laten zien" klikt in het bronblad en de weergavestructuur verandert, worden alle bewerkingen van de knopinfo opnieuw ingesteld, inclusief verwijzingen in de Knopinfo-visualisatie. U moet de Knopinfo-visualisatie opnieuw configureren.
- Er kan naar één doelblad tegelijk worden verwezen door één bronblad van de Knopinfo-visualisatie, omdat filters direct worden toegepast op het blad waarnaar wordt verwezen. Wanneer een blad al als doelblad in een knopinfo wordt gebruikt, is het niet langer beschikbaar voor selectie in de Knopinfo-editor.
- Standaard wordt Knopinfo-visualisatie gefilterd op _Alle velden_, waarbij alle velden in de weergave (op het meest specifieke detailniveau) in aanmerking worden genomen bij het identificeren van overeenkomende records. U kunt het detailniveau voor Knopinfo-visualisatie wijzigen door een filter te definiëren voor _Geselecteerde velden_, vergelijkbaar met het filteren op **Geselecteerde velden** in Filteracties. Zie [Geavanceerde highlightacties maken](https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_advanced.htm) voor gerelateerde details.
    
    Filteren op _Geselecteerde velden_ werkt niet voor verschillende databronnen. Als de bron- en doelweergaven verschillende databronnen gebruiken, worden bij het filteren op _Alle velden_ automatisch de gemeenschappelijke velden gedetecteerd (als ze dezelfde alias delen) en wordt hierop gefilterd. Filteren op _Geselecteerde velden_ werkt echter niet.