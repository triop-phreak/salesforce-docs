---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf04900920b7cb83ca42fbf3923155d44ea12c4e3b753672d3f66e00b928ccc8
title: Verarbeiten eines unlizenzierten Serverprozesses
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c6e56cb906d75bb484e309b1fd85594e1e3c31c03df848ad813a8198e3e6512
description: Handle an unlicensed server process on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verarbeiten eines unlizenzierten Serverprozesses

Über verschiedene Statusindikatoren auf der Seite "Status" von Tableau Server erhalten Sie Informationen zum Zustand der Tableau Server-Prozesse. Die orangefarbene Statusmeldung „Nicht lizenziert“ weist darauf hin, dass einer der Serverprozesse keine Lizenzinformationen von Tableau Server abrufen kann.

In der Abbildung unten ist einer der VizQL-Prozesse nicht lizenziert:

![Eine Tabelle, die den aktuellen Status der Tableau Server-Prozesse anzeigt.](/tableau/next/de-de/server/de-de/Img/server_status_orange.png)

Es kann verschieden Gründe dafür geben, warum ein Prozess keine Lizenzierungsinformationen abrufen kann. So können beispielsweise Netzwerkprobleme die Ursache dafür sein, dass ein Prozess, der auf einem weiteren Knoten ausgeführt wird, nicht mit dem Lizenzierungsdienst des Ausgangsknotens kommunizieren kann. Möglicherweise erhält der nicht lizenzierte Prozess aber auch mehr Anfragen als er gleichzeitig akzeptieren kann und kann die Lizenzierungsanforderung daher nicht verarbeiten. Welche Auswirkungen das für die Benutzer hat, hängt davon ab, welcher Prozess seine Lizenz nicht bestätigen kann und ob es andere Instanzen des Prozesses auf einem der Serverknoten gibt. Im Falle des oben genannten nicht lizenzierten VizQL-Prozesses haben einige Benutzer möglicherweise Zugriff auf Ansichten, andere hingegen nicht.

Sie können das Problem lösen, indem Sie Tableau Server zunächst [anhalten](https://help.tableau.com/v0.0/server/de-de/cli_stop_tsm.htm#stop) und anschließend wieder [starten](https://help.tableau.com/v0.0/server/de-de/cli_start_tsm.htm#start).