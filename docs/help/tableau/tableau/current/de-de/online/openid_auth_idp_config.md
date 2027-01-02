---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a87a10346617ef0edabad71055e8a55f6631b296595050feee760d36ed93dbef
title: Konfigurieren des Identitätsanbieters für OpenID Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/de-de/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19f384d66f0bc1748b01fdfcada14140a732e61e5c210627827177a04c41e53a
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren des Identitätsanbieters für OpenID Connect

In diesem Thema wird beschrieben, wie Sie einen Identitätsanbieter (Identity Provider, IdP) für die Verwendung von OpenID Connect (OIDC) mit Tableau Cloud oder Tableau Cloud Manager (TCM) konfigurieren. Dies ist ein Schritt in einem mehrere Schritte umfassenden Prozess. Die folgenden Themen enthalten Informationen zur Konfiguration und Verwendung von OIDC mit Tableau.

1. [OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth.htm) – Übersicht
2. Konfigurieren des Identitätsanbieters für OpenID Connect (Sie befinden sich hier)
3. [Konfigurieren von Tableau Cloud oder TCM für OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm)

Bevor Sie OpenID Connect mit Tableau Cloud und TCM verwenden können, müssen Sie ein Konto bei einem Identitätsanbieter (IdP) und ein Projekt oder eine Anwendung mit dem Identitätsanbieter haben. Beim Konfigurieren von Tableau Cloud und TCM müssen Sie in der Lage sein, die folgenden Informationen anzugeben:

- **Client-ID:**Dies ist der Bezeichner, den der Identitätsanbieter Ihrer Anwendung zugewiesen hat.
- **Client-Geheimnis:** Das ist ein Token, das von Tableau verwendet wird, um die Authentizität der Antwort vom Identitätsanbieter (IdP) zu verifizieren. Dieser Wert ist ein geheimer Schlüssel und sollte sicher aufbewahrt werden.
- **Konfigurations-URL:** Das ist die URL des Discovery-Dokuments (Dokument zur Auffindung der Anbieterkonfiguration), das die OpenID-Anbieter-Metadaten enthält.

**Hinweis:** Um OIDC-Authentifizierung für TCM zu aktivieren, ist eine separate Einrichtung und App-Integration in Tableau Cloud erforderlich.

#### Weiterleitungs-URL

Einige Identitätsanbieter verlangen eine Weiterleitungs-URL für Tableau Cloud-Site oder TCM-Mandanten.

#### Signaturalgorithmus

Tableau Cloud unterstützt RS256 (RSA mit SHA-256).