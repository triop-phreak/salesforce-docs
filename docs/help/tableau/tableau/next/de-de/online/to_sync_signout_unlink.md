---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db27b899b5029915606589a6f14730d0eae7211d13ae72d92d10f73bbeb12740
title: Anhalten der Aktualisierung von Daten über Bridge
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34f925438241de7698e4d805993083c525d1448e6600d7b34d9fe8c7b95197bf
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Anhalten der Aktualisierung von Daten über Bridge

Sie können die Aktualisierung von Daten über Tableau Bridge stoppen, wenn Sie Bridge-Zeitpläne ausführen.

Wenn Sie Bridge nicht mehr verwenden, zeigen Ansichten, die von Datenquellen abhängig sind, die auf Bridge angewiesen sind, keine Daten, sondern leere Seiten an.

Bridge-Zeitpläne aus einer älteren Version unterstützen keine Aktualisierungen für virtuelle Verbindungen.

## Ändern des Verbindungstyps einer Aktualisierung, sodass Tableau Cloud verwendet wird

Standardmäßig wird Bridge von Tableau Cloud verwendet, wenn eine veröffentlichte Datenquelle über mehrere Datenverbindungen verfügt. Mit Datenverbindungen von mehreren Typen sind Datenquellen gemeint, die über mindestens eine öffentliche Cloud-Verbindung und eine lokale Verbindung verfügen. Sie können den Verbindungstyp von Extraktaktualisierungen für Bridge-Aktualisierungszeitpläne so bearbeiten, dass Tableau Cloud anstelle von Bridge verwendet wird.

So ändern Sie den Verbindungstyp:

1. Klicken Sie auf der Registerkarte "Verbindungen" der Datenquelle auf Verbindung bearbeiten.
    
    ![In der Liste der Datenverbindungen wird eine Datenquelle mit dem Namen „World Indicators“ angezeigt.](/tableau/next/de-de/online/de-de/Img/bridge_network_edit.png)
2. Damit als Netzwerkverbindungstyp nicht mehr Bridge verwendet wird, wählen Sie **Tableau Cloud** aus. Wenn Bridge als Verbindungstyp verwendet werden soll, wählen Sie **Privates Netzwerk** aus.
    
    **Hinweis**: Sie müssen alle Datenverbindungen, die sich auf die Datenquelle beziehen, auf denselben Verbindungstyp ändern.
    
    ![Im Dialogfeld „Datenverbindung bearbeiten“ können Sie eine Datenverbindung bearbeiten und zwischen Tableau Cloud oder einem privaten Netzwerk wählen.](/tableau/next/de-de/online/de-de/Img/bridge_network_edit_private.png)

## Andere Artikel in diesem Abschnitt