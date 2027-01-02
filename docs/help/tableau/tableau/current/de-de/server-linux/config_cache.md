---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5be6872f60ae52e18d7dcc86290cb40edf962becc06336802bad49a5239ff22d
title: Konfigurieren des Datenzwischenspeichers
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dae083c94dca487f2448e6b0beccdb226da7ae39480b22a7ba0a52989e71fc8
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren des Datenzwischenspeichers

In Tableau Server veröffentlichte Ansichten sind interaktiv und verfügen manchmal über eine Live-Verbindung zu einer Datenbank. Während Benutzer mit den Ansichten in einem Webbrowser interagieren, werden die Daten, die abgefragt werden, im Cache gespeichert. Bei nachfolgenden Besuchen werden die Daten aus diesem Cache abgerufen, wenn sie verfügbar sind. Standardmäßig geht Tableau Server so vor, dass Daten so lange wie möglich zwischengespeichert und wiederverwendet werden. Sie können dieses Verhalten ändern, indem Sie die Zwischenspeicherungsoption mit dem Befehl `[tsm data-access caching set](https://help.tableau.com/current/server-linux/de-de/cli_data-access.htm#caching-set)` konfigurieren.

1. Ausführen des folgenden Befehls:
    
    `tsm data-access caching set -r <value>`
    
    wobei <value> für eine der folgenden Optionen steht:
    
    - **Niedrige oder leere Zeichenfolge (" )**. Dies ist der Standardwert und gibt an, dass Tableau Server den Cache konfigurieren und immer zwischengespeicherte Daten verwenden soll, wenn verfügbar.
    - <value>. "<value>" legt die maximale Anzahl an Minuten fest, während der Daten zwischengespeichert werden sollten.
    - **immer** oder **0** (null). Diese Werte zeigen an, dass der Tableau-Server immer die neuesten Daten erhalten sollte und dass der Cache bei jedem Neuladen einer Seite aktualisiert werden sollte.
2. Änderungen übernehmen Sie mithilfe des Befehls `tsm pending-changes apply`. Dadurch wird Tableau Server neu gestartet.