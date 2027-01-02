---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d337fab6d90cec2a0b1d42eb03c86dc918a04d61979d63142377da3423f6e31
title: Konfigurieren von externem OAuth für Snowflake-Verbindungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/snowflake_oauth.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4bff7c6ecc0a90004fc4481827499303289b7c4269ed3aeae33185a2bdbb249
description: Configure external OAuth for Snowflake connections in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von externem OAuth für Snowflake-Verbindungen

Wenn Sie eine Verbindung zu Ihren Snowflake-Daten herstellen, stehen Ihnen drei Authentifizierungsoptionen zur Auswahl.

**OAuth:** Sie können [OAuth](https://docs.snowflake.com/de/user-guide/oauth.html) verwenden, um Föderation von einem IDP zu aktivieren.

**Okta-Benutzername und -Kennwort:** Sie können die IDP-Anmeldeinformationen in die Verbindung einbetten (nur für Okta).

**Benutzername und Kennwort:** Benutzeranmeldeinformationen werden in Snowflake gespeichert.

Für gewöhnlich empfehlen wir die Verwendung von OAuth. Diese Option bietet die beste Kombination aus Funktionalität und Sicherheit.

![Ein Snowflake-Anmeldebildschirm, der zur Eingabe von Serverdetails auffordert.](/tableau/current/de-de/pro/desktop/de-de/Img/SnowflakeConnect1.png)

Mit OAuth erhalten Sie folgende Vorteile:

- Nutzen Sie einen Identitätsanbieter (Identity Provider, IdP), um den Zugriff zu erleichtern.
- Konfigurieren Sie ihn so, dass Single Sign-on verfügbar ist.
- Erzwingen Sie Multi-Faktor-Authentifizierung (MFA).

OAuth 2.0 ist ein branchenübliches Autorisierungsprotokoll.

**Hinweis:** Verwechseln Sie dies nicht mit der **SAML IdP**\-Authentifizierungsoption von Tableau im Verbindungsdialogfeld. Sie sollten die Verbindung mit der Option **Mit OAuth anmelden** herstellen.

Ein wichtiger Aspekt bei Verwendung von OAuth besteht darin, den Zugriff auf Inhalte, die in Tableau Server oder Tableau Cloud veröffentlicht werden, beizubehalten. Wenn Tableau-Inhalte über OAuth live mit Snowflake verbunden werden, müssen Eigentümer die Arbeitsmappenverbindung jedes Mal neu authentifizieren, wenn das Zugriffstoken abläuft (standardmäßig alle 90 Tage).

Weitere Informationen zum Festlegen des Ablauflimits für Zugriffstoken finden Sie im Hilfethema [Snowflake OAuth für Partneranwendungen konfigurieren](https://docs.snowflake.com/de/user-guide/oauth-partner.html#controlling-the-login-frequency). Wenn Sie diesen Zeitraum verlängern müssen, um Fehler in Ihren Tableau-Inhalten zu vermeiden, wenden Sie sich an den [Snowflake-Support](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge), um Unterstützung zu erhalten. Wenn Sie Ihre Inhalte vor Ablauf dieses Zeitraums nicht manuell aktualisieren, kann dies zu einem Fehler führen, wenn die Tableau-Arbeitsmappe versucht, diese zu laden.

## Konfigurieren von OAuth zwischen Snowflake und Tableau

Wenn Sie eine Verbindung zwischen Tableau und Snowflake erstellen, muss für beide OAuth konfiguriert sein.

- **Tableau:**Tableau enthält Anmeldeinformationen für Snowflake, um den Zugriff zu ermöglichen. Dies geschieht automatisch, wenn Sie den Snowflake-Connector in Tableau Cloud und Tableau Desktop sowie Tableau Server der Version 2023.3 und älter verwenden. Daher ist keine zusätzliche OAuth-Konfiguration erforderlich. Weitere Informationen zur Konfiguration von Tableau Server in Version 2024.2 und darüber hinaus finden Sie unter [Konfigurieren von Oauth für Snowflake-Verbindungen](https://help.tableau.com/current/server/de-de/config_oauth_snowflake.htm) in der Tableau-Hilfe.
- **Snowflake:**
    - Für Tableau Desktop und Tableau Cloud sowie Tableau Server der Version 2023.3 und älter müssen Sie [Partnerintegrationen für Snowflake konfigurieren](https://docs.snowflake.com/de/user-guide/oauth-partner.html).
    - Für Tableau Server Versionen 2024.2 und höher müssen Sie [Konfigurieren einer benutzerdefinierten Clientintegration für Snowflake OAuth](https://docs.snowflake.com/en/user-guide/oauth-custom).
- Für Tableau-Versionen 2024.3 und höher können Sie einen Drittanbieter-IdP (externes OAuth) für Snowflake konfigurieren. Weitere Informationen finden Sie unter [Externes OAuth für Snowflake](https://help.tableau.com/current/pro/desktop/de-de/snowflake_oauth_idp.htm).

**Hinweis:** Ab Tableau Server Version 2020.4 kann Ihre OAuth-Verbindung AWS PrivateLink oder Azure Private Link verwenden. Weitere Informationen finden Sie unter [Konfigurieren von OAuth für Snowflake-Verbindungen](https://help.tableau.com/current/server/de-de/config_oauth_snowflake.htm).

## Über die Verwendung von SSO mit OAuth

Single Sign-on (SSO) fügt zusätzlich zur OAuth-Authentifizierung eine weitere Sicherheitsebene hinzu. Ein separater IdP, der für SSO konfiguriert ist, verwaltet die Authentifizierung für alle Zugriffsaktivitäten in allen Anwendungen für Ihre Organisation. Alle Anmeldeanfragen werden an den SSO-Server weitergeleitet, der ein gemeinsames Anmeldedialogfeld anzeigt und die Anmeldeinformationen des Benutzers anhand einer zentralen Datenbank überprüft.

> [!TIP]
> 
> **Tipp:** Sie können gespeicherte Anmeldeinformationen verwenden, um nicht erneut zur Kennworteingabe aufgefordert zu werden. Weitere Informationen finden Sie unter [Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen](https://help.tableau.com/current/online/de-de/manage_stored_credentials.htm).

## Konfigurieren von OAuth zwischen Okta und Snowflake

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><p>Snowflake verwendet Okta als Standard-IdP, der Zugriffstoken bereitstellt und Identitäten authentifiziert. Sie müssen für die OAuth- und SSO-Funktionen Einstellungen in Snowflake und Okta konfigurieren.</p><p>In Okta definieren Sie Okta als einen OAuth-Authentifizierungsserver und geben Snowflake als eine OAuth-Ressource an. Führen Sie die in diesem Snowflake-Hilfethema aufgeführten Schritte aus: <a href="https://docs.snowflake.com/de/user-guide/admin-security-fed-auth-configure-idp.html" target="_blank">Konfigurieren eines Identitätsanbieters (IdP) für Snowflake</a>.</p></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/SnowflakeSSO.jpg" alt="Anmelden bei Snowflake per SSO."></td></tr></tbody></table>

## Über die Verwendung von MFA mit OAuth

Die Multi-Faktor-Authentifizierung (MFA) führt eine weitere Sicherheitsebene ein. Es sind mindestens zwei verschiedene Identifizierungsmethoden erforderlich, bevor der Benutzer auf eine Ressource zugreifen kann. Zu den Methoden können gehören:

- Ein Kennwort
- Ein Token von einem zweiten Gerät
- Biometrie (z. B. Fingerabdruck oder Augenscan)
- Antwort auf eine Sicherheitsfrage

Sie können optional Multi-Faktor-Authentifizierung (MFA) mit Okta oder einem anderen IdP für Ihre Verbindungen zwischen Tableau und Snowflake einrichten. Weitere Informationen zum Konfigurieren von MFA mit Okta finden Sie in der [Okta-Hilfe](https://help.okta.com/).

## Andere Verbindungsoptionen

Wenn Sie über Tableau Desktop eine Verbindung mit Snowflake herstellen, stehen Ihnen zwei weitere Optionen zur Verfügung:

<table style="width: 100%; border: 0px;"><colgroup><col style="width: 415px;"><col></colgroup><tbody><tr><td><ul><li>Benutzername und Kennwort für Okta</li><li>Benutzername und Kennwort</li></ul></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/SnowflakeConnect1.png" alt="Ein Snowflake-Anmeldebildschirm, der zur Eingabe von Serverdetails auffordert."></td></tr></tbody></table>

Die Option Benutzername und Kennwort für Okta funktioniert nur, wenn Okta Ihr Identitätsanbieter ist und MFA für Benutzer in Okta deaktiviert ist. Die Option Benutzername und Kennwort für Okta unterstützt zwar SSO, jedoch nicht MFA. In diesem Fall wird für die Veröffentlichung mit eingebetteten Anmeldeinformationen ein bestimmter Benutzer verwendet, aber Sie können keine benutzerspezifischen "Viewer-Anmeldeinformationen" verwenden, wenn Sie Okta-SAML verwenden.

Wenn Sie die Option für Authentifizierung via Benutzername und Kennwort für Okta auswählen, müssen Sie die URL für Ihre Okta-Instanz in das Textfeld SAML IdP eingeben. Diese wird als Authentikator an den Treiber übergeben. Es gibt andere Optionen für dieses Feld, aber bei Verwendung von Authentifizierung via Benutzername und Kennwort für Okta unterstützen wir nur die Übergabe des IDP-URL-Werts. Weitere Informationen finden Sie in der Snowflake-Dokumentation zu [Verbundauthentifizierung und SSO](https://docs.snowflake.com/en/user-guide/admin-security-fed-auth-overview "Link zu Snowflake-Dokumenten zu Verbundauthentifizierung und SSO").

In der Vergangenheit haben einige Kunden die Option „[Externer Browser](https://docs.snowflake.com/de/user-guide/admin-security-fed-auth-use.html#browser-based-sso)“ mit SAML IdP als Problemumgehung verwendet, um zwischen Tableau Desktop und Snowflake SSO zu realisieren. Bei Tableau Server, Tableau Cloud oder Tableau Bridge funktioniert das nicht. Es wird empfohlen, stattdessen die OAuth-Verbindung zu verwenden.

Die Option **Benutzername und Kennwort** verwendet das von Snowflake gespeicherte Kennwort. Diese Option erfordert, dass sich Benutzer jedes Mal mit ihren Anmeldeinformationen erneut authentifizieren, wenn sie eine Verbindung zu Snowflake herstellen, oder dass diese Anmeldeinformationen eingebettet werden.

### Häufig gestellte Fragen

Warum schlagen meine veröffentlichten Snowflake-Extrakte nach einiger Zeit fehl?

Möglicherweise ist Ihr OAuth-Zugriffstoken abgelaufen. Sie müssen sich manuell erneut bei der Datenquelle authentifizieren, um das Token zu aktualisieren. Wenn Sie die Lebensdauer dieser Token in Zukunft verlängern müssen, können Sie sich an den [Snowflake-Support](https://community.snowflake.com/s/article/How-To-Submit-a-Support-Case-in-Snowflake-Lodge) wenden.

Wie wähle ich beim Veröffentlichen einer Snowflake-Datenquelle zwischen den Optionen "Benutzer auffordern" und "Einbetten von Anmeldeinformationen"?

Wenn Sie möchten, dass Benutzer, die auf die Datenquelle zugreifen, beim Herstellen einer Verbindung mit der Datenquelle und dem zugehörigen Inhalt eigene Anmeldeinformationen verwenden, verwenden Sie die Option **Benutzer auffordern**. Sie können Anmeldeinformationen einbetten, damit jeder, der auf diese Datenquelle zugreift, diese spezifischen Anmeldeinformationen verwendet. Diese Methode funktioniert ähnlich wie die Verwendung eines "Dienstkontos".

**Wie kann ich die Sicherheit auf Zeilenebene nutzen, die ich in Snowflake eingerichtet habe?**

Wenn Benutzer aufgefordert werden, ihre eigenen Anmeldeinformationen einzugeben, um von Tableau aus auf Snowflake zuzugreifen, werden diese Anmeldeinformationen den Berechtigungen zugeordnet, über die sie im Snowflake-Konto verfügen.

### Siehe auch

- [OAuth-Verbindungen](https://help.tableau.com/current/server/de-de/protected_auth.htm): Erfahren Sie mehr über die OAuth-Unterstützung mit Tableau.
- [OAuth (Snowflake-Hilfe)](https://docs.snowflake.com/de/user-guide/oauth.html): Erfahren Sie mehr über Snowflake mit OAuth.
- [Zusammenfassung der Sicherheitsfeatures (Snowflake-Hilfe)](https://docs.snowflake.com/de/user-guide/admin-security.html): Hier finden Sie Informationen darüber, wie Snowflake OAuth, SSO und andere Sicherheitsfunktionen unterstützt.
- [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm): Erfahren Sie, wie Sie persönliche Zugriffstoken erstellen und widerrufen.