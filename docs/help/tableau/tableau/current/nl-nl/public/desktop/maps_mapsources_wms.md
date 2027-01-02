---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26770f5a2b4a329550fef17c4e1819551a996180f8177dce1cbd6e0c05ad79d3
title: WMS-servers (Web Map Service) gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e9b667d16b95ae15faa6a122efcdab811986b0833621335e29cbfc4e49bcd95
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# WMS-servers (Web Map Service) gebruiken

In Tableau Desktop kunt u verbinding maken met kaartservers via het protocol Web Map Service (WMS). WMS is een standaardprotocol voor het opvragen en ontvangen van geografisch gerefereerde beelden.

U kunt verbinding maken met elke WMS-server die de standaarden WMS 1.0.0, 1.1.0 of 1.1.1 ondersteunt.

## Verbinding maken met een WMS-server

1. Selecteer in Tableau Desktop Kaart > Achtergrondkaarten >WMS-servers.
2. Typ in het dialoogvenster WMS-servers toevoegen de URL voor de server waarmee u verbinding wilt maken in Tableau en klik vervolgens op OK.

![Het dialoogvenster WMS-servers toevoegen met een leeg veld voor de server-URL.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_wms1.png)

U kunt zoveel kaartservers aan een werkmap toevoegen als u wilt. Elke WMS-server die u toevoegt, wordt weergegeven als een achtergrondkaart in het menu **Achtergrondkaarten**.

### Een WMS-server opslaan als een Tableau-kaartbron

Nadat u een WMS-server aan uw werkmap hebt toegevoegd, wordt deze samen met de werkmap opgeslagen en is deze beschikbaar voor iedereen met wie u de werkmap deelt. U kunt een WMS-server ook opslaan als een Tableau Map Source-bestand (.tms). Dit bestand kunt u delen met andere gebruikers, zodat ze er snel verbinding mee kunnen maken en het in hun eigen werkmappen kunnen gebruiken.

Zie [Een kaartbron opslaan](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_export.htm) voor meer informatie over het opslaan van een kaart als Tableau-kaartbron.

## Een WMS-achtergrondkaart gebruiken

Nadat u verbinding hebt gemaakt met een WMS-server, kunt u een kaartweergave maken met de WMS-achtergrondkaart die Tableau maakt.

**Een kaartweergave maken met een WMS-server:**

1. Selecteer in Tableau Desktop Kaart \> Achtergrondkaarten en vervolgens een WMS-achtergrondkaart die u in de weergave wilt gebruiken.
    
    ![Kaartmenu uitgevouwen met achtergrondkaarten en GeoServer Web Map Service geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_wms4.png)
2. Voeg een geografisch veld toe aan de weergave.
    
    Zie [Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm) voor meer informatie.
    
    ![Twee geografische velden (land en staat) toegevoegd aan een weergave van een kaart van de VS.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_wms5.png)
3. Selecteer Kaart \> Kaartlagen en vervolgens de kaartlagen die u in de weergave wilt weergeven.
    
    Zie [De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm) voor meer informatie.
    
    ![Lijst met kaartlagen die op een weergave kunnen worden toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_mapsources_wms6.png)

## Prestatie-overwegingen

De inhoud, snelheid en prestaties van een WMS-server zijn afhankelijk van het netwerk en de WMS-provider. Als uw internetverbinding wordt onderbroken of als u achter een beperkende firewall werkt, kunt u de Offline achtergrondkaart gebruiken die bij Tableau Desktop wordt geïnstalleerd. Zo voorkomt u prestatieproblemen terwijl u uw kaartweergave maakt. U kunt op elk gewenst moment terugschakelen naar uw WMS-server.

**Opmerking:** met de offline achtergrondkaart hebt u mogelijk alleen toegang tot vier zoomniveaus. Zie [Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm) voor meer informatie.

## Ondersteunde ruimtelijke referentiesystemen

Tableau ondersteunt automatisch de volgende lijst met codes van Spatial Reference Systems (SRS)/European Petroleum Survey Group (EPSG). WMS-servers moeten ten minste een van de volgende ruimtelijke referentiesystemen ondersteunen om compatibel te zijn met de Tableau-functies voor kaarten.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Ondersteunde SRS/EPSG-codes in Tableau:</b></p></td></tr><tr><td><p>3857: WGS 84/Pseudo-Mercator [STANDAARD]</p><p>4326: WGS 84</p><p>4269: NAD83</p><p>3824: TWD97</p><p>3889: IGRS</p><p>4019: onbekende datum gebaseerd op de GRS 80-ellipsoïde</p><p>4023: MOLDREF99</p><p>4030: onbekende datum gebaseerd op de WGS 84-ellipsoïde</p><p>4031: onbekende datum gebaseerd op de GEM 10C-ellipsoïde</p><p>4046: RGRDC 2005</p><p>4075: SREF98</p><p>4081: REGCAN95</p><p>4126: LKS94 (ETRS89)</p><p>4130: Moznet</p><p>4140: NAD83(CSRS98)</p><p>4148: Hartebeesthoek94</p><p>4151: CHTRF95</p><p>4152: NAD83(HARN)</p><p>4163: Jemen NGN96</p><p>4166: Koreaans 1995</p><p>4167: NZGD2000</p><p>4170: SIRGAS 1995</p><p>4171: RGF93</p><p>4172: POSGAR</p><p>4173: IRENET95</p><p>4176: Australisch Antarctica</p><p>4180: EST97</p><p>4189: REGVEN</p><p>4190: POSGAR 98</p><p>4258: ETRS89</p><p>4283: GDA94</p><p>4319: KUDAMS</p><p>4612: JGD2000</p><p>4617: NAD83(CSRS)</p><p>4619: SWEREF99</p><p>4627: RGR92</p><p>4640: RRAF 1991</p><p>4645: RGNC 1991</p><p>4659: ISN93</p><p>4661: LKS92</p><p>4667: IKBD-92</p><p>4669: LKS94</p><p>4670: IGM95</p><p>4674: SIRGAS 2000</p><p>4686: MAGNA-SIRGAS</p><p>4687: RGPF</p><p>4693: Nakhl-e Ghanem</p><p>4694: POSGAR 94</p><p>4702: Mauritanië 1999</p><p>4737: Korea 2000</p><p>4742: GDM2000</p><p>4747: GR96</p><p>4749: RGNC91-93</p><p>4755: DGN95</p><p>4756: VN-2000</p><p>4757: SVY21</p><p>4758: JAD2001</p><p>4759: NAD83(NSRS2007)</p><p>4761: HTRS96</p><p>4762: BDA2000</p><p>4763: Pitcairneilanden 2006</p><p>4764: RSRGD2000</p><p>4765: Slovenië 1996</p><p>102100: WGS 84 Web Mercator (hulpbol)</p></td></tr></tbody></table>

## Zie ook:

[Mapbox-kaarten gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm)

[Een kaartbron opslaan](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_export.htm)

[Een kaartbron importeren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_import.htm)

[Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm)

[De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm)