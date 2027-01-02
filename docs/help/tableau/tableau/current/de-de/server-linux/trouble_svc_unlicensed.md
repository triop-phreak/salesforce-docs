---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 555b4f5cedc1adc5c8097ae7733d0068972bdafcf1056d8c01277a3ef699d5f5
title: Verarbeiten eines unlizenzierten Serverprozesses
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d289c4f7f08a6412dbb89d20bc848dcb9ab98d20a4e6cce5023959453fb4becf
description: Handle an unlicensed server process on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Verarbeiten eines unlizenzierten Serverprozesses

Über verschiedene Statusindikatoren auf der Seite "Status" von Tableau Server erhalten Sie Informationen zum Zustand der Tableau Server-Prozesse. Die orangefarbene Statusmeldung „Nicht lizenziert“ weist darauf hin, dass einer der Serverprozesse keine Lizenzinformationen von Tableau Server abrufen kann.

In der Abbildung unten ist einer der VizQL-Prozesse nicht lizenziert:

![Eine Tabelle, die den aktuellen Status der Tableau Server-Prozesse anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/server_status_orange.png)

Es kann verschieden Gründe dafür geben, warum ein Prozess keine Lizenzierungsinformationen abrufen kann. So können beispielsweise Netzwerkprobleme die Ursache dafür sein, dass ein Prozess, der auf einem weiteren Knoten ausgeführt wird, nicht mit dem Lizenzierungsdienst des Ausgangsknotens kommunizieren kann. Möglicherweise erhält der nicht lizenzierte Prozess aber auch mehr Anfragen als er gleichzeitig akzeptieren kann und kann die Lizenzierungsanforderung daher nicht verarbeiten. Welche Auswirkungen das für die Benutzer hat, hängt davon ab, welcher Prozess seine Lizenz nicht bestätigen kann und ob es andere Instanzen des Prozesses auf einem der Serverknoten gibt. Im Falle des oben genannten nicht lizenzierten VizQL-Prozesses haben einige Benutzer möglicherweise Zugriff auf Ansichten, andere hingegen nicht.

Sie können das Problem lösen, indem Sie Tableau Server zunächst [anhalten](https://help.tableau.com/current/server-linux/de-de/cli_stop_tsm.htm#stop) und anschließend wieder [starten](https://help.tableau.com/current/server-linux/de-de/cli_start_tsm.htm#start).