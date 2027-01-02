---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37e8a20316134bb5144caae0503fa66e8f24dfb8c689f998e97e044247c61296
title: Ansichtenverkehr
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a32ea9b2f7cfb0df8776831946ee9a76728b7061e1af8a4a224665313b40ce3b
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Zum Hauptinhalt springen](#main-content)

# Ansichtenverkehr

Mit der Ansicht "Ansichtenverkehr" können Sie anzeigen, wie viel Ihres Benutzerdatenverkehrs zu den Ansichten gelangt.

Sie können filtern, welche Informationen angezeigt werden und aus welchem Zeitrahmen sie stammen, indem Sie die Ansicht, die Arbeitsmappe und den Zeitraum auswählen. Serveradministratoren können die Site angeben.

![Zwei Liniendiagramme zeigen die Gesamtzahl der Aufrufe nach Tag und Uhrzeit für zwei unterschiedliche Benutzer.](/tableau/current/de-de/server-linux/de-de/Img/adminview_user_traffic_views.png)

In zwei Zeitachsen oben in der Ansicht wird gezeigt, wie Ansichten über einen von Ihnen angegebenen Zeitraum (standardmäßig die letzten 7 Tage) verwendet werden:

- Wie hoch ist die Gesamtzahl der Ansichten pro Tag? – Zeigt die Gesamtanzahl der Ansichten pro Tag auf Grundlage von Ihnen festgelegten Filtern. Bewegen Sie Ihren Mauszeiger auf einen Punkt in der Linie, um die Anzahl der Ansichten anzuzeigen. Wählen Sie den Punkt aus, um die anderen Abschnitte der Ansicht auf Grundlage Ihrer Auswahl zu aktualisieren.
- Wie hoch ist die Gesamtzahl der Ansichten nach Uhrzeit? – Zeigt die Anzahl der Ansichten nach Tageszeit an. Die Filter und Auswahl wirken sich auf dieses Diagramm aus.

Zwei Balkendiagramme unten in der Ansicht zeigen nach dem Filter Minimum Ansichten gefilterte Ergebnisse oben in der Ansicht an. Diese zeigen Ihnen die Ansichten an, auf die am häufigsten zugegriffen wird, sowie die Benutzer, die am häufigsten auf Ansichten zugreifen. Nur jene Ansichten und Benutzer mit Zählern, die über den minimalen Ansichtsanzahlwert hinausgehen oder diesem entsprechen, werden angezeigt:

- Welche Ansichten werden am häufigsten angezeigt? – Eine Liste der am häufigsten besuchten Ansichten. Wie bei den anderen Abschnitten der Ansicht sind die Informationen durch Filter und die Auswahl beschränkt, die Sie vorgenommen haben.
- Wer am häufigsten auf die Ansichten zugreift – Zeigt die Benutzer an, die am häufigsten auf die Ansichten zugreifen. Die Option ist durch Filter und der von Ihnen getroffenen Auswahl beschränkt.