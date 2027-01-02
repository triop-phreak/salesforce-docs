---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c95de916a0df55145062f78f4021ed2f60bf943e6e596a2ce157a5696d6d6422
title: Konfigurieren des Datenzwischenspeichers
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cbf8db18efeddfb7c233d71ad6069d3e44bca859d1ab0be3c04459f808095ff
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren des Datenzwischenspeichers

In Tableau Server veröffentlichte Ansichten sind interaktiv und verfügen manchmal über eine Live-Verbindung zu einer Datenbank. Während Benutzer mit den Ansichten in einem Webbrowser interagieren, werden die Daten, die abgefragt werden, im Cache gespeichert. Bei nachfolgenden Besuchen werden die Daten aus diesem Cache abgerufen, wenn sie verfügbar sind. Standardmäßig geht Tableau Server so vor, dass Daten so lange wie möglich zwischengespeichert und wiederverwendet werden. Sie können dieses Verhalten ändern, indem Sie die Zwischenspeicherungsoption mit dem Befehl `[tsm data-access caching set](https://help.tableau.com/v0.0/server/de-de/cli_data-access.htm#caching-set)` konfigurieren.

1. Ausführen des folgenden Befehls:
    
    `tsm data-access caching set -r <value>`
    
    wobei <value> für eine der folgenden Optionen steht:
    
    - **Niedrige oder leere Zeichenfolge (" )**. Dies ist der Standardwert und gibt an, dass Tableau Server den Cache konfigurieren und immer zwischengespeicherte Daten verwenden soll, wenn verfügbar.
    - <value>. "<value>" legt die maximale Anzahl an Minuten fest, während der Daten zwischengespeichert werden sollten.
    - **immer** oder **0** (null). Diese Werte zeigen an, dass der Tableau-Server immer die neuesten Daten erhalten sollte und dass der Cache bei jedem Neuladen einer Seite aktualisiert werden sollte.
2. Änderungen übernehmen Sie mithilfe des Befehls `tsm pending-changes apply`. Dadurch wird Tableau Server neu gestartet.