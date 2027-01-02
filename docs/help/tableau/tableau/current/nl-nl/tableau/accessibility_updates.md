---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6fe0742410aa9b968ce9ea9da9eb8a2325eb4703101b98e890aa5874b15a286
title: Verbeteringen in de toegankelijkheid die per release zijn toegevoegd
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/nl-nl/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b0cbf7b47bb53947ae5afeed1ffe2e3115fbafa5406aeb025e3842c5dbc5290
description: "Opmerking: gebruik de Tableau Release Navigator om alle functies te zien die door Tableau per release zijn toegevoegd"
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbeteringen in de toegankelijkheid die per release zijn toegevoegd

> [!TIP]
> 
> **Opmerking**: gebruik de [Tableau Release Navigator](https://help.tableau.com/current/tableau/nl-nl/whatsnew_all.htm) om alle functies te zien die door Tableau per release zijn toegevoegd.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2026.3

### Uitbreiding Viewer-gestuurde thema's

Viewer-gestuurde thema's worden uitgebreid met visualisaties.Viewers kunnen kiezen tussen een lichte en donkere modus, waarbij visualisaties zich automatisch aanpassen aan de versie voor de donkere modus van de door de auteur gekozen kleuren.

### Toegankelijke dashboards maken

Auteurs kunnen nu door containers navigeren en canvaselementen positioneren met behulp van een nieuw alfanumeriek raster dat is ontworpen voor ondersteunende technologie.Met deze update kunnen gebruikers van schermlezers de ruimtelijke lay-out begrijpen en wijzigingen op het canvas in realtime bijhouden.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2026.2

### Viewer-gestuurde thema's

Klanten kunnen selecteren of de weergaveportal van Tableau in de donkere of lichte modus wordt getoond.Dit eerste releasepunt is alleen van toepassing op de werkbalk en navigatiegebieden.

### Uitbreiding van toegankelijkheid voor het maken van visualisaties

Bij het maken van visualisaties kunnen auteurs een contextmenu voor elk item in het deelvenster voor het maken van dashboards gebruiken om items zonder muis naar het canvas te verplaatsen.Deze update voegt ondersteuning toe voor extra neerzetdoelen op het dashboardcanvas.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2026.1

### Toegankelijke visualisatie ontwerpen

Auteurs kunnen nu webgebaseerde visualisaties maken en velden rangschikken met alleen een toetsenbord en een schermlezer.Deze update zorgt voor een consistente toegankelijkheidservaring voor onze klanten, doordat gebruikers inzichten kunnen genereren zonder de muis te hoeven gebruiken.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2025.3

### Alternatieve tekst voor filters

Auteurs kunnen mensen die schermlezers gebruiken context geven over wat een filter verandert aan een dashboard of visualisatie.

Alternatieve tekst aan een filter toevoegen:

1. Selecteer Werkblad en vervolgens Toegankelijkheid in de werkbalk.
2. Selecteer het gewenste filter in het vervolgkeuzemenu Alternatieve tekst filteren.
3. Typ de alternatieve tekst in het daarvoor bestemde vak.
4. Selecteer OK.

### Selectie van aankondiging schermlezer

Tableau Cloud-, Tableau Server- en Tableau Public-auteurs kunnen nu aanpassen hoe ondersteunende technologie markeringen in een visualisatie aankondigt.Ze kunnen ervoor kiezen om voor deze aankondigingen de metadata of de knopinfo voor markeringen te gebruiken.Standaard verkondigen schermlezers de metadata van markeringen. We hebben deze beslissing genomen omdat niet alle visualisaties knopinfo bevatten.

Knopinfo selecteren voor markeringen voor schermlezeraankondigingen:

1. Selecteer Werkblad en vervolgens Toegankelijkheid in de werkbalk.
2. Schakel het vakje Knopinfo voor markeringen gebruiken als alternatieve tekst voor markeringen in.
3. Selecteer OK.  
      
    ![Dialoogvenster Toegankelijkheid met toelichtingen voor het toevoegen van alternatieve tekst voor filters (1) en het gebruik van de knopinfo voor markeringen als alternatieve tekst voor markeringen (2).](/tableau/current/nl-nl/tableau/nl-nl/Img/alt_text_for_filters.png)  
    (1) Gebruik alternatieve tekst voor filters.
    
    (2) Wijzig de selectie voor de aankondiging van de schermlezer.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2025.1

### Acties ondernemen in visualisaties

Gebruikers kunnen nu data in de knopinfo bewaren, uitsluiten en sorteren.Ze kunnen ook zonder muis markeringen op een visualisatie selecteren en highlighten.

Doordat er in een visualisatie nu ook zonder muis actie kan worden ondernomen, krijgen meer mensen de mogelijkheid om hun data te verkennen, te begrijpen en er acties op uit te voeren.Met de spatiebalk, Enter-toets en de pijltoetsen kunt u specifieke markeringen behouden, uitsluiten en highlighten.  
  
![Met het toetsenbord navigeert u door een markering, waarbij u ervoor kunt kiezen om alleen een markering te behouden of uit te sluiten.](/tableau/current/nl-nl/tableau/nl-nl/Img/access_actions.png)  
  

### Toegankelijkheid tot datamodel

Met deze update kunnen gebruikers met het toetsenbord navigeren tussen tabellen en gerelateerde velden in het datamodel. Dit kan via de pijltoetsen en de Tab-toets.Een schermlezer leest de informatie van de knopinfo en van de tabellen die u hebt geselecteerd hardop voor.Bij relaties biedt de schermlezer context.De lezer vertelt u naar welke tabellen u moet navigeren, afhankelijk van de tabeloorsprong van de relatie.  
  
![Met behulp van een toetsenbord navigeren door tabellen en velden in een Tableau-relatiedatamodel.](/tableau/current/nl-nl/tableau/nl-nl/Img/access_data_model.png)  
  

### Toegankelijkheidsinstellingen: aanpassen wanneer informatieve waarschuwingen automatisch worden verwijderd

Standaard worden waarschuwingen die niet-kritieke informatie bevatten, na 5 seconden automatisch verwijderd.Met deze update kunt u deze instelling wijzigen, en zo niet-kritieke waarschuwingen langer weergeven of ervoor zorgen dat ze niet automatisch worden verwijderd.  
  
![Toegankelijkheidsinstelling in Tableau Cloud waarmee een gebruiker ervoor kan kiezen om niet-kritieke waarschuwingen niet automatisch te negeren.](/tableau/current/nl-nl/tableau/nl-nl/Img/access_settings.png)  
  

- Om deze instelling te wijzigen gaat u naar Mijn accountinstellingen in Tableau Cloud.
- Selecteer het tabblad Instellingen en ga naar de sectie Toegankelijkheid.
- Selecteer of deselecteer het vakje waarmee niet-kritieke waarschuwingen automatisch worden genegeerd.
- Gebruik de pijltoetsen om de tijd voor het negeren van niet-kritieke waarschuwingen te verlengen of te verkorten.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2024.3

### Navigatie door visualisaties: alle online visualisatietypen

Gebruikers kunnen nu met behulp van een toetsenbord en andere ondersteunende technologieën navigeren door markeringen in alle online visualisatietypen in Tableau Cloud.

Activeer de ervaring door naar een visualisatie te gaan en vervolgens op Enter te drukken.

1. Druk nogmaals op Enter om door de markeringen te navigeren.
2. Gebruik de Pijltoetsen om te navigeren tussen kopteksten, kolommen en rijen.

Als uw visualisatie een dubbele as heeft, of als het een spreidingsdiagram of kaart is, verschijnt er een extra navigatiemogelijkheid.Gebruik de pijltoetsen om de focus naar een groep markeringen te verplaatsen en druk op Enter om door de markeringen in de groep te navigeren.

1. Druk op Esc om de teksttabel te verlaten.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2024.2

### Navigatie door visualisaties: alle lineaire visualisaties

Gebruikers kunnen nu met het toetsenbord navigeren door markeringen in bepaalde visualisaties, waaronder staaf- en lijndiagrammen, combinatiediagrammen, heatmaps enz.Een uitzondering hierop zijn visualisaties van spreidingsdiagrammen en kaarten.Een klant die een schermlezer gebruikt, hoort de informatie bij alle knopinfo.

Lineaire visualisaties volgen een natuurlijke leesvolgorde, zoals een lijndiagram.  
  
![Een lineaire visualisatie van een lijndiagram.](/tableau/current/nl-nl/tableau/nl-nl/Img/linegraph.png)

Niet-lineaire visualisaties volgen geen natuurlijke leesvolgorde, zoals een spreidingsdiagram.  
  
![Een niet-lineaire visualisatie van een spreidingsdiagram.](/tableau/current/nl-nl/tableau/nl-nl/Img/scatterplot.png)  

Activeer de ervaring door naar een teksttabel te gaan.

1. Druk op Enter om toegang te krijgen tot de visualisatie.
2. Druk nogmaals op Enter om door de markeringen te navigeren.
3. Gebruik vervolgens de pijltoetsen om tussen de kolommen, rijen en kopteksten te navigeren.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2024.1

### Navigatie door visualisaties: teksttabellen

Gebruikers kunnen nu alleen een toetsenbord en ondersteunende technologie gebruiken om door markeringen in een teksttabel te navigeren.Een klant die een schermlezer gebruikt, hoort de informatie bij alle knopinfo.

Activeer de ervaring door naar een teksttabel te gaan.

1. Druk op Enter om toegang te krijgen tot de visualisatie.
2. Druk nogmaals op Enter om door de markeringen te navigeren.
3. Gebruik vervolgens de pijltoetsen om tussen de kolommen, rijen en kopteksten te navigeren.

We hebben de ervaring voor Data weergeven bijgewerkt, zodat deze nu kan worden geopend met Shift + Enter.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2023.3

### Bewerkbare alternatieve tekst

Gebruikers hebben nu drie ingangspunten voor het bewerken van alternatieve tekst (alt-tekst) in Tableau Cloud en Server:een visualisatiecontextmenu op een dashboard, en het werkblad en de Datagids.  
  
![Een visualisatiecontextmenu dat toegankelijk is via een dashboard wanneer het menu-item Toegankelijkheid is geselecteerd.](/tableau/current/nl-nl/tableau/nl-nl/Img/accessibility_dashboardcontext.png)

Deze functie is nu beschikbaar in Tableau Desktop, inclusief de drie ingangspunten.

Alt-tekst heeft alleen invloed op visualisaties die online worden weergegeven.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2023.2

### Verbeteringen in de kaarttoegankelijkheid

We hebben de metadata van de inhoud verplaatst naar een pop-overwidget, zodat deze gemakkelijker te vinden zijn.We hebben ook volledige toetsenbordnavigatie (inclusief selectie- en batch-acties) toegevoegd aan de rasterweergave.Deze acties zijn nu beschikbaar in de mobiele browser.We hebben de focusindicator aangepast, zodat klanten met vertrouwen door de content kunnen navigeren.

### Bewerkbare alternatieve tekst

Gebruikers kunnen nu de automatisch gegenereerde alternatieve tekst (alt-tekst) in Tableau Cloud en Server bewerken.Dit kunnen ze doen via de Datagids en het menu Werkblad.  
  
![Het dialoogvenster Alternatieve tekst bewerken is toegankelijk via de Datagids.](/tableau/current/nl-nl/tableau/nl-nl/Img/accessibility_alttext.png)

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2023.1

### Automatisch gegenereerde alternatieve tekst

Visualisaties bevatten nu automatisch gegenereerde alternatieve tekst voor klanten die schermlezers gebruiken.De alternatieve tekst wordt gegenereerd op basis van een formule met daarin de titel, het visualisatietype en informatie over de kolommen en rijen.

### Linkerfunctienavigatie

We hebben de duplicatie van labels verwijderd en context toegevoegd.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2022.4

### Links naar voorbeelden van kaarten

We hebben complexe URL's op miniatuurkaarten vervangen door de naam van de inhoud.In plaats van dat een schermlezer bijvoorbeeld 'https://help.tableau.com/current/pro/desktop/nl-nl/accessibility\_dashboards.htm' voorleest, leest deze nu 'Toegankelijke dashboards maken' voor.

## Verbeteringen in de toegankelijkheid die zijn toegevoegd in Tableau 2021.3

### Volgorde toetsenbordnavigatie

We hebben de standaardnavigatie voor visualisaties bijgewerkt, zodat deze doorgaans van links naar rechts en van boven naar beneden loopt.We hebben ook een proces voor het handmatig bijwerken van de tabvolgorde toegevoegd.Raadpleeg dit Help-document voor instructies.

### Kleurenpaletten met een hoog contrast

We hebben kleurenpaletten met een hoog contrast toegevoegd voor visualisaties.  
  
![Het dialoogvenster Kleuren bewerken met het palet Kleurenblind geselecteerd.](/tableau/current/nl-nl/tableau/nl-nl/Img/access_colorblindpalette.png)