---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae60d46dfaed182c47f0aeb3ed062aa9894f0cefe00449d75197fb71a9364f59
title: Konfigurieren von externem OAuth für Impala
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f44a23d05fbf8322f06772fa01964c90cdc12a5b126b98d911d0818716ddabd9
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von externem OAuth für Impala

Seit Tableau 2025.3 für Tableau Desktop und Tableau Server, und seit 2026.1 für Tableau Cloud können Sie OAuth 2.0/OIDC für verwenden, um Identitäten von einem externen Identitätsanbieter mit Impala zu verbinden.

Je nach Identitätsanbieter sind unterschiedliche Schritte zur Konfiguration der Integration erforderlich.Dies ist ein allgemeiner Überblick.

## Konfigurieren eines IDP für Impala

Informationen über das Konfigurieren Ihres IdP für Impala finden Sie unter [Configuring OAuth Authentication](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Link zu Cloudera-Dokumenten über das Konfigurieren von OAuth für Impala") (Konfigurieren von OAuth-Authentifizierung) in der Cloudera-Dokumentation.

## Konfigurieren des Identitätsanbieters (IDP)

1. Erstellen Sie OAuth-Clients auf dem IdP für Tableau Desktop und Tableau Server oder Tableau Cloud.Der Tableau Desktop\-Client sollte [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) aktivieren und `http://localhost`\-Weiterleitungen verwenden.
2. Erstellen Sie die Tableau-OAuth-Konfigurationsdateien.Ausführliche Informationen hierzu finden Sie unter [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) (OAuth-Konfiguration und -Verwendung) auf [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-Dokumentation auf GitHub"). Beispiele dazu finden Sie [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-Beispiele auf GitHub.").Wir freuen uns über Beispiele für andere IDPs.
    
    1. Achten Sie darauf, den Tableau-OAuth-Konfigurations-IDs die Zeichenfolge „`custom_`“ voranzustellen.
        
        **Hinweis:** OAuth-Konfigurations-IDs dürfen maximal 36 Zeichen lang sein.IDs, die länger sind, führen vielleicht nicht zu Fehlern, funktionieren aber nicht.
    2. Wenn Ihr IDP den dynamischen Localhost-Port unterstützt, deaktivieren Sie `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Wenn Ihr IdP dies nicht unterstützt, fügen Sie mehrere Localhost-Rückruf-URLs zur Zulassungsliste in der Konfigurationsdatei und auf dem IdP hinzu.
3. Installieren Sie die neuen Tableau-OAuth-Konfigurationsdateien auf Desktop-Hosts in dem `OAuthConfigs`\-Ordner, der mit den einzelnen Anwendungen verknüpft ist (Tableau Desktop, Tableau Prep Builder, Tableau Bridge), und auf jeder Tableau Server\- und Tableau Cloud\-Site, die OAuth verwenden wird, über die Seite „Site-Einstellungen“.Weitere Informationen dazu finden Sie unter [Custom OAuth Configs on Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) und [Site Level OAuth Clients](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Herstellen einer Verbindung zu Impala

Der Benutzer muss Mit OAuth anmelden wählen und dann den zuvor installierten OAuth-Anbieter auswählen.

![](/tableau/current/de-de/server-linux/de-de/Img/impala_oauth_connect.png)