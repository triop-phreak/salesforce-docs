---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 910519416223aeb56b9cf34900ea0679b75959dd83755ca4396c72f22e1cc264
title: Veröffentlichen einer Datenquelle im privaten Netzwerk mit einer Direktverbindung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ec08ea8aa36bcb9770bdf949fb09557af486d8ef9838c34fc880ba6ae0cd285
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Veröffentlichen einer Datenquelle im privaten Netzwerk mit einer Direktverbindung

Dieses Thema beschreibt, wie ein Datenquellenbesitzer eine Datenquelle veröffentlichen kann, die eine Direktverbindung zu privaten Netzwerkdaten verwendet. Datenquellen, die eine Verbindung mit privaten Netzwerkdaten (einschließlich private Cloud-Daten) herstellen, basieren auf Tableau Bridge. Bei den in diesem Thema beschriebenen Aufgaben wird davon ausgegangen, dass Bridge bereits eingerichtet wurde und von Ihrem Site-Administrator verwaltet wird.

- Bridge unterstützt es, Daten für Datenquellen, die in Arbeitsmappen eingebettet sind, auf dem neuesten Stand zu halten. Informationen zum Veröffentlichen einer Arbeitsmappe mit eingebetteten Datenquellen finden Sie unter [Verwendung eingebetteter Datenquellen](https://help.tableau.com/current/online/de-de/to_bridge_eds.htm).
- Informationen zum Veröffentlichen einer privaten cloudbasierten Datenquelle, die eine Direktverbindung nutzt, finden Sie unter [Herstellen einer Verbindung zu Private Cloud-Daten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm).
- Informationen zum Veröffentlichen einer virtuellen Verbindung mit einer Direktverbindung finden Sie unter [Erstellen einer virtuellen Verbindung](https://help.tableau.com/current/online/de-de/dm_vconn_create_conn.htm##select-table-mode-live-or-extract).

## Veröffentlichen einer Datenquelle

Im folgenden Verfahren wird beschrieben, wie Sie eine Datenquelle veröffentlichen können, die eine Direktverbindung verwendet. Um Direktverbindungen zu Datenquellen zu unterstützen, die eine Verbindung zu privaten Netzwerkdaten herstellen, verwendet Bridge eine Funktion, die als "Live-Abfragen" bezeichnet wird. Um die Datenquelle auf dem neuesten Stand zu halten, fragt Bridge die Datenbank direkt ab und gibt die Ergebnisse der Abfrage zur Verwendung mit der Datenquelle zurück.

1. Erstellen Sie in Tableau Desktop Ihre Datenquelle.
2. Wählen Sie Server > Datenquelle veröffentlichen aus, um den Veröffentlichungsprozess zu starten. Wenn Sie sich noch nicht bei Tableau Cloud angemeldet haben, werden Sie dazu aufgefordert.
3. Konfigurieren Sie im Dialogfeld "Datenquelle in Tableau Cloud veröffentlichen" die verschiedenen Optionen für Ihre Datenquelle, und führen Sie unbedingt die folgenden Schritte aus:
    
    - Klicken Sie unter Authentifizierung auf Bearbeiten, und wählen Sie Eingebettetes Kennwort oder RunAs-Serverkonto aus, je nach angezeigten Optionen.
    - Abhängig von den Daten, mit denen die Datenquelle verbunden ist, oder davon, wie Sie die Datenquelle konfiguriert haben, kann das Dialogfeld standardmäßig eine Direktverbindung veröffentlichen oder Ihnen die Möglichkeit geben, eine Direktverbindung oder einen Extrakt zu veröffentlichen. Wenn Ihnen Optionen angezeigt werden, wählen Sie Direktverbindung aufrechterhalten aus.
4. Klicken Sie auf die Schaltfläche Veröffentlichen. Daraufhin wird ein Browserfenster für Tableau Cloud geöffnet.
5. Klicken Sie im Dialogfeld „Veröffentlichung abgeschlossen“ auf die Schaltfläche Fertig.