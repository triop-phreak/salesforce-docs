---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33e33ffe44c56aff56c63790193c35a8d3c603f8e48a87131f1be2cc502ec885
title: Använda WMS-servrar (Web Map Service)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b73f5a5b5c758af26aab2de04442c33d0d3ea22db8305d035b14996828a13cd
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda WMS-servrar (Web Map Service)

Du kan ansluta till kartservrar i Tableau Desktop med protokollet Web Map Service (WMS). WMS är ett standardprotokoll för att begära och ta emot geografiskt refererade bilder.

Du kan ansluta till vilken WMS-server som helst som stöder standarderna WMS 1.0.0, 1.1.0 eller 1.1.1.

## Ansluta till en WMS-server

1. Välj Karta > Bakgrundskartor > WMS-servrar i Tableau Desktop.
2. I dialogrutan Lägg till WMS-servrar anger du URL:en för den server du vill ansluta till i Tableau och klickar sedan på OK.

![Dialogrutan Lägg till WMS-servrar med ett tomt fält för serverns URL.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_wms1.png)

Du kan lägga till så många kartservrar du vill i en arbetsbok. Varje WMS-server du lägger till visas som en bakgrundskarta i menyn **Bakgrundskartor**.

### Spara en WMS-server som en Tableau-kartkälla

När du har lagt till en WMS-server i din arbetsbok sparas den med arbetsboken och är tillgänglig för alla som du delar arbetsboken med. Du kan också spara en WMS-server som en Tableau Map Source-fil (.tms-fil) som du kan dela med andra så att de snabbt kan ansluta till den och använda den i sina egna arbetsböcker.

Mer information om hur du sparar en karta som en Tableau-kartkälla finns i [Spara en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_export.htm).

## Använda en WMS-bakgrundskarta

När du har anslutit till en WMS-server kan du skapa en kartvy med hjälp av WMS-bakgrundskartan som skapas i Tableau.

**Så här skapar du en kartvy med hjälp av en WMS-server:**

1. I Tableau Desktop väljer du Karta \> Bakgrundskartor och sedan en WMS-bakgrundskarta som ska användas i vyn.
    
    ![Menyn Karta med bakgrundskartor och GeoServer Web Map Service valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_wms4.png)
2. Lägg till ett geografiskt fält i vyn.
    
    Mer information finns i [Kartläggningskoncept i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_build.htm).
    
    ![Två geografiska fält (land och delstat) har lagts till i en vy av en USA-karta.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_wms5.png)
3. Välj Karta \> Kartlager och sedan de kartlager som du vill visa i vyn.
    
    Mer information finns i [Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm).
    
    ![En lista över kartlager som kan tillämpas på en vy.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_mapsources_wms6.png)

## Överväganden om prestanda

Innehållet, hastigheten och prestandan hos en WMS-server är beroende av nätverket och WMS-leverantören. Om din internetanslutning avbryts eller om du arbetar bakom en restriktiv brandvägg kan du använda offline-bakgrundskartan som är installerad i Tableau Desktop för att undvika eventuella prestandaproblem medan du bygger din kartvy. Du kan när som helst växla tillbaka till din WMS-server.

**Obs!** Med offline-bakgrundskartan kan du eventuellt bara komma åt upp till fyra zoomnivåer. Mer information finns i [Välja bakgrundskartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm).

## Spatiala referenssystem som stöds

Tableau stöder automatiskt följande lista över SRS-koder (Spatial Reference Systems)/EPSG-koder (European Petroleum Survey Group). WMS-servrar måste stödja minst ett av följande spatiala referenssystem för att vara kompatibelt med kartläggningsfunktioner i Tableau.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>SRS-/EPSG-koder som stöds i Tableau:</b></p></td></tr><tr><td><p>3857 – WGS 84/Pseudo-Mercator [STANDARD]</p><p>4326 – WGS 84</p><p>4269 – NAD83</p><p>3824 – TWD97</p><p>3889 – IGRS</p><p>4019 – Okända data baserat på GRS 80-ellipsoiden</p><p>4023 – MOLDREF99</p><p>4030 – Okända data baserat på WGS 84-ellipsoiden</p><p>4031 – Okända data baserat på GEM 10C-ellipsoiden</p><p>4046 – RGRDC 2005</p><p>4075 – SREF98</p><p>4081 – REGCAN95</p><p>4126 – LKS94 (ETRS89)</p><p>4130 – Moznet</p><p>4140 – NAD83(CSRS98)</p><p>4148 – Hartebeesthoek94</p><p>4151 – CHTRF95</p><p>4152 – NAD83(HARN)</p><p>4163 – Jemen (NGN96)</p><p>4166 – Korea 1995</p><p>4167 – NZGD2000</p><p>4170 – SIRGAS 1995</p><p>4171 – RGF93</p><p>4172 – POSGAR</p><p>4173 – IRENET95</p><p>4176 – Australiska Antarktis</p><p>4180 – EST97</p><p>4189 – REGVEN</p><p>4190 – POSGAR 98</p><p>4258 – ETRS89</p><p>4283 – GDA94</p><p>4319 – KUDAMS</p><p>4612 – JGD2000</p><p>4617 – NAD83(CSRS)</p><p>4619 – SWEREF99</p><p>4627 – RGR92</p><p>4640 – RRAF 1991</p><p>4645 – RGNC 1991</p><p>4659 – ISN93</p><p>4661 – LKS92</p><p>4667 – IKBD-92</p><p>4669 – LKS94</p><p>4670 – IGM95</p><p>4674 – SIRGAS 2000</p><p>4686 – MAGNA-SIRGAS</p><p>4687 – RGPF</p><p>4693 – Nakhl-e Ghanem</p><p>4694 – POSGAR 94</p><p>4702 – Mauretanien 1999</p><p>4737 – Korea 2000</p><p>4742 – GDM2000</p><p>4747 – GR96</p><p>4749 – RGNC91-93</p><p>4755 – DGN95</p><p>4756 – VN-2000</p><p>4757 – SVY21</p><p>4758 – JAD2001</p><p>4759 – NAD83(NSRS2007)</p><p>4761 – HTRS96</p><p>4762 – BDA2000</p><p>4763 – Pitcairn 2006</p><p>4764 – RSRGD2000</p><p>4765 – Slovenien 1996</p><p>102100 – WGS 84 Web Mercator (extra sfär)</p></td></tr></tbody></table>

## Se även:

[Använda Mapbox-kartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_mapbox.htm)

[Spara en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_export.htm)

[Importera en kartkälla](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources_import.htm)

[Välja bakgrundskartor](https://help.tableau.com/current/public/desktop/sv-se/maps_mapsources.htm)

[Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm)