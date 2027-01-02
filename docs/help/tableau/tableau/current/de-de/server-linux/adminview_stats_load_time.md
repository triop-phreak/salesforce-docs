---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85a505ad25d8199d4c50d57e798b9c6f965b63e88b08bd2fbd9295b59f252ff6
title: Statistik für Ladezeiten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1b247225ab1538e592ade0cf4de0bf7fd11164efcea6a20153dfe436ec72a8e
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Zum Hauptinhalt springen](#main-content)

# Statistik für Ladezeiten

Die Ansicht "Statistik für Ladezeiten" zeigt Ihnen, welche Ansichten in Bezug auf die Serverleistung am teuersten sind. Sie können nach Ansicht und Zeitraum filtern. Serveradministratoren können nach Site filtern. Mit dem Filter "Ladezeit" können Sie die Ansicht auch auf Grundlage der Ladezeit in Sekunden begrenzen. Ladezeiten gelten für den Server. In Abhängigkeit Ihres Clientbrowsers und des Netzwerks kann die tatsächliche Ladezeit etwas abweichen.

Das Diagramm für die durchschnittlichen Ladezeiten zeigt die durchschnittlichen Ladezeiten für Ansichten auf Grundlage der von Ihnen festgelegten Filter an. Bewegen Sie den Mauszeiger auf einen Punkt, um Details anzuzeigen. Wählen Sie einen Punkt auf der Linie, um den Rest der Ansicht für die Auswahl zu aktualisieren:

![Das Liniendiagramm zeigt die Ladezeiten für Ansichten der letzten Stunde an, während das Streudiagramm die Ladezeiten für einzelne Ansichten visualisiert.](/tableau/current/de-de/server-linux/de-de/Img/adminview_loadtime.png)

Die Ansicht für die genauen Ladezeiten zeigt die genaue Zeit an, die zum Laden der aufgelisteten Ansichten erforderlich ist. Eine vertikale Linie zeigt die durchschnittliche Ladezeit für jede Ansicht an. Wählen Sie eine Markierung aus, um Details einer spezifischen Instanz der geladenen Ansicht anzuzeigen:

![Eine Tabelle mit einer Liste von Ansichten und ihren Ladezeiten.](/tableau/current/de-de/server-linux/de-de/Img/adminview_load_time_exact.png)