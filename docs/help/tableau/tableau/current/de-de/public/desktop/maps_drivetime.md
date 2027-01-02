---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1121e073e8a1304a66e9adea8b0441f3ed52f6ee32a0e0087e5fe0a5a6aa7fc9
title: Analysieren von Markierungen auf einer Karte mit Fahrzeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/maps_drivetime.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/maps_drivetime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 321e0c7d8444a12af3b85c027435dfc2499bd6da0fa2f7dcd949f32e77b0b0fc
description: Use the Drive Time selection tool to select map marks based on travel time.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Analysieren von Markierungen auf einer Karte mit Fahrzeit

Ab der Tableau-Version 2026.2 können Sie das Tool für die Auswahl nach Fahrzeit („Fahrzeit-Auswahltool“) verwenden, um Markierungen auf einer Karte basierend auf der Fahrzeit von einem Punkt aus auszuwählen. Wenn Sie auf die Karte klicken und ziehen, erstellt Tableau eine Fahrzeiten-Begrenzung, die alle Markierungen innerhalb der von Ihnen angegebenen Fahrzeit auswählt.

## Wann Sie das Fahrzeit-Auswahltool verwenden sollten

Das Fahrzeit-Auswahltool funktioniert mit Kartenvisualisierungen, die Folgendes enthalten:

- Geografische Koordinaten wie Breiten- und Längengrad
- Standortbezogene Markierungen
- Standardmäßige Kartenebenen

Dieses Tool ist nützlich, wenn Sie:

- Standorte analysieren möchten, die innerhalb einer bestimmten Pendelzeit liegen.
- Einblicke in die Abdeckung Ihres Einzugsgebiets erhalten möchten.
- Vertriebsgebiete auf Grundlage der Fahrzeiten planen möchten.
- Einzelhandelsstandorte basierend auf lokalen Fahrstrecken analysieren möchten.

Beachten Sie bei der Verwendung des Tools die folgenden Punkte:

- **Zeitlimit:** Die maximale Reisezeit beträgt 60 Minuten. Verwenden Sie das Tool daher auf einer Zoomstufe, die eine Stadt und nicht ein ganzes Bundesland oder Land anzeigt.
- **Straßennetze**: Das Tool funktioniert am besten mit einer bebauten Umgebung mit Straßen. Um zu überprüfen, ob es im Bereich Ihrer Daten Straßen gibt, aktivieren Sie Straßen in Ihren Hintergrundkartenebenen.
- **Internet erforderlich**: Sie müssen über eine aktive Internetverbindung verfügen, um Fahrgrenzen berechnen zu können.

### Vergleich des Fahrzeit-Auswahltools mit anderen Auswahltools

Der einzigartige Vorteil des Fahrzeit-Auswahltools besteht darin, dass es tatsächliche Straßennetze, Einbahnstraßen und Autobahnbeschränkungen berücksichtigt. Dadurch erhalten Sie eine realistischere Ansicht der Erreichbarkeit per Autofahrt als mit einem herkömmlichen Kreis-Tool.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Auswahltool</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rechteck</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Radial</th><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lasso</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fahrzeit</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Form</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Rechteck</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kreis</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Freiformpfad</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fahrzeit-Polygon</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Grundlage</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visuelle Begrenzung</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Geradlinige Distanz</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visuelle Begrenzung</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Reisezeit und Streckenführung</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Netzwerk erforderlich</th><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ja</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyB-Column1-Body1">Reicht über Ansicht hinaus</th><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ja</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Nein</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ja</td></tr></tbody></table>

Analog zum Radial-Tool können mit dem Fahrzeit-Auswahltool Markierungen ausgewählt werden, die über die aktuelle Kartenansicht hinausreichen. Sie müssen die Ansicht nicht verkleinern, um weiter entfernte Markierungen zu erfassen. Wenn sich das Straßennetz über die Begrenzung Ihrer Bildschirmansicht hinaus erstreckt, bleiben diese ausgeblendeten Markierungen ausgewählt.

## Verwendung der Fahrzeitauswahl

### Schritt eins: Aktivieren des Auswahltools

Sie können die Fahrzeitauswahl auf zwei Arten aktivieren:

