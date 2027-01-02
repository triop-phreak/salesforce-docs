---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3a17521f2270d098bcfdd217c091b1081f4e5ad9795fab5eded22b42769a828
title: Salesforce Marketing Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_salesforce_marketing_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_salesforce_marketing_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 659b7a0040baea8fc4c27080771f324a8d68eebddbd9df69c8872a400f60e266
description: Connect Tableau to Salesforce Marketing Cloud and configure the instance for API connections.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Salesforce Marketing Cloud

In diesem Artikel wird beschrieben, wie Sie Tableau mit dem Salesforce Marketing Cloud-Connector verbinden. Zunächst müssen Sie den Connector installieren und die Instanz so konfigurieren, dass sie API-Verbindungen (Application Programming Interface) akzeptiert. Der Marketing Cloud-Connector benötigt ein Plugin (.taco-Datei) und einen Treiber.

**Hinweis:** Multi-Faktor-Authentifizierung (MFA) wird nicht unterstützt.

## Treiber erforderlich

Überprüfen Sie, ob der Treiber auf Ihrem Computer installiert ist. Wenn der Treiber auf Ihrem Computer nicht installiert ist, wird in Tableau im Dialogfeld "Verbindung" eine Meldung mit einem Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers?_ga=2.20630968.1085652253.1659977445-2116059056.1644518172) angezeigt. Auf dieser finden Sie Links zu Treibern und Installationsanweisungen.

## MFA-Problemumgehung

Wenn Sie Probleme bei der Verwendung von MFA mit Salesforce Marketing Cloud haben. Sie müssen zunächst die MFA bei der Web-UI-Anmeldung aktivieren und dann die Schritte in Tableau Exchange befolgen. Die Anweisungen finden Sie hier:

[Salesforce Marketing Cloud](https://extensiongallery.tableau.com/products/695)

### Installation des Connectors

Führen Sie die folgenden Schritte aus, um den Connector in Tableau zu installieren.

1. Suchen Sie in Tableau im Bereich **Verbinden** den Abschnitt **Mit einem Server**.
2. Wählen Sie Mehr und dann in der Verbindungsliste **Salesforce Marketing Cloud** aus. Lassen Sie Tableau ggf. den Connector installieren und neu starten.
3. Geben Sie in dem daraufhin angezeigten Dialogfeld die folgenden Informationen ein:
    1. Geben Sie in Benutzer den Namen des Marketing Cloud API-Benutzers ein.
    2. Geben Sie in Kennwort das Kennwort ein, das mit dem API-Benutzerkonto in Marketing Cloud verknüpft ist.
    3. Geben Sie in Subdomäne die Subdomäne ein, die als Teil des SOAP-Basis-URI in der Konfigurationsübersicht von Marketing Cloud aufgeführt ist (z. B. `https://<<SubDomain>>.soap.marketingcloudapis.com/`).
4. Klicken Sie auf Anmelden, um den Verbindungsaufbau abzuschließen.

## Konfigurieren der Marketing Cloud-Instanz

Für den Marketing Cloud-Connector muss eine API-Integration konfiguriert und entsprechende Berechtigungen erteilt werden. Nach der Konfiguration verfügt Ihre Instanz über einen Subdomain-Wert, der in den Connector-Dialog von Tableau eingegeben werden kann.

Verwenden Sie die [Dokumentation](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/your-subdomain-tenant-specific-endpoints.html "Link zur Dokumentation der Salesforce Marketing Cloud-Unterdomäne") zur Salesforce Marketing Cloud, um Ihre Unterdomäne zu bestimmen.

**Hinweis:** Nur Marketing Cloud-Administratoren können eine Unterdomäne konfigurieren.

## Aktualisieren von Daten

Tableau unterstützt nur Extraktverbindungen für den Marketing Cloud-Connector. Sie können die Daten aktualisieren, indem Sie den Datenextrakt aktualisieren. Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm). Informationen zu Aktualisierungszeitplänen finden Sie unter [Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_schedules.htm).

#### Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.
- Salesforce-Hilfe: [Einrichten von Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5)
- Salesforce-Hilfe: [Aktivieren von Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5)
- Salesforce-Hilfe: [Verwenden von Customer Data Platform-Daten in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)