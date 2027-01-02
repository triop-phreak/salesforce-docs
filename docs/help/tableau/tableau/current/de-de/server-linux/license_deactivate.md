---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 433f5335a4202941485b3e279c6effb87d034a1d061a27449a97a3d81bc13a2a
title: Deaktivieren eines Produktschlüssels
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e2f3e2624150c0b52bf4d7ae442ff48b2026a63e88df45e38e71e0e42f497f1
description: Deactivate a Tableau Server product key when needed.
---
[Zum Hauptinhalt springen](#main-content)

# Deaktivieren eines Produktschlüssels

Es gibt einige Szenarien, in denen Sie einen Lizenzschlüssel deaktivieren müssen:

- Ändern einer Hardwarekonfiguration
- Ändern von Product Keys
- Verschieben eines Product Keys in eine neue Installation

## Voraussetzungen

Stellen Sie sicher, dass Sie den/die richtigen Product Key(s) entfernen. Sie können Lizenzdetails anzeigen, indem Sie in der CLI [tsm licenses list](https://help.tableau.com/current/server-linux/de-de/cli_licenses_tsm.htm#TSMLicenseList) ausführen.

1. Öffnen Sie TSM in einem Browser:
    
    https://<tsm-computer-name>:8850
2. Klicken Sie auf **Konfiguration** und danach auf Lizenzierung.
    
    ![Lizenzierungsfenster mit einer Lizenz, die bald abläuft.](/tableau/current/de-de/server-linux/de-de/Img/license_deactivate.png)
3. Wählen Sie den Product Key aus, den Sie deaktivieren möchten, und klicken Sie dann auf Lizenz deaktivieren.
4. Nachdem der Schlüssel deaktiviert wurde, starten Sie Tableau Server neu.
    
    **Hinweis:** Wenn keine anderen Produktschlüssel aktiviert bleiben, bevor der Neustart durchgeführt wird, wird Tableau Server nicht in einem verwendbaren Zustand neu gestartet. In diesem Fall können Sie Tableau Server erst wieder verwenden, wenn Sie in TSM einen neuen Produktschlüssel aktivieren.

1. Öffnen Sie als Administrator eine Eingabeaufforderung auf dem Primärknoten (d.h. auf dem Knoten, auf dem TSM installiert ist).
2. Führen Sie die folgenden Befehle aus:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`