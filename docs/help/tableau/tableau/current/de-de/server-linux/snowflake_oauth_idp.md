---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 051a40672c6520c37be827839e3f1d25de5996edbb2a4203bbcde5f00c808414
title: Externes OAuth für Snowflake
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec2deaa290b009ca2392c55668da98646ef7ce9b1cbac441fec777f2b31f5836
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Externes OAuth für Snowflake

Ab Tableau 2024.3 können Sie OAuth 2.0/OIDC verwenden, um Identitäten von einem externen Identitätsanbieter mit Snowflake zu verbinden.

Je nach Identitätsanbieter sind unterschiedliche Schritte zur Konfiguration der Integration erforderlich. Dies ist eine allgemeine Übersicht der Konfigurationsschritte. Die entsprechenden Details finden Sie in der Dokumentation Ihres jeweiligen Identitätsanbieters. Es wird vorausgesetzt, dass Sie mit der Konfiguration von OAuth vertraut sind und die technischen Details verstehen, die zum Einrichten der Authentifizierung mit einem externen Identitätsanbieter erforderlich sind.

## Konfigurieren des IdP in Snowflake

Informationen zur Konfiguration Ihres IdP finden Sie unter [Übersicht zu External OAuth](https://docs.snowflake.com/de/user-guide/oauth-ext-overview) in der Snowflake-Hilfe.

## Konfigurieren des IdP in Tableau

1. Erstellen Sie OAuth-Clients auf dem IdP für Tableau Desktop und für Tableau Cloud oder Tableau Server. Der Desktop-Client aktiviert [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) und verwendet Weiterleitungen zu `http://localhost`.
2. Erstellen Sie die Tableau OAuth-Konfigurationsdatei. Ausführliche Informationen hierzu finden Sie unter [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) (OAuth-Konfiguration und -Verwendung) auf [Github](https://tableau.github.io/connector-plugin-sdk/docs/oauth). Beispiele dazu finden Sie [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Wir freuen uns über zusätzliche Beispiele für andere IdPs.
    
    - Stellen Sie sicher, dass Sie den Tableau OAuth-Konfigurations-IDs das Präfix „custom\_“ voranstellen.
        
        **Hinweis:** OAuth-Konfigurations-IDs dürfen maximal 36 Zeichen lang sein. IDs, die länger sind, führen vielleicht nicht zu Fehlern, funktionieren aber nicht.
    - Wenn Ihr IdP den dynamischen Localhost-Port unterstützt, deaktivieren Sie `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Wenn Ihr IdP dies nicht unterstützt, fügen Sie mehrere Localhost-Rückruf-URLs zur Zulassungsliste in der Konfigurationsdatei und auf dem IdP hinzu.
3. Installieren Sie die neue Tableau-OAuth-Konfigurationsdatei im Ordner „OAuthConfigs“ der jeweiligen Anwendung auf Desktop-Hosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge). Installieren Sie sie zusätzlich über die Seite mit den Site-Einstellungen auf jeder Tableau Server- und Tableau Cloud-Site, die OAuth verwenden soll. Weitere Informationen dazu finden Sie unter [Custom OAuth Configs on Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) und [Site Level OAuth Clients](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Herstellen einer Verbindung mit Snowflake

Wählen Sie beim Verbinden OAuth und die zuvor installierte OAuth-Konfiguration aus.

![](/tableau/current/de-de/server-linux/de-de/Img/snowflake_connect_oauth.png)

## Okta

Wenn Sie Okta verwenden, ist es besser, einen „benutzerdefinierten Autorisierungsserver“ anstelle des „Organisationsautorisierungsservers“ zu verwenden. Die benutzerdefinierten Autorisierungsserver sind flexibler. Standardmäßig wird ein benutzerdefinierter Autorisierungsserver erstellt, der "Standard" heißt. Die Autorisierungs-URL sollte folgendermaßen aussehen:

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![Okta-Dashboard](/tableau/current/de-de/server-linux/de-de/Img/athena_okta.png)