---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aa5ec27af71869a91245159b542f4f2e6b504c32c48dfa7dfc028b735c89c9c
title: Verbinden von Web-Authoring in Tableau Cloud mit der Salesforce Data Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/de-de/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 327e7f1d53873e64ccbbdaa5f31654240daa9b866f5d9dfb040ea6967936f959
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verbinden von Web-Authoring in Tableau Cloud mit der Salesforce Data Cloud

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Der Salesforce Data Cloud-Connector wurde im Oktober 2023 in Tableau Cloud veröffentlicht. Dieser Connector verbindet Tableau nahtlos mit Data Cloud und ist für Tableau Desktop, Tableau Cloud, Tableau Server und Tableau Prep verfügbar. Im Vergleich zum älteren CDP-Connector lässt sich mit dem Salesforce Data Cloud-Connector einfacher eine Verbindung herstellen. Er hat Objektbeschriftungen anstelle von API-Namen und verfügt über beschleunigte Abfragen.

**Hinweis:** Data Cloud hieß zuvor Customer Data Platform (CDP). Der Customer Data Platform-Connector wurde im Oktober 2023 verworfen, war seit Juni 2024 für neue Verbindungen in Tableau Cloud nicht mehr verfügbar und wurde seit Oktober 2024 vollständig aus Tableau Cloud entfernt. Vorhandene Assets, die den CDP-Connector verwenden, müssen mit dem Salesforce Data Cloud-Connector neu erstellt werden.

Führen Sie die folgenden Schritte aus, um das Web-Authoring in Tableau Cloud mit der Customer Data Platform zu verbinden.

1. Wählen Sie auf einer Seite Erkunden die Option Neu und dann Arbeitsmappe. Oder wählen Sie das Menü Daten und dann Neue Datenquelle.
2. Wählen Sie im Fenster Herstellen einer Verbindung zu Daten die Registerkarte Connectoren aus.
3. Wählen Sie Salesforce Data Cloud aus.
4. Melden Sie sich an und erlauben Sie den Zugriff, wenn Sie dazu aufgefordert werden.
5. Wählen Sie den Datenspeicherplatz aus. Datenräume stellen eine logische Trennung der Daten in Data Cloud dar. Datenräume gibt es in Salesforce erst ab der Version vom Juni 2023.
6. Verwenden Sie Objekt, um nach dem Typ des Data Cloud-Objekts zu filtern, oder wählen Sie Alle Objekte aus.