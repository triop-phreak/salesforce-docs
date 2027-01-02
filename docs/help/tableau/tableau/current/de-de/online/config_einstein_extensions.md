---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5f870ca715bb8999c14c0455b52d4664bfdb2b01d043637494b610216754004
title: Konfigurieren der Einstein Discovery-Integration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/online/de-de/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c62c141d9d6f806ce42d3ac905f81175b136b58eadd8817da3a19f82e7aae84
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren der Einstein Discovery-Integration

Ab März 2021 unterstützt Tableau Cloud die Integration von Einstein Discovery, wodurch die Vorhersagen von Einstein Discovery für Autoren und Betrachter von Dashboards verfügbar sind. Ab Version 2021.2.0 sind Einstein Discovery-Vorhersagen jetzt auch beim Erstellen von Schemas im Web verfügbar.

Einstein Discovery in Tableau wird von [salesforce.com](http://salesforce.com/) unterstützt. Schlagen Sie die geltenden Bedingungen in Ihrer Vereinbarung mit [salesforce.com](http://salesforce.com/) nach.

Weitere Informationen zur Verwendung von Einstein Discovery-Vorhersagen einschließlich Lizenz- und Berechtigungsanforderungen in Tableau finden Sie unter [Integrieren von Einstein Discovery-Vorhersagen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung. Informationen zum Hinzufügen von Vorhersagen in Schemas finden Sie unter [Hinzufügen von Einstein Discovery-Vorhersagen zu Ihrem Schema](https://help.tableau.com/current/prep/de-de/prep_predictions.htm) .

## Einstein Discovery-Dashboarderweiterung

Die Einstein Discovery Dashboarderweiterung ermöglicht es den Autoren von Arbeitsmappen, Echtzeitvorhersagen in Tableau anzuzeigen. Die Dashboard-Erweiterung liefert Vorhersagen interaktiv und bei Bedarf unter Verwendung von Quelldaten in einer Tableau-Arbeitsmappe und einem in Salesforce bereitgestellten Einstein Discovery-basierten Modell.

Standardmäßig gestattet die Tableau Cloud-Sitekonfiguration gespeicherte OAuth-Zugriffstoken, sodass der einzige notwendige Schritt die Konfiguration von Cross-Origin Resource Sharing (CORS) in der Salesforce-Org ist, die Einstein Discovery hostet. Dies erfordert Berechtigungen in der Salesforce-Organisation. Einzelheiten zu den erforderlichen Lizenzen und Berechtigungen finden Sie unter [Voraussetzungen für den Zugriff - Einstein Discovery](https://help.tableau.com/current/pro/desktop/de-de/einstein_discovery_predictions.htm#Requirem). Ausführliche Informationen zum Konfigurieren von CORS in Salesforce finden Sie unter [Konfigurieren von CORS in Salesforce.com für die Einstein Discover-Integration in Tableau Cloud](https://help.tableau.com/current/online/de-de/config_cors_sfdc.htm).

## Einstein Discovery-Analytics-Erweiterung

Mit der Einstein Discovery-Analyseerweiterung können Ihre Benutzer Vorhersagen direkt in von Tableau berechnete Felder einbetten. Ein Skript zur Tabellenberechnung fordert Vorhersagen von einem in Salesforce bereitgestellten Modell an, indem die zugehörige Vorhersage-ID und die für das Modell erforderlichen Eingabedaten übertragen werden. Verwenden Sie den Modell-Manager in Salesforce um ein Tableau-Tabellenberechnungsskript automatisch zu generieren. Fügen Sie dieses Skript anschließend in ein berechnetes Feld für die Verwendung in einer Tableau-Arbeitsmappe ein.

Standardmäßig gestattet die Tableau Cloud-Sitekonfiguration gespeicherte OAuth-Zugriffstoken, sodass der einzige notwendige Schritt die Konfiguration von Cross-Origin Resource Sharing (CORS) in der Salesforce-Org ist, die Einstein Discovery hostet. Dies erfordert Administratorrechte in der Salesforce-Organisation. Weitere Informationen finden Sie unter [Konfigurieren von CORS in Salesforce.com für die Einstein Discover-Integration in Tableau Cloud](https://help.tableau.com/current/online/de-de/config_cors_sfdc.htm).

## Einstein Discovery Tableau Prep-Erweiterung

_In Tableau Server und Tableau Cloud ab Version 2021.2.0 unterstützt_

Mit der Einstein Discovery Tableau Prep-Erweiterung können Benutzer Einstein-Vorhersagen direkt in ihre Schemas einbetten, wenn sie Schemas im Web erstellen.

Standardmäßig lässt die Tableau Cloud-Site-Konfiguration gespeicherte OAuth-Zugriffstoken zu, sodass der einzige erforderliche Schritt darin besteht, Tableau Prep-Erweiterungen für den Server zu aktivieren. Dies erfordert Administratorrechte in der Salesforce-Organisation. Weitere Informationen finden Sie unter [Aktivieren von Tableau Prep-Erweiterungen](https://help.tableau.com/current/server/de-de/web_author_flows.htm).

## Andere Artikel in diesem Abschnitt