---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 427d33b37684dbab9c122156eb9533d6e10c14ee3e79df1ec2add79a94548e11
title: Verwenden von WMS-Servern (Web Map Service)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8357e7a34b96e910771127df4b9282d024bf1e264266aba42f922cf0ea3e942
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von WMS-Servern (Web Map Service)

In Tableau Desktop können Sie mithilfe des WMS(Web Map Service)-Protokolls eine Verbindung zu Kartenservern herstellen. WMS ist ein Standardprotokoll für das Anfordern und Abrufen von Bilddaten mit geografischen Bezügen.

Sie können eine Verbindung zu jedem WMS-Server herstellen, der den Standard WMS 1.0.0, 1.1.0 oder 1.1.1 unterstützt.

## Herstellen einer Verbindung mit einem WMS-Server

1. Wählen Sie in Tableau Desktop Karte > Hintergrundkarten > WMS-Server aus.
2. Geben Sie im Dialogfeld "WMS-Server hinzufügen" die URL für den Server ein, zu dem eine Verbindung in Tableau hergestellt werden soll, und klicken Sie dann auf OK.

![Dialogfeld „WMS-Server hinzufügen“ mit einem leeren Feld für die Server-URL.](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_wms1.png)

Sie können einer Arbeitsmappe so viele Kartenserver hinzufügen, wie Sie wollen. Jeder von Ihnen hinzugefügte WMS-Server wird als Hintergrundkarte im Menü **Hintergrundkarten** angezeigt.

### Speichern eines WMS-Servers als Tableau-Kartenquelle

Nach dem Hinzufügen eines WMS-Servers zu Ihrer Arbeitsmappe wird dieser zusammen mit der Arbeitsmappe gespeichert. Er ist dann für jeden verfügbar, für den Sie die Arbeitsmappe freigeben. Sie können einen WMS-Server auch als Tableau-Kartenquelle (.tms) speichern und so an andere weitergeben, damit sie bequem eine Verbindung zur ihm herstellen und ihn in ihren eigenen Arbeitsmappen verwenden können.

Weitere Informationen zum Speichern einer Karte als Tableau-Kartenquelle finden Sie im Abschnitt [Speichern einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_export.htm).

## Verwenden einer WMS-Hintergrundkarte

Nachdem Sie eine Verbindung mit einem WMS-Server hergestellt haben, können Sie eine Kartenansicht mit der von Tableau erstellten WMS-Hintergrundkarte erstellen.

**So erstellen Sie eine Kartenansicht mit einem WMS-Server:**

1. Wählen Sie in Tableau Desktop Karte > Hintergrundkarten und dann eine WMS-Hintergrundkarte aus, die in der Ansicht verwendet werden soll.
    
    ![Erweitertes Kartenmenü mit ausgewählten Hintergrundkarten und GeoServer Web Map Service.](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_wms4.png)
2. Fügen Sie der Ansicht ein geografisches Feld hinzu.
    
    Weitere Informationen finden Sie unter [Konzepte der Kartenerstellung in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm).
    
    ![Zwei geografische Felder (Land und Staat) wurden der Ansicht einer US-Karte hinzugefügt.](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_wms5.png)
3. Wählen Sie Karte > Kartenebenen und dann die Kartenebenen aus, die in der Ansicht angezeigt werden sollen.
    
    Weitere Informationen finden Sie unter [Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm).
    
    ![Liste der Kartenebenen, die auf eine Ansicht angewendet werden können.](/tableau/current/de-de/public/desktop/de-de/Img/map_mapsources_wms6.png)

## Leistungsüberlegungen

Der Inhalt, die Geschwindigkeit und die Leistung eines WMS-Servers ist abhängig vom Netzwerk und vom WMS-Anbieter. Wenn Ihre Internetverbindung abbricht oder wenn Sie hinter einer restriktiven Firewall arbeiten, können Sie die in Tableau Desktop installierte Offline-Hintergrundkarte verwenden, um Leistungseinbußen beim Erstellen der Kartenansicht zu vermeiden. Sie können jederzeit wieder zum WMS-Server wechseln.

**Hinweis:** Bei Offline-Hintergrundkarten stehen möglicherweise nur maximal vier Zoomstufen zur Verfügung. Weitere Informationen finden Sie unter [Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm).

