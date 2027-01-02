---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0db82e6d07c2c541da6bd21c5bc64d4f673306d054fd8f39340dd62a52057198
title: Anhalten der Aktualisierung von Daten über Bridge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/current/online/de-de/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e289df010bc99e71f2c20e355ec9ba5fae6cdcea778978164ac928da081e90d3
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
    
    ![In der Liste der Datenverbindungen wird eine Datenquelle mit dem Namen „World Indicators“ angezeigt.](/tableau/current/de-de/online/de-de/Img/bridge_network_edit.png)
2. Damit als Netzwerkverbindungstyp nicht mehr Bridge verwendet wird, wählen Sie **Tableau Cloud** aus. Wenn Bridge als Verbindungstyp verwendet werden soll, wählen Sie **Privates Netzwerk** aus.
    
    **Hinweis**: Sie müssen alle Datenverbindungen, die sich auf die Datenquelle beziehen, auf denselben Verbindungstyp ändern.
    
    ![Im Dialogfeld „Datenverbindung bearbeiten“ können Sie eine Datenverbindung bearbeiten und zwischen Tableau Cloud oder einem privaten Netzwerk wählen.](/tableau/current/de-de/online/de-de/Img/bridge_network_edit_private.png)

## Andere Artikel in diesem Abschnitt