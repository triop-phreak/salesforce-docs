---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d944cd87995102d67c0a68eaca1c7b10f79ad86ca4f47fdadd014a8733f8d751
title: Hintergrundkarten auswählen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9b78c74b7d8489394417f92ed39755befa8a0bae6aa9a8a16ecc311bbec5e12
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Hintergrundkarten auswählen

Tableau enthält eine Reihe an Online- und Offlinehintergrundkarten, auf die Sie zugreifen können, um Kartenansichten zu erstellen.

Standardmäßig werden Tableau-Karten mit einer hellen Hintergrundebene dargestellt, die von Mapbox-Karten bereitgestellt wird.

Die drei in Tableau standardmäßig enthaltenen Hintergrundkarten werden in der folgenden Tabelle beschrieben.

| Hintergrundkarte | Beschreibung |
| --- | --- |
| Hell | Eine differenzierte Karte, die die Markierungen hervorhebt und gleichzeitig einen geografischen Kontext bietet. Alle Bereiche ohne Daten werden in Weiß oder Hellgrau angezeigt. |
| Normal | Eine Allzweckkarte ähnlich wie Hell. Landflächen ohne Daten werden in Weiß oder Hellgrau und Gewässer in Hellblau angezeigt. |
| Dunkel | Eine differenzierte Karte, die den Schwerpunkt auf Markierungen legt und gleichzeitig einen geografischen Kontext bietet. Das Gegenteil der hellen Karte; Bereiche ohne Daten werden in Schwarz oder Dunkelgrau angezeigt. |
| Straßen | Eine Allzweckkarte, die die wichtigsten Straßen- und Transitnetze enthält. |
| Im Freien | Eine Allzweckkarte, die Gelände und natürliche Merkmale, einschließlich Gewässer und Parks, enthält. |
| Satellit | Eine stilisierte Karte mit globalen Satellitenbildern. |
| Offline | Eine Karte, die Sie verwenden können, wenn Sie nicht mit dem Internet verbunden sind. In dieser Hintergrundkarte werden in einem Zwischenspeicher auf Ihrem Computer die Bilder gespeichert, die die Karte bilden, um die Leistung zu optimieren und den Offline-Zugriff zu ermöglichen. Weitere Informationen finden Sie im Abschnitt zu Offline-Karten. |
| Keine | Eine Visualisierung, die Daten zwischen Breiten- und Längengrad in einem anderen Visualisierungstyp als einer Karte anzeigt. |

## So passen Sie Ihre Hintergrundkarte an:

Wählen Sie in Tableau Karte > Hintergrundkarten und dann die Hintergrundkarte aus, die Sie verwenden möchten.

## Ändern Ihrer Standard-Hintergrundkarte in Tableau Desktop (veraltete Funktion)

> [!WARNING]
> 
> **Hinweis:** Das Ändern Ihrer Standardhintergrundkarte ist eine veraltete Funktion, die nur mit WMS-Karten auf Tableau Desktop funktioniert. Wir empfehlen, diese Funktion nicht zu verwenden.

Sie können als Standard-Hintergrundkarte einen Web Map Service (WMS) oder eine Offline-Karte festlegen. Weitere Informationen zur Verwendung einer WMS-Karte finden Sie unter [Verwenden von Web Map Services (WMS)-Servern](https://help.tableau.com/current/pro/desktop/de-de/maps_mapsources_wms.htm).

So legen Sie eine standardmäßige Hintergrundkarte fest:

1. Wählen Sie in Tableau Desktop Karte > Hintergrundkarten > Mapbox-Karte hinzufügen... oder Offline aus.
2. Wählen Sie Karte > Hintergrundkarten > Als Standard einrichten aus, um die ausgewählte Hintergrundkarte als Standard festzulegen.

Die Hintergrundkarte wird automatisch als Tableau-Kartenquelle (.tms) im Ordner „Mapsources“ von „Eigenes Tableau-Repository“

gespeichert. Dies ist nun die standardmäßige Hintergrundkarte für alle neuen Arbeitsblätter.

## So verwenden Sie die Offlinehintergrundkarte

Sie können Daten mithilfe der in Tableau Desktop integrierten Offlinehintergrundkarte in einer Kartenansicht offline erstellen und prüfen.

**So verwenden Sie die Offlinehintergrundkarte:**

- Wählen Sie in Tableau Karte > Hintergrundkarten > Offline aus.

**Hinweis**: Die Offlinehintergrundkarte verwendet auf Ihrem Computer gespeicherte Kartenbilder. Diese Bilder befinden sich an folgenden Speicherorten:

- Unter Windows: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- Auf einem Mac: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

Es gibt jedoch verschiedene Aktionen, für die Tableau ein Kartenbild abrufen muss, das möglicherweise nicht gespeichert ist. Wenn das neue Kartenbild nicht auf Ihrem Computer gespeichert ist, können Sie die Karte erst laden, wenn Sie wieder eine Verbindung zur in Tableau integrierten Onlinekarte hergestellt haben.

Sie müssen möglicherweise wieder eine Verbindung zur Onlinekarte herstellen, wenn Sie eine oder mehrere der folgenden Aktionen vornehmen möchten:

- Schichten aktivieren oder deaktivieren – Wenn Sie sich entscheiden, eine nicht im Cache gespeicherte Schicht zu aktivieren, muss Tableau eine Verbindung herstellen, um die nötigen Informationen abzurufen.
- Vergrößern oder Verkleinern – Für das Vergrößern oder Verkleinern einer Karte sind unterschiedliche Kartenbilder erforderlich. Wenn die Bilder mit der entsprechenden Zoomstufe nicht im Zwischenspeicher vorhanden sind, muss Tableau die aktualisierten Karten abrufen.
- Schwenken – Für das Schwenken sind manchmal neue Kartenbilder erforderlich. Wenn Sie offline arbeiten und die benötigten Kartenbilder und Legenden nicht im Zwischenspeicher gespeichert sind, werden die neuen Bilder und Legenden nicht geladen.

**So stellen Sie eine erneute Verbindung zur Tableau-Karte her:**

- Wählen Sie in Tableau Desktop Karte > Hintergrundkarten > Tableau aus.

Hinweis: Wenn Sie eine Karte auf „Offline“ festlegen und anschließend die Arbeitsmappe veröffentlichen, verwendet die veröffentlichte Arbeitsmappe weiterhin die „Offline“ gespeicherten Karten, und zwar mit allen oben erwähnten Funktionen und Einschränkungen von Offline-Karten.