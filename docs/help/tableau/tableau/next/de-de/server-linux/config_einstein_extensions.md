---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9fda625caa59e4b24cb16b89eda6ea77b7ed601de63ca2a1b56ef462313bdf8
title: Konfigurieren der Einstein Discovery-Integration
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f43cdfd4fac54cecf7a3d83f7dc925b9872d00e2a72bb0fc6ea09d0d552977b
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Einstein Discovery-Integration

Ab Version 2021.1.0 unterstützt Tableau Server die Integration von Einstein Discovery, wodurch die Vorhersagen von Einstein Discovery für Autoren und Betrachter von Arbeitsmappen und Dashboards verfügbar sind. Ab Version 2021.2.0 sind Einstein Discovery-Vorhersagen jetzt auch beim Erstellen von Schemas im Web verfügbar.

Einstein Discovery in Tableau wird von [salesforce.com](http://salesforce.com/) unterstützt. Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](http://salesforce.com/) nach.

Um Einstein Discovery in Tableau Server zu integrieren, müssen Sie mehrere Schritte durchführen, einige in Tableau Server und einige in der Salesforce-Organisation, in der Einstein Discovery läuft. In dieser Übersicht werden diese Schritte sowohl für Dashboard-Erweiterungen, Analyse-Erweiterungen als auch für Tableau Prep-Erweiterungen, und es werden Links zu spezifischen Themen mit Schritten zum Abschließen der Serverkonfiguration bereitgestellt.

Weitere Informationen zur Verwendung von Einstein Discovery-Vorhersagen einschließlich Lizenz- und Berechtigungsanforderungen in Tableau finden Sie unter [Integrieren von Einstein Discovery-Vorhersagen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung. Informationen zum Hinzufügen von Vorhersagen in Schemas finden Sie unter [Hinzufügen von Einstein Discovery-Vorhersagen zu Ihrem Schema](https://help.tableau.com/current/prep/de-de/prep_predictions.htm) .

## Einstein Discovery-Dashboarderweiterungen

Die Einstein Discovery Dashboarderweiterung ermöglicht es den Autoren von Arbeitsmappen, Echtzeitvorhersagen in Tableau anzuzeigen. Die Dashboard-Erweiterung liefert Vorhersagen interaktiv und bei Bedarf unter Verwendung von Quelldaten in einer Tableau-Arbeitsmappe und einem in Salesforce bereitgestellten Einstein Discovery-basierten Modell.

Um Tableau Server entweder für die Einstein Discovery-Dashboarderweiterung zu konfigurieren müssen Sie Folgendes tun:

1. In Tableau Server:
    1. Aktivieren Sie in Tableau Server gespeicherte OAuth-Tokens für Datenverbindungen und Erweiterungen. [Gespeicherte Zugriffstoken erlauben](https://help.tableau.com/v0.0/server-linux/de-de/allow_saved_tokens.htm)
    2. Aktivieren Sie die Dashboarderweiterungen für den Server. Siehe [Verwalten von Dashboard- und Visualisierungs-Erweiterungen in Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/dashboard_extensions_server.htm)
2. In Salesforce, in der Organisation, die Einstein Discovery ausführt:
    1. [Konfigurieren von CORS in Salesforce.com für die Einstein Discover-Integration in Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/config_cors_sfdc.htm).
    2. Erstellen Sie in der Salesforce-Organisation, in der Tableau CRM ausgeführt wird, eine verbundene App. Siehe [Schritt 1: Konfigurieren der App-Integration in Salesforce](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#createSF-connectedApp).
3. Konfigurieren Sie in Tableau Server den Server für gespeicherte SF OAuth-Anmeldeinformationen mithilfe von Informationen aus der verbundenen App. [Schritt 2: Konfigurieren von Tableau Server für Salesforce.com-OAuth](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery-Analyse-Erweiterungen

Mit der Einstein Discovery-Analyseerweiterung können Ihre Benutzer Vorhersagen direkt in von Tableau berechnete Felder einbetten. Ein Skript zur Tabellenberechnung fordert Vorhersagen von einem in Salesforce bereitgestellten Modell an, indem die zugehörige Vorhersage-ID und die für das Modell erforderlichen Eingabedaten übertragen werden. Verwenden Sie den Modell-Manager in Salesforce um ein Tableau-Tabellenberechnungsskript automatisch zu generieren. Fügen Sie dieses Skript anschließend in ein berechnetes Feld für die Verwendung in einer Tableau-Arbeitsmappe ein.

Um Tableau Server für die Einstein Discovery-Dashboarderweiterung zu konfigurieren müssen Sie Folgendes tun:

1. In Tableau Server:
    1. Aktivieren Sie in Tableau Server gespeicherte OAuth-Tokens für Datenverbindungen und Erweiterungen. [Gespeicherte Zugriffstoken erlauben](https://help.tableau.com/v0.0/server-linux/de-de/allow_saved_tokens.htm)
    2. Aktivieren Sie Analyse-Erweiterungen für den Server und konfigurieren Sie einen Verbindungstyp. Siehe: [Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/v0.0/server-linux/de-de/config_r_tabpy.htm).
2. Erstellen Sie in der Salesforce-Organisation, in der Einstein Discovery ausgeführt wird, eine verbundene App. Siehe [Schritt 1: Konfigurieren der App-Integration in Salesforce](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#createSF-connectedApp).
3. Konfigurieren Sie in Tableau Server den Server für gespeicherte SF OAuth-Anmeldeinformationen mithilfe von Informationen aus der verbundenen App. [Schritt 2: Konfigurieren von Tableau Server für Salesforce.com-OAuth](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Einstein Discovery Tableau Prep-Erweiterungen

_In Tableau Server und Tableau Cloud ab Version 2021.2.0 unterstützt_

Mit der Einstein Discovery Tableau Prep-Erweiterung können Benutzer Einstein-Vorhersagen direkt in ihre Schemas einbetten, wenn sie Schemas im Web erstellen.

Um Tableau Server oder Tableau Cloud für die Einstein Discovery Tableau Prep-Erweiterung zu konfigurieren, müssen Sie Folgendes tun:

1. In Tableau Server:
    1. Aktivieren Sie in Tableau Server gespeicherte OAuth-Tokens für Datenverbindungen und Erweiterungen. Siehe [Gespeicherte Zugriffstoken erlauben](https://help.tableau.com/v0.0/server-linux/de-de/allow_saved_tokens.htm)
    2. Aktivieren Sie die Tableau Prep-Erweiterungen für den Server. Siehe [Aktivieren von Tableau Prep-Erweiterungen](https://help.tableau.com/v0.0/server-linux/de-de/web_author_flows.htm#prep_extensions) .
2. Erstellen Sie in der Salesforce-Organisation, in der Einstein Discovery ausgeführt wird, eine verbundene App. Siehe [Schritt 1: Konfigurieren der App-Integration in Salesforce](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#createSF-connectedApp).
3. Konfigurieren Sie in Tableau Server den Server für gespeicherte SF OAuth-Anmeldeinformationen mithilfe von Informationen aus der verbundenen App. [Schritt 2: Konfigurieren von Tableau Server für Salesforce.com-OAuth](https://help.tableau.com/v0.0/server-linux/de-de/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## Andere Artikel in diesem Abschnitt