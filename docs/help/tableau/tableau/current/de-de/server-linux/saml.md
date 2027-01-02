---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3eda0292cb8f23fde5c9ef783763a367105428e987d032273ae21e371dae4896
title: SAML
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/saml.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5af2d3c62bd3393f97225ce2ed304ac416e751e0f112262055c24e7fc7b6c6b7
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Zum Hauptinhalt springen](#main-content)

# SAML

SAML (Security Assertion Markup Language) ist ein XML-Standard, der sicheren Webdomänen den Austausch von Benutzerauthentifizierungs- und Autorisierungsdaten ermöglicht. Sie können Tableau Server so konfigurieren, dass ein externer Identitätsanbieter (IdP) für die Authentifizierung von Benutzern mithilfe von SAML 2.0 verwendet wird. Mit Tableau werden keine Benutzeranmeldeinformationen gespeichert, und die Verwendung von SAML ermöglicht Ihnen das Hinzufügen von Tableau zur Umgebung für die einmalige Anmeldung (SSO) Ihrer Organisation.

Sie können SAML serverweit verwenden oder Sites individuell konfigurieren. Hier finden Sie eine Übersicht über diese Optionen:

- **Serverweite SAML-Authentifizierung**. Eine einzelne SAML IdP-Anwendung übernimmt die Authentifizierung für alle Tableau Server-Benutzer. Verwenden Sie diese Option, wenn Ihr Server nur über die Site "Standard" verfügt, da es in diesem Fall nicht erforderlich ist, eine standortspezifische SAML zu konfigurieren. Sie können serverweites SAML auch in Umgebungen mit mehreren Standorten verwenden, aber Benutzer sind Site-übergreifend auf einen einzelnen IdP beschränkt.
- **Serverweite lokale Authentifizierung und Site-spezifische SAML-Authentifizierung**. In einer Umgebung mit mehreren Sites können sich Benutzer, die auf Site-Ebene nicht für die SAML-Authentifizierung aktiviert sind, mit der lokalen Authentifizierung anmelden.
- **Serverweite SAML-Authentifizierung und Site-spezifische SAML-Authentifizierung**. In einer Umgebung mit mehreren Sites authentifizieren sich alle Benutzer über SAML IdP mit Konfiguration auf Site-Ebene, und Sie geben ein SAML-Standard-IdP für Benutzer an, die zu mehreren Sites gehören.

Wenn Sie Site-spezifische SAML verwenden möchten, müssen Sie vor dem Konfigurieren individueller Sites serverweite SAML konfigurieren. Serverseitiges SAML muss nicht aktiviert werden, damit standortspezifisches SAML funktioniert; jedoch ist eine entsprechende Konfiguration erforderlich.

Bei der Benutzerauthentifizierung über SAML werden keine Berechtigungen und Autorisierungen für Tableau Server\-Inhalte wie Datenquellen und Arbeitsmappen angewendet. Zudem wird der Zugriff auf zugrunde liegende Daten, mit denen Arbeitsmappen und Datenquellen eine Verbindung herstellen, nicht kontrolliert.

**Hinweise:**

- Tableau Server unterstützt sowohl vom Dienstanbieter initiierte SAML als auch vom IdP initiierte SAML im Browser und in der Tableau Mobile-App. SAML-Verbindungen von Tableau Desktop müssen vom Dienstanbieter initiiert werden.
- Identitätspools, ein Tool zur Ergänzung und Unterstützung zusätzlicher Optionen für die Benutzerbereitstellungs- und -authentifizierung, die Sie möglicherweise in Ihrer Organisation benötigen, unterstützen nur OIDC-Authentifizierung (OpenID Connect). Weitere Informationen finden Sie unter [Bereitstellen und Authentifizieren von Benutzern mithilfe von Identitätspools](https://help.tableau.com/current/server-linux/de-de/identity_pools.htm).

## Authentifizierungsübersicht

Die folgende Abbildung zeigt die Schritte zur Authentifizierung eines Benutzers mit Single Sign-On in einem typischen durch den Internetdienstanbieter initiierten Ablauf:

![Single Sign-On über SAML](/tableau/current/de-de/server-linux/de-de/Img/saml_about.png)

1. Der Benutzer navigiert zur Tableau Server\- Anmeldeseite oder klickt auf eine veröffentlichte Arbeitsmappen-URL.
2. Tableau startet den Authentifizierungsprozess durch Umleiten des Clients zum konfigurierten Identitätsprovider.
3. Der IdP fordert den Benutzernamen und das Kennwort des Benutzers vom Benutzer an. Nachdem der Benutzer gültige Anmeldeinformationen übermittelt hat, authentifiziert der IdP den Benutzer.
4. Der IdP gibt die erfolgreiche Authentifizierung in Form einer SAML-Antwort an den Client zurück. Der Client übergibt die SAML-Antwort an Tableau Server.
5. Tableau Server überprüft, ob der Benutzername in der SAML-Antwort mit einem im Tableau Server-Repository gespeicherten lizenzierten Benutzer übereinstimmt. Wenn eine Übereinstimmung verifiziert wurde, antwortet Tableau Server dem Client mit dem angeforderten Inhalt.

## Andere Artikel in diesem Abschnitt