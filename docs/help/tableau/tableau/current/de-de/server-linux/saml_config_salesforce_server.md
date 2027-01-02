---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e74b243f5dafc0bb25f744d8827b223e8c3f702d8e2ac6a720aa8f1c7b81a7a2
title: Konfigurieren von SAML mit Salesforce-IdP in Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/saml_config_salesforce_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/saml_config_salesforce_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8839dd62bbed34bbf271fab2bed9cefd6b2dff5de622d5dc84bcda9cd44f59d3
description: Configure Salesforce as a SAML identity provider on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von SAML mit Salesforce-IdP in Tableau Server

Dieses Thema enthält Roadmap-Schritte, die beschreiben, wie SAML mit dem Salesforce-IdP in Tableau Server konfiguriert wird.

In diesem Thema wird auch erklärt, wie Sie Lightning Web Component (LWC) aktivieren. Mit LWC können Salesforce-Administratoren eine Tableau-Visualisierung in eine Lightning-Seite einbetten. Wenn SSO für Tableau Viz LWC in Tableau Server konfiguriert ist, dann ist die Benutzererfahrung nahtlos: Nachdem sich der Benutzer bei Salesforce angemeldet hat, funktionieren eingebettete Tableau-Ansichten ohne weitere Authentifizierung bei Tableau Server.

## Aktivieren von Salesforce als SAML-Identitätsanbieter

Wenn Sie Salesforce noch nicht als Identitätsanbieter konfiguriert haben, befolgen Sie die Vorgehensweise unter [Aktivieren von Salesforce als SAML-Identitätsanbieter](https://help.salesforce.com/articleView?id=sf.identity_provider_enable.htm&type=5) auf der Salesforce-Hilfe-Site.

Während des Vorgangs zum Aktivieren von Salesforce als SAML-Identitätsanbieter geben Sie entweder ein Zertifikat an oder Salesforce generiert ein selbstsigniertes Zertifikat zur Verwendung mit SAML. Laden Sie dieses Zertifikat (CRT-Datei) und die zugehörige Anbieter-Metadatendatei (.xml) herunter. Sie benötigen diese Assets im nächsten Schritt.

## Konfigurieren von SAML in Tableau Server

Befolgen Sie mithilfe der Zertifikat- und Metadatendateien, die Sie im vorherigen Schritt heruntergeladen haben, die Vorgehensweise unter [Konfigurieren der serverweiten SAML](https://help.tableau.com/current/server-linux/de-de/config_saml.htm).

Im Rahmen des Konfigurationsprozesses werden Sie eine SAML-Entitäts-ID und eine Anmelde-URL für Tableau Server generieren. Sie benötigen diese Assets für den nächsten Schritt.

(Optional) Nachdem Sie die serverweite SAML konfiguriert haben, können Sie eine sitespezifische SAML in Tableau Server konfigurieren. Siehe [Konfigurieren von standortspezifischer SAML](https://help.tableau.com/current/server-linux/de-de/saml_site_specific.htm).

## Hinzufügen von Tableau Server als externe Client-App oder verbundene App in Salesforce

Um eine Tableau-Integration mit Salesforce zu ermöglichen, müssen Sie zuerst die Anwendungsintegration in Salesforce konfigurieren. Es wird dringend empfohlen, externe Client-Anwendungen zu verwenden. Wenn verfügbar, können Sie mit Salesforce verbundene Apps verwenden.

### Externe Client-App (empfohlen)

Folgen Sie der Vorgehensweise, die unter [Integrieren eines SAML-SSO-Serviceanbieters als externe Client-Anwendung](https://help.salesforce.com/s/articleView?id=xcloud.meta_external_client_app_saml.htm&type=5) in der Salesforce-Hilfe beschrieben ist.

### Verbundene App (veraltet)

> [!WARNING]
> 
> **Wichtig:** Ab der Version Frühjahr 2026 von Salesforce ist die Erstellung verbundener Apps eingeschränkt. Sie können zwar vorhandene verbundene Apps während und nach Frühjahr 2026 weiterhin verwenden, aber die Verwendung externer Client-Apps (oben) wird dringend empfohlen. Weitere Informationen finden Sie in der Salesforce-Hilfe: [Neue verbundene Apps können im Frühjahr 2026 nicht mehr erstellt werden](https://help.salesforce.com/s/articleView?id=005228017), [Erstellen einer externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)und [Migration einer verbundenen App zu einer externen Client-App.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Folgen Sie der Vorgehensweise, die unter [Integrieren von Serviceanbietern als verbundene Anwendungen mit SAML 2.0](https://help.salesforce.com/articleView?id=sf.connected_app_create_saml_sso.htm&type=5) in der Salesforce-Hilfe beschrieben ist.

In diesem Prozess erstellen Sie eine neue verbundene Anwendung (Tableau Server). Es folgen einige wichtige Details:

- Wählen Sie "SAML aktivieren" aus.
- Geben Sie die Entitäts-ID und die Anmelde-URL ein, die Sie bei der Konfiguration von Tableau im vorherigen Abschnitt generiert haben. Standardmäßig lautet die Anmelde-URL `https://<tableauserver>/wg/saml/SSO/index.html`.
- Stellen Sie sicher, dass Sie als IdP-Zertifikat dasselbe Zertifikat auswählen, das Sie beim Aktivieren von Salesforce als SAML-Anbieter angegeben oder generiert haben.
- Damit sich Benutzer von Ihrer Organisation aus bei Tableau Server anmelden können, verwalten Sie den Zugriff auf Ihre verbundene Anwendung, indem Sie die entsprechenden Profile oder Berechtigungssätze zuweisen.

## Aktivieren der Lightning Web Component

Um die Lightning-Webkomponente für SAML SSO in Tableau Server zu aktivieren, müssen Sie die Inframe-Authentifizierung aktivieren. Bevor Sie LWC aktivieren, müssen Sie eine Aktualisierung auf das neueste Wartungsupdate von Tableau Server durchführen. Zwei zusätzliche Versionsdetails sind wichtig:

- Wenn Sie nicht die neueste Wartungsversion ausführen und Ihre Benutzer über Chrome-Browser auf Salesforce Lightning zugreifen, lesen Sie den Tableau KB-Artikel [Eingebettete Ansichten können nach der Aktualisierung auf Chrome 80 nicht geladen werden](https://kb.tableau.com/articles/issue/embedded-views-fail-to-load-after-updating-to-chrome-80?lang=de-de).
- Wenn Sie für die Lightning-Webkomponente die sitespezifische SAML in Tableau Server verwenden, müssen Sie Tableau Server 2020.4 oder höher ausführen.

Nachdem Sie SAML in Tableau Server konfiguriert haben, führen Sie die folgenden TSM-Befehle aus, um die Inframe-Authentifizierung zu aktivieren:

`tsm configuration set -k wgserver.saml.iframed_idp.enabled -v true`

`tsm pending-changes apply`

## Einbetten von Tableau-Ansichten in Salesforce

Nachdem Sie Tableau Server für SSO konfiguriert haben, können Sie die Lightning-Webkomponente in Ihrer Salesforce-Organisation installieren und Tableau-Ansichten einbetten. Weitere Informationen finden Sie unter [Einbetten von Tableau-Ansichten in Salesforce](https://help.tableau.com/current/pro/desktop/de-de/embed_ex_lwc.htm).