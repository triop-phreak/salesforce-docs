---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 912a29f7eb738817d6ae824a7abf7ea737e8229c11a90928342140f2e8faffea
title: Hintergrundaufgaben für Extrakte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server/de-de/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d562bcc422dd02459ec65c05931df8e0d6818e86721691dc3bc92eff7d93ddd
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Zum Hauptinhalt springen](#main-content)

# Hintergrundaufgaben für Extrakte

Die Ansicht "Hintergrundaufgaben für Extrakte" zeigt extraktspezifische Aufgaben an, die auf dem Server ausgeführt werden.

![Das Zeitreihendiagramm zeigt die Anzahl der in den letzten sieben Tagen auf dem Server ausgeführten Extraktionen, während das Balkendiagramm die tägliche Anzahl der erfolgreichen und der fehlgeschlagenen Extraktionen veranschaulicht.](/tableau/current/de-de/server/de-de/Img/adminview_extract.png)

## Grundlegendes zu dieser Ansicht

Beachten Sie Folgendes, um diese vorab erstellte Verwaltungsansicht besser zu verstehen:

- In der Tabelle "Auf diesem Server ausgeführte Extrakte" werden die Extrakte aufgelistet, die in dem unter der Zeitachse angegebenen Zeitraum ausgeführt wurden.
- Sie können auf Erfolgreich oder Fehler klicken, um die Tabelle nach Status zu filtern.
- Sie können auch auf eine bestimmte Aufgabe klicken, um das Diagramm "Wie lange haben die Extrakte gedauert?" für die ausgewählte Aufgabe anzuzeigen.
- Die Tabelle "Wie viele Extrakte wurden erfolgreich/mit Fehlern ausgeführt?" wird für den Status (Erfolg oder Fehler) der Aufgabe aktualisiert, die Anzahl der erfolgreichen oder fehlerhaften Extrakte ändert sich jedoch nicht.

### Status

Aufgaben können über einen erfolgreichen oder fehlerhaften Status verfügen.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Symbol</th><th>Beschreibung</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/de-de/Img/icon_adminview_error.png" alt="Fehlersymbol der Administratoransicht."></td><td><b>Error</b> (Fehler): Der Server konnte die Aufgabe nicht vollständig ausführen.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/de-de/Img/icon_adminview_success.png" alt="Erfolgssymbol der Administratoransicht."></td><td><b>Success</b> (Erfolg): Der Server hat die Aufgabe abgeschlossen.</td></tr></tbody></table>

### Anzeigen von Details zu einer Aufgabe

Fahren Sie mit der Maus über das Symbol für Erfolg oder Fehler, um Details zur Aufgabe zu erhalten.

![Informationen zum Status des Datenextrakts.](/tableau/current/de-de/server/de-de/Img/adminview_extract_details.png)