---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05d730d66f36cbf547c537d5d6210ac990f8f1d5d329fbb6ef7bcd4fd5ab26d0
title: Deaktivieren eines Produktschlüssels
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/de-de/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 652601b7857cba2893c33b871acf9032d9846a18b7dfff86c6b2b169887c842e
description: Deactivate a Tableau Server product key when needed.
---
[Zum Hauptinhalt springen](#main-content)

# Deaktivieren eines Produktschlüssels

Es gibt einige Szenarien, in denen Sie einen Lizenzschlüssel deaktivieren müssen:

- Ändern einer Hardwarekonfiguration
- Ändern von Product Keys
- Verschieben eines Product Keys in eine neue Installation

## Voraussetzungen

Stellen Sie sicher, dass Sie den/die richtigen Product Key(s) entfernen. Sie können Lizenzdetails anzeigen, indem Sie in der CLI [tsm licenses list](https://help.tableau.com/current/server/de-de/cli_licenses_tsm.htm#TSMLicenseList) ausführen.

1. Wenn der Computer, auf dem Tableau Server ausgeführt wird, für die Verbindung mit dem Internet über einen weiterleitenden Proxy konfiguriert wurde, befolgen Sie das Verfahren im Thema [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm), bevor Sie fortfahren.
2. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850
3. Klicken Sie auf **Konfiguration** und danach auf Lizenzierung.
    
    ![Lizenzierungsfenster mit einer Lizenz, die bald abläuft.](/tableau/current/de-de/server/de-de/Img/license_deactivate.png)
4. Wählen Sie den Product Key aus, den Sie deaktivieren möchten, und klicken Sie dann auf Lizenz deaktivieren.
5. Nachdem der Schlüssel deaktiviert wurde, starten Sie Tableau Server neu.
    
    **Hinweis:** Wenn keine anderen Produktschlüssel aktiviert bleiben, bevor der Neustart durchgeführt wird, wird Tableau Server nicht in einem verwendbaren Zustand neu gestartet. In diesem Fall können Sie Tableau Server erst wieder verwenden, wenn Sie in TSM einen neuen Produktschlüssel aktivieren.

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie die folgenden Befehle aus:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`