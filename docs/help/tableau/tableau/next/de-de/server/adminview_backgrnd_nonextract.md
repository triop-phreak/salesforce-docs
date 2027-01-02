---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fcaa454c36c0606657bb85d5f479395e0af3355442d4d3695b0a23cc5a83eec7
title: Hintergrundaufgaben für Nicht-Extrakte
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03f4ac3dccb24d581e857dcdfb2c5e9ef8c21cad3156eec4b4cc34e5432df4d1
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Zum Hauptinhalt springen](#main-content)

# Hintergrundaufgaben für Nicht-Extrakte

Die Ansicht für die Hintergrundaufgaben für Nicht-Extrakte zeigt Aufgaben an, die vom Server ausgeführt werden, die nicht mit der von Extrakten in Zusammenhang stehen. Beispielsweise , bearbeitete OAuth-Verbindungen, Abonnementbenachrichtigungen usw.

![Ein Zeitreihendiagramm zeigt die Gesamtzahl der abgeschlossenen und abgebrochenen Hintergrundaufgaben der letzten 24 Stunden an, während eine umfassende Tabelle jede Aufgabe und ihre Ausführungshäufigkeit auflistet.](/tableau/next/de-de/server/de-de/Img/adminview_nonextract.png)

Eine Tabelle listet die Aufgaben auf, die im angegebenen Zeitraum ausgeführt wurden. Klicken Sie auf Erfolgreich oder Fehler, um die Tabelle anhand ihres Status zu filtern. Wählen Sie eine bestimmte Aufgabe in der Tabelle Wie viele Aufgaben wurden in dieser Site erfolgreich bzw. mit Fehlern beendet? aus, um das Diagramm Welche Hintergrundaufgaben wurden in dieser Site ausgeführt? für die ausgewählte Aufgabe zu aktualisieren.

Aufgaben können über einen erfolgreichen oder fehlerhaften Status verfügen. Fahren Sie mit der Maus über das Symbol für Erfolg oder Fehler, um Details zur Aufgabe zu erhalten.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Symbol</th><th>Beschreibung</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/de-de/Img/icon_adminview_error.png" alt="Fehlersymbol der Administratoransicht."></td><td><b>Error</b> (Fehler): Der Server konnte die Aufgabe nicht vollständig ausführen.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server/de-de/Img/icon_adminview_success.png" alt="Erfolgssymbol der Administratoransicht."></td><td><b>Success</b> (Erfolg): Der Server hat die Aufgabe abgeschlossen.</td></tr></tbody></table>

Zu den einsehbaren Aufgabendetails zählen ID, Status, Priorität, Erstellungsdatum, Start- und Abschlusszeit. Darüber hinaus können Sie die zugehörige Laufzeit anzeigen: die Gesamtlaufzeit des Hintergrundauftrags, darunter die Laufzeit des Auftrags sowie der Mehraufwand für den Hintergrundauftrag, also etwa für die Initialisierung und Bereinigung. Sie können auch sehen, auf welcher Hintergrundprozesskomponente der Auftrag ausgeführt wird.

## Andere Artikel in diesem Abschnitt