---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13b06de456a5004c19081ce95deda696cbf386d3fc9054dd85453a966d8140a8
title: Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d53558612a26cc948be2e9b5c945b58fb3d7419d4862fcb83a85f32a1ac1486
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten

Tableau unterstützt internationale Flughafencodes, Städte, Länder, Regionen, Territorien, Bundesstaaten, Provinzen und einige Postleitzahlen sowie Verwaltungsbezirke auf zweiter Ebene (ähnlich wie Landkreise). US-amerikanische Ortskennzahlen, Core Based Statistical Areas (CBSA), Metropolitan Statistical Areas (MSA), Congressional Districts und Postleitzahlen werden ebenfalls von Tableau unterstützt. Zusätzlich werden alle Breiten- und Längengradkoordinaten unterstützt, sofern sie in Dezimalgradzahlen angegeben sind.

**Hinweis:** Eine umfassende, nach Ländern sortierte Liste der von Tableau unterstützten Standortdaten finden Sie auf der Tableau-Website unter [Informationen zu Tableau-Karten](https://www.tableau.com/mapdata#data).

  

## Vorgehensweise, wenn Tableau Ihre Standortdaten nicht erkennt

- **Wenn Tableau Ihre Standortdaten erkennt und Ihren Feldern automatisch geografische Rollen zuweist** (dies können Sie anhand des Globus-Symbols ![Globussymbol, das darauf hinweist, dass auf das Feld eine geografische Rolle angewendet wurde.](/tableau/current/de-de/public/desktop/de-de/Img/geoicon.png) erkennen, das neben ihnen im Bereich **Daten** angezeigt wird), können Sie mit der Erstellung einer Kartenansicht beginnen. Doppelklicken Sie einfach auf diese geografischen Felder, und es wird eine Karte angezeigt.
- **Wenn Tableau Ihre Standortdaten nicht sofort erkennt** und Sie daher keine Kartenansicht erstellen können, müssen Sie Ihren Feldern geografische Rollen zuweisen. Wie Sie dies tun, erfahren Sie im Abschnitt [Zuweisung einer geografischen Rolle zu einem Feld](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm#AssignRole).
    
    **Hinweis:** Dieses Verfahren kann nur ausgeführt werden, wenn Ihre Standortdaten von Tableau unterstützt werden. Wenn Ihre Daten nicht von Tableau unterstützt werden, können Sie in der Zwischenzeit verschiedene Möglichkeiten ausprobieren, um die Daten in Tableau in einer Ansicht darzustellen:
    
    - [Bearbeiten von Standortnamen in Ihrer Datenquelle, damit sie mit den Standortnamen in Tableau übereinstimmen](https://help.tableau.com/current/public/desktop/de-de/maps_editlocation.htm)
    - [Benutzerdefinierte Geocodierung der Daten](https://help.tableau.com/current/public/desktop/de-de/custom_geocoding.htm)
    - [Verschmelzen von geografischen Daten](https://help.tableau.com/current/public/desktop/de-de/maps_customgeocode_ex_datablend.htm)
    
    **Hinweis:** Die Verbindung mit räumlichen Daten wird nur in der Tableau Desktop\-Version 10.2 und höher unterstützt.

## Siehe auch

[Informationen zu Tableau-Kartendaten](https://www.tableau.com/mapdata#data)

[Informationen zu Tableau-Kartenpartnern](https://www.tableau.com/mapdata#vendors)

## Andere Artikel in diesem Abschnitt