- **In der Symbolleiste:** Wählen Sie in der Symbolleiste der Karte das Symbol zur Auswahl der Fahrzeit aus. ![Symbol für Fahrzeit](/tableau/current/de-de/public/desktop/de-de/Img/Maps_iso_icon.png) Dieses Tool wird neben den Auswahltools „Rechteck“, „Radial“ und „Lasso“ angezeigt.
- Tastenkombination: Drücken Sie T.

### Schritt zwei: Auswählen eines Bereichs auf der Karte

- **Einzelauswahl:** Klicken Sie auf Ihren Startpunkt auf der Karte, halten Sie ihn gedrückt, und ziehen Sie ihn dann nach außen, um den Rahmen für die Fahrzeit zu erweitern. Je weiter Sie ziehen, desto größer wird der Fahrzeitbereich. Lassen Sie die Maustaste los, um den Vorgang abzuschließen. Tableau wählt alle Markierungen innerhalb der Begrenzung aus.
- **Mehrfachauswahl**: Um einer vorhandenen Auswahl etwas hinzuzufügen, drücken Sie die Strg-Taste (Windows) bzw. die Befehlstaste (Mac) und halten Sie sie gedrückt, während Sie mit der Maus ziehen.
- **Auswahl löschen**: Wählen Sie einen leeren Bereich auf der Karte aus oder wechseln Sie zu einem anderen Auswahltool, um einen neuen Satz von Markierungen auszuwählen.

Beim Arbeiten mit dem Tool werden Sie die folgenden Verhaltensänderungen feststellen:

- Der Cursor ändert seine Form, um anzuzeigen, dass Sie sich im Modus „Fahrzeitauswahl“ befinden.
- Beim Ziehen wird durch eine farbige Begrenzungslinie der Fahrzeitbereich angezeigt.
- Dieser Rahmen wird dynamisch in Echtzeit aktualisiert, um Zwischenberechnungen anzuzeigen, während Sie den Abstand durch Ziehen weiter anpassen.  
      
    ![Auswahl von Markierungen per Fahrzeit-Auswahltool in Aktion.](/tableau/current/de-de/public/desktop/de-de/Img/maps_iso_demo.gif)

Es wird berechnet, wie viele Ladestationen der Stufe 3 für Elektrofahrzeuge es im Umkreis von 10 Fahrminuten von der Innenstadt von Seattle gibt.

### Fehlerbehebung bei der Fahrzeitauswahl

Ich habe eine Meldung erhalten, dass ich für die Fahrzeitauswahl Netzwerkzugriff benötige.

Die Fahrzeit-Auswahltool nutzt Live-Kartenroutingdiensten zur Berechnung präziser Begrenzungen. Wenn Sie den Netzwerkzugriff verlieren, wird das Toolsymbol grau und inaktiv. Tableau zeigt die Meldung an: „Für die Fahrzeitauswahl ist Netzwerkzugriff erforderlich.“ Wenn dieses Problem auftritt, überprüfen Sie Ihre Internetverbindung oder lassen Sie von Ihrem Administrator sicherstellen, dass Ihre Netzwerkfirewall den Zugriff auf Mapbox und erforderliche Karten-APIs zulässt.

Das Symbol ist grau oder inaktiv

Überprüfen Sie Ihre aktive Internetverbindung. Stellen Sie sicher, dass Ihre Netzwerkfirewalls Datenverkehr zu Kartenroutingdiensten zulassen.

Die Auswahlbegrenzung sieht ungleichmäßig oder asymmetrisch aus.

Berechnungen der Fahrzeit basieren auf realen Straßensystemen. Einbahnstraßen, Autobahnen, Abbiegeverbote und örtliche Straßenführungen bilden die endgültige Grenze.

Es sind keine Markierungen ausgewählt.

Stellen Sie sicher, dass Ihre Karte über aktive Markierungen innerhalb des Begrenzungsbereichs verfügt und dass Ihre zugrunde liegenden Daten gültige geografische Koordinaten enthalten. Sie können auch versuchen, den Cursor weiter nach außen zu ziehen, um den Fahrzeitradius zu erweitern.

Die Tastenkombination startet das Fahrzeit-Auswahltool nicht.

Manchmal funktioniert die Tastenkombination möglicherweise nicht wie erwartet. Wenn die Tastenkombination versagt, wählen Sie das Symbol direkt in der Kartensymbolleiste aus.