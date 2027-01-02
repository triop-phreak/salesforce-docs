---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 421bc445284af4d57aaa5a569d2d9f6bfa53eb736c3db024754a04a479636d1a
title: Mapbox-kaarten gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d0344b14f85499f073728f720fb89f35f45210adc99582547906cafe2083481
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Mapbox-kaarten gebruiken

Als u toegang hebt tot Mapbox-kaarten, kunt u deze toevoegen aan uw werkmappen of gebruiken om kaartweergaven te maken in Tableau Desktop. Zie [Ondersteunde kaartdata](https://www.tableau.com/nl-nl/mapdata) voor een lijst met beschikbare landspecifieke data.

Wanneer u een weergave publiceert die Mapbox-kaarten gebruikt voor Tableau Server, Tableau Cloud of Tableau Public, kan uw publiek uw data en uw Mapbox-kaart bekijken zonder een Mapbox-account.

Vanaf Tableau Desktop 2019.2 zijn de Mapbox-stijlen Straten, Outdoors en Satelliet standaard beschikbaar in Tableau in het deelvenster Kaartlagen. Zie [De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm) voor meer informatie over kaartstijlen en kaartlagen.

## Een Mapbox-kaart toevoegen aan uw werkmap

In Tableau Desktop kunt u een Mapbox-kaart aan uw werkmap toevoegen en deze als achtergrondkaart gebruiken.

Nadat u een Mapbox-kaart aan uw werkmap hebt toegevoegd, wordt de kaart bij de werkmap opgeslagen en is deze beschikbaar voor iedereen met wie u de werkmap deelt. U kunt een Mapbox-kaart ook opslaan als een Tableau Map Source-bestand (.tms). Dit bestand kunt u delen met andere gebruikers, zodat ze er snel verbinding mee kunnen maken en het in hun eigen werkmappen kunnen gebruiken. Zie [Een kaartbron opslaan](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_export.htm) voor meer informatie. Om een Mapbox-kaart toe te voegen:

1. Selecteer in Tableau Desktop Kaart > Achtergrondkaarten > Mapbox-kaart toevoegen.
2. Voeg in het dialoogvenster Mapbox-kaart toevoegen het volgende toe:
    
    - Stijlnaam: voer een naam in voor de Mapbox-kaart. Deze naam kan elke gewenste naam zijn en wordt weergegeven in het menu Achtergrondkaarten nadat u de kaart hebt toegevoegd.
    - URL: voer een URL voor de stijl in voor de Mapbox-kaart die u wilt toevoegen.
        
        Deze URL bevat de stijl-ID voor uw Mapbox-kaart, uw toegangstoken en uw gebruikersnaam. Het zou er ongeveer zo uit kunnen zien:
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![Het dialoogvenster Mapbox-kaart toevoegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_mapbox4.png)
    
    Zie de delen [Toegangstokens](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes)[, Kaarten](https://docs.mapbox.com/api/maps/) en [Stijlen](https://docs.mapbox.com/api/maps/styles/) van de Mapbox API Help voor meer informatie over een van de bovenstaande items.
3. Wanneer u klaar bent, klikt u op OK om het dialoogvenster Mapbox-kaart toevoegen te sluiten. Klik vervolgens op Sluiten om terug te keren naar de weergave.

## Een kaartweergave maken met een Mapbox-kaart

Om een kaartweergave te maken met een Mapbox-kaart, selecteert u Kaart \> Achtergrondkaarten en vervolgens de Mapbox-kaart die u wilt gebruiken. Bouw vervolgens de kaartweergave. Zie [Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm) voor meer informatie.

![Het kaartmenu is uitgebreid met 'achtergrondkaarten' en 'uw mapbox-kaart' geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_mapbox3.png)

Zorg er bij het maken van aangepaste kaarten in Mapbox Studio voor dat uw kaart de Mercatorprojectie gebruikt. Tableau gebruikt deze projectie om ervoor te zorgen dat uw datapunten correct worden uitgelijnd met de achtergrondkaart. Om te kijken hoe u de projectie van uw kaart kunt aanpassen, raadpleegt u

[De projectie van de kaart aanpassen](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5) op de documentatiesite van Mapbox.

### Kaartlagen toevoegen aan of verwijderen uit de weergave

Wanneer u een Mapbox Studio-kaart aan Tableau toevoegt, worden alle lagen van de kaart ook toegevoegd. Laaggroepen en enkele lagen worden in Mapbox Studio weergegeven als afzonderlijke lagen in het deelvenster Kaartlagen in Tableau en behouden de laagconfiguratie die is ingesteld in Mapbox Studio.

Als een laaggroep in Mapbox Studio sublagen bevat die zijn uitgeschakeld, worden deze sublagen ook uitgeschakeld wanneer de kaart aan Tableau wordt toegevoegd. De laaggroep wordt dan weergegeven als één laag in het deelvenster Kaartlagen. Als de laaggroep in Tableau wordt uitgeschakeld en vervolgens weer wordt ingeschakeld, worden alle sublagen van die laaggroep ingeschakeld.

Kaartlagen verschillen van datalagen in Tableau. In Tableau zijn datalagen vooraf gemaakte tegels met demografische informatie op verschillende niveaus, zoals Staat en Bestuurlijk gebied. Datalagen en Mapbox fungeren onafhankelijk van elkaar in Tableau. Zie [De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm) voor meer informatie over hoe datalagen werken.

**Opmerking:** wanneer u een aangepaste kaart toevoegt vanuit Mapbox Studio, importeert Tableau de data voor elke laag. Zelfs als de laag is uitgeschakeld. De prestaties van uw kaart kunnen worden beïnvloed als deze veel lagen en sublagen bevat. Om prestaties te verbeteren, kunt u lagen en sublagen toevoegen aan of verwijderen uit Mapbox Studio voordat u uw kaart toevoegt aan Tableau.

## Zie ook:

[WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm)

[Een kaartbron opslaan](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_export.htm)

[Een kaartbron importeren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_import.htm)

[Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm)

[De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm)