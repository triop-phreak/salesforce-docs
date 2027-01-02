---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8549b780fa9895a51ab3084f762ada6f7f39587ddec6be407efff8222c9b4b6
title: Utilizzare i server Web Map Service (WMS)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: febc6e597f520d354644269dcefbdcd7e91c72620630276703f24e81e9265a34
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Utilizzare i server Web Map Service (WMS)

In Tableau Desktop è possibile connettersi ai server delle mappe con il protocollo WMS (Web Map Service). WMS è un protocollo standard per la richiesta e la ricezione di immagini con riferimenti geografici.

Puoi connetterti a qualsiasi server WMS che supporti gli standard WMS 1.0.0, 1.1.0 o 1.1.1.

## Connettersi a un server WMS

1. In Tableau Desktop, seleziona Mappa > Mappe di sfondo > Server WMS.
2. Nella finestra di dialogo Aggiungi server WMS, digita l’URL del server a cui desideri connetterti in Tableau, quindi fai clic su OK.

![Finestra di dialogo Aggiungi mappa WMS con un campo vuoto per l’URL del server.](/tableau/current/it-it/public/desktop/it-it/Img/map_mapsources_wms1.png)

Puoi aggiungere tutti i server delle mappe che desideri a una cartella di lavoro. Ogni server WMS aggiunto viene visualizzato come mappa di sfondo nel menu **Mappe di sfondo**.

### Salvare un server WMS come origine della mappa Tableau

Dopo aver aggiunto un server WMS alla cartella di lavoro, questo viene salvato e diventa disponibile per tutti gli utenti con cui si condivide la cartella di lavoro. Puoi salvare un server WMS anche come file di origine della mappa Tableau (.tms), che è possibile condividere con altri utenti per far sì che possano connettersi rapidamente e utilizzarlo nelle proprie cartelle di lavoro.

Per maggiori informazioni su come salvare una mappa come origine della mappa Tableau, consulta [Salvare un’origine della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_export.htm).

## Utilizzare una mappa di sfondo WMS

Dopo la connessione a un server WMS è possibile creare una vista mappa utilizzando la mappa di sfondo WMS creata da Tableau.

**Per creare una vista mappa utilizzando un server WMS:**

1. In Tableau Desktop, seleziona Mappa > Mappe di sfondo, quindi seleziona una mappa di sfondo WMS da utilizzare nella vista.
    
    ![Menu della mappa espanso con “Mappe di sfondo” e “GeoServer Web Map Service”.](/tableau/current/it-it/public/desktop/it-it/Img/map_mapsources_wms4.png)
2. Aggiungi un campo geografico alla vista.
    
    Per maggiori informazioni, consulta [Concetti di mapping in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build.htm).
    
    ![Due campi geografici (paese e stato) aggiunti alla vista di una mappa degli Stati Uniti.](/tableau/current/it-it/public/desktop/it-it/Img/map_mapsources_wms5.png)
3. Seleziona Mappa > Livelli mappa, quindi seleziona i livelli mappa da mostrare nella vista.
    
    Per maggiori informazioni, consulta [Personalizzare l’aspetto della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_options.htm).
    
    ![Elenco di livelli mappa applicabili a una vista.](/tableau/current/it-it/public/desktop/it-it/Img/map_mapsources_wms6.png)

## Considerazioni sulle prestazioni

Il contenuto, la velocità e le prestazioni di un server WMS si basano sulla rete e sul provider WMS. Se la connessione Internet viene interrotta o se stai lavorando con un firewall restrittivo, puoi utilizzare la mappa di sfondo offline integrata in Tableau Desktop per evitare problemi di prestazioni durante la creazione della vista mappa. Puoi tornare al server WMS in qualsiasi momento.

**Nota:** con la mappa di sfondo offline puoi accedere a un massimo di quattro livelli di zoom. Per maggiori informazioni, consulta [Selezionare le mappe di sfondo](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources.htm).

## Sistemi di riferimento spaziali supportati

Tableau supporta automaticamente il seguente elenco di sistemi di riferimento spaziali (SRS, Spatial Reference Systems) e codici EPSG (European Petroleum Survey Group). I server WMS devono supportare almeno uno dei seguenti sistemi di riferimento spaziali per essere compatibili con le funzionalità di mapping di Tableau.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Codici SRS/EPSG supportati in Tableau:</b></p></td></tr><tr><td><p>3857 - WGS 84/Pseudo Mercatore [PREDEFINITO]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - Datum sconosciuto basato sull’ellissoide GRS 80</p><p>4023 - MOLDREF99</p><p>4030 - Datum sconosciuto basato sull’ellissoide WGS 84</p><p>4031 - Datum sconosciuto basato sull’ellissoide GEM 10C</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94 (ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Antartico australiano</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Mercatore Web (sfera ausiliaria)</p></td></tr></tbody></table>

## Vedi anche:

[Utilizzare le mappe Mapbox](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_mapbox.htm)

[Salvare un’origine della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_export.htm)

[Importare un’origine della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources_import.htm)

[Selezionare le mappe di sfondo](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources.htm)

[Personalizzare l’aspetto della mappa](https://help.tableau.com/current/public/desktop/it-it/maps_options.htm)