---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b8672bed401acbfa58b6cbbdda73670bd8cb626e2ae3c0c79d28145b0299a5f
title: Ansichtenverkehr
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 696304c729d656e2d60c9132621242017a66a2f8ccfc3bc98192c4895154f553
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Zum Hauptinhalt springen](#main-content)

# Ansichtenverkehr

Mit der Ansicht "Ansichtenverkehr" können Sie anzeigen, wie viel Ihres Benutzerdatenverkehrs zu den Ansichten gelangt.

Sie können filtern, welche Informationen angezeigt werden und aus welchem Zeitrahmen sie stammen, indem Sie die Ansicht, die Arbeitsmappe und den Zeitraum auswählen. Serveradministratoren können die Site angeben.

![Zwei Liniendiagramme zeigen die Gesamtzahl der Aufrufe nach Tag und Uhrzeit für zwei unterschiedliche Benutzer.](/tableau/next/de-de/server/de-de/Img/adminview_user_traffic_views.png)

In zwei Zeitachsen oben in der Ansicht wird gezeigt, wie Ansichten über einen von Ihnen angegebenen Zeitraum (standardmäßig die letzten 7 Tage) verwendet werden:

- Wie hoch ist die Gesamtzahl der Ansichten pro Tag? – Zeigt die Gesamtanzahl der Ansichten pro Tag auf Grundlage von Ihnen festgelegten Filtern. Bewegen Sie Ihren Mauszeiger auf einen Punkt in der Linie, um die Anzahl der Ansichten anzuzeigen. Wählen Sie den Punkt aus, um die anderen Abschnitte der Ansicht auf Grundlage Ihrer Auswahl zu aktualisieren.
- Wie hoch ist die Gesamtzahl der Ansichten nach Uhrzeit? – Zeigt die Anzahl der Ansichten nach Tageszeit an. Die Filter und Auswahl wirken sich auf dieses Diagramm aus.

Zwei Balkendiagramme unten in der Ansicht zeigen nach dem Filter Minimum Ansichten gefilterte Ergebnisse oben in der Ansicht an. Diese zeigen Ihnen die Ansichten an, auf die am häufigsten zugegriffen wird, sowie die Benutzer, die am häufigsten auf Ansichten zugreifen. Nur jene Ansichten und Benutzer mit Zählern, die über den minimalen Ansichtsanzahlwert hinausgehen oder diesem entsprechen, werden angezeigt:

- Welche Ansichten werden am häufigsten angezeigt? – Eine Liste der am häufigsten besuchten Ansichten. Wie bei den anderen Abschnitten der Ansicht sind die Informationen durch Filter und die Auswahl beschränkt, die Sie vorgenommen haben.
- Wer am häufigsten auf die Ansichten zugreift – Zeigt die Benutzer an, die am häufigsten auf die Ansichten zugreifen. Die Option ist durch Filter und der von Ihnen getroffenen Auswahl beschränkt.