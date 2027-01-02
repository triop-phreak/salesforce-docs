---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dff87284acd5325667c2787f236f3f582f55933cc22564983031b031de383a0e
title: Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3380d400aa44d2a2e68ce316865e1bd18b2aac5af4ec4103dd022c5de6a56b
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Bridge, um Daten auf dem neuesten Stand zu halten

Für Datenquellen oder virtuelle Verbindungsdaten, auf die Tableau Cloud nicht direkt zugreifen kann, können Sie Tableau Bridge verwenden, um die Daten auf dem neuesten Stand zu halten. Verwenden Sie beispielsweise Bridge, wenn Ihre Datenquelle eine Verbindung zu Daten herstellt, die hinter einer Firewall gehostet werden.

**Hinweis:** Wenn eine Datenquelle eine Verbindung zu zugrunde liegenden Daten herstellt, die in der Cloud gehostet werden und über das öffentliche Internet zugänglich sind, laufen Verbindungen direkt von Tableau Cloud aus.

## Was ist Bridge?

Tableau Bridge ist eine Client-Software, die auf einem Computer in Ihrem Netzwerk ausgeführt wird. Der Client arbeitet mit Tableau Cloud zusammen, um Datenquellen, die eine Verbindung zu Daten eines privaten Netzwerks herstellen, auf die Tableau Cloud nicht direkt zugreifen kann, auf dem neuesten Stand zu halten. Private Netzwerkdaten umfassen lokale Daten und private Netzwerk-Cloud-Daten.

## Funktionsweise

Tableau Bridge funktioniert wie ein Kanal zwischen Daten eines privaten Netzwerks (z. B. Excel-Dateien und SQL Server-Daten) und Tableau Cloud. Der Client kommuniziert mit Tableau Cloud über eine ausgehende verschlüsselte Verbindung, um die Konnektivität zwischen Daten hinter einer Firewall und Ihrer Tableau Cloud\-Site zu ermöglichen.

![zeigt die Konnektivität zwischen Daten hinter einer Firewall und Tableau Cloud](/tableau/current/de-de/pro/desktop/de-de/Img/bridge_basic_overview_cloud2_sz.png)

Weitere Informationen über die Kommunikation von Bridge mit Tableau Cloud finden Sie unter [Tableau Bridge-Sicherheit](https://help.tableau.com/current/online/de-de/to_bridge_security.htm).

## Wer kann es verwenden?

Auch wenn Bridge von jedem autorisierten Benutzer von Tableau Cloud verwendet werden kann, ist Bridge für Benutzer optimiert, die in einer Organisation die folgenden Funktionen ausführen: Site-Administratoren und Datenquellenbesitzer.

**Site-Administratoren** oder Benutzer, die über die Rolle "Site-Administrator" oder "Site-Administrator-Creator" in Tableau Cloud verfügen, können Bridge-Clients einrichten und verwalten. Weitere Informationen finden Sie unter [Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm).

**Besitzer des Inhalts** oder Benutzer, die die Rolle "Creator" oder "Explorer" (kann veröffentlichen) in Tableau Cloud haben, können in der Regel ihre eigenen Inhalte veröffentlichen und verwalten. Besitzer des Inhalts verwenden Bridge, um die Direkt- und Extraktverbindungen zwischen Tableau Cloud und den Daten des privaten Netzwerks zu ermöglichen.

- Bei **Direktverbindungen** wird Bridge automatisch als Teil des Veröffentlichungsprozesses der Datenquelle oder der virtuellen Verbindung erkannt. Die Unterstützung für Direktverbindungen wird durch Pooling ermöglicht.
    
    **Mehr zu Datenquellen:** Den Benutzern wird während des Veröffentlichungsvorgangs die Option angezeigt, die Datenquelle mit einer Direktverbindung zu veröffentlichen. Diese Option ist verfügbar, wenn Direktverbindungen für relationale oder Cloud-Datenbanken unterstützt werden, auf die nur innerhalb des Netzwerks zugegriffen werden kann.
    
    Nachdem der Benutzer die Datenquelle veröffentlicht hat, erleichtert ein verfügbarer Client im Pool die Direktabfragen. Mehr gibt es dazu nicht zu sagen.
    
    Als Erstes veröffentlichen Benutzer eine Datenquelle in Tableau Cloud und wählen die Option zur Aufrechterhaltung einer Direktverbindung. Oder veröffentlichen Sie eine Arbeitsmappe und geben Sie dann eine Live-Verbindung an. Weitere Informationen zum Veröffentlichen von Datenquellen finden Sie unter [Veröffentlichen einer Datenquelle mittels einer Direktverbindung](https://help.tableau.com/current/online/de-de/to_bridge_livequery.htm).
    
    **Hinweis:** Wenn Sie eine Datenquelle veröffentlichen, die eine Verbindung zu einer privaten Cloud-Datenbank herstellt, befolgen Sie die unter [Private Cloud-basierte Datenquellen veröffentlichen](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm) beschriebenen Schritte, um sicherzustellen, dass Bridge verwendet wird, um die Aufgaben der Datenaktualisierung zu erleichtern.
- Für **Extraktverbindungen** können Benutzer Aktualisierungszeitpläne für Datenquellen oder virtuelle Verbindungen einrichten. Weitere Informationen finden Sie unter [Einrichten eines Bridge-Aktualisierungszeitplans](https://help.tableau.com/current/online/de-de/to_sync_schedule.htm).
    
    **Hinweis:** Wenn Sie eine Datenquelle veröffentlichen, die eine Verbindung zu einer Private Cloud-Datenbank herstellt, führen Sie die unter [Zeitpläne für private cloudbasierte Datenquellen einrichten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm) beschriebenen Schritte aus, um Bridge-Aktualisierungszeitpläne zu verwenden.