## Unterstützte räumliche Bezugssysteme

Tableau unterstützt automatisch die in der folgenden Liste aufgeführten Codes für räumliche Bezugssysteme (Spatial Reference Systems (SRS)/European Petroleum Survey Group (EPSG)). Ein WMS-Server muss mindestens eines der folgenden räumlichen Bezugssysteme unterstützen, um mit den Kartenfunktionen von Tableau kompatibel zu sein.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Unterstützte SRS-/EPSG-Codes in Tableau:</b></p></td></tr><tr><td><p>3857 ‒ WGS 84/Pseudo-Mercator [Standard]</p><p>4326 ‒ WGS 84</p><p>4269 ‒ NAD83</p><p>3824 ‒ TWD97</p><p>3889 ‒ IGRS</p><p>4019 ‒ Unbekannte Bezugsebene gemäß GRS-80-Ellipsoid</p><p>4023 ‒ MOLDREF99</p><p>4030 ‒ Unbekannte Bezugsebene gemäß WGS-84-Ellipsoid</p><p>4031 ‒ Unbekannte Bezugsebene gemäß GEM-10C-Ellipsoid</p><p>4046 ‒ RGRDC 2005</p><p>4075 ‒ SREF98</p><p>4081 ‒ REGCAN95</p><p>4126 ‒ LKS94 (ETRS89)</p><p>4130 ‒ Moznet</p><p>4140 ‒ NAD83(CSRS98)</p><p>4148 ‒ Hartebeesthoek94</p><p>4151 ‒ CHTRF95</p><p>4152 ‒ NAD83(HARN)</p><p>4163 ‒ Jemen NGN96</p><p>4166 ‒ Korea 1995</p><p>4167 ‒ NZGD2000</p><p>4170 ‒ SIRGAS 1995</p><p>4171 ‒ RGF93</p><p>4172 ‒ POSGAR</p><p>4173 ‒ IRENET95</p><p>4176 ‒ Australien/Antarktis</p><p>4180 ‒ EST97</p><p>4189 ‒ REGVEN</p><p>4190 ‒ POSGAR 98</p><p>4258 ‒ ETRS89</p><p>4283 ‒ GDA94</p><p>4319 ‒ KUDAMS</p><p>4612 ‒ JGD2000</p><p>4617 ‒ NAD83(CSRS)</p><p>4619 ‒ SWEREF99</p><p>4627 ‒ RGR92</p><p>4640 ‒ RRAF 1991</p><p>4645 ‒ RGNC 1991</p><p>4659 ‒ ISN93</p><p>4661 ‒ LKS92</p><p>4667 ‒ IKBD-92</p><p>4669 ‒ LKS94</p><p>4670 ‒ IGM95</p><p>4674 ‒ SIRGAS 2000</p><p>4686 ‒ MAGNA-SIRGAS</p><p>4687 ‒ RGPF</p><p>4693 ‒ Nakhl-e Ghanem</p><p>4694 ‒ POSGAR 94</p><p>4702 ‒ Mauretanien 1999</p><p>4737 ‒ Korea 2000</p><p>4742 ‒ GDM2000</p><p>4747 ‒ GR96</p><p>4749 ‒ RGNC91-93</p><p>4755 ‒ DGN95</p><p>4756 ‒ VN-2000</p><p>4757 ‒ SVY21</p><p>4758 ‒ JAD2001</p><p>4759 ‒ NAD83(NSRS2007)</p><p>4761 ‒ HTRS96</p><p>4762 ‒ BDA2000</p><p>4763 ‒ Pitcairn 2006</p><p>4764 ‒ RSRGD2000</p><p>4765 ‒ Slowenien 1996</p><p>102100 ‒ WGS 84 Web Mercator (zusätzliche Kugel)</p></td></tr></tbody></table>

## Siehe auch:

[Verwenden von Mapbox-Karten](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm)

[Speichern einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_export.htm)

[Importieren einer Kartenquelle](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_import.htm)

[Hintergrundkarten auswählen](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm)

[Anpassen der Darstellung der Karte](https://help.tableau.com/current/public/desktop/de-de/maps_options.htm)