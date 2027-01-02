---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c65b554a3d012995aae4171352885766073a2f1a2da8be6713a8f06f0055e5c
title: SAML
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/saml.md
canonical_url: https://help.tableau.com/current/online/de-de/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82a1dcc5e7f7029fec9a4d39eca82d2ace0021fa6414c97c5f73dddaf81d2605
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[Zum Hauptinhalt springen](#main-content)

# SAML

SAML (Security Assertion Markup Language) ist ein XML-Standard, der sicheren Webdomänen den Austausch von Benutzerauthentifizierungs- und Autorisierungsdaten ermöglicht. Sie können Tableau Cloud oder Tableau Cloud Manager (TCM) so konfigurieren, dass ein externer Identitätsanbieter (IdP) für die Authentifizierung von Benutzern mithilfe von SAML 2.0 verwendet wird. Mit Tableau werden keine Benutzeranmeldeinformationen gespeichert, und die Verwendung von SAML ermöglicht Ihnen das Hinzufügen von Tableau zur Umgebung für die einmalige Anmeldung (SSO) Ihrer Organisation.

Bei der Benutzerauthentifizierung über SAML werden keine Berechtigungen und Autorisierungen für Tableau Cloud\-Inhalte wie Datenquellen und Arbeitsmappen angewendet. Zudem wird der Zugriff auf zugrunde liegende Daten, mit denen Arbeitsmappen und Datenquellen eine Verbindung herstellen, nicht kontrolliert.

**Hinweis:** Tableau Cloud Unterstützt sowohl vom Dienstanbieter initiiertes als auch vom IdP initiiertes SAML in Browsern und in der Tableau Mobile-App. SAML-Verbindungen von Tableau Desktop müssen vom Dienstanbieter initiiert werden.

## Authentifizierungsübersicht

Die folgende Abbildung zeigt die Schritte zur Authentifizierung eines Benutzers mit Single Sign-On in einem typischen durch den Internetdienstanbieter initiierten Ablauf:

![](/tableau/current/de-de/online/de-de/Img/saml_about_cloud.png)

1. Der Benutzer navigiert zur Tableau Cloud\- oder TCM- Anmeldeseite oder klickt auf eine veröffentlichte Arbeitsmappen-URL.
2. Tableau startet den Authentifizierungsprozess durch Umleiten des Clients zum konfigurierten Identitätsprovider.
3. Der IdP fordert den Benutzernamen und das Kennwort des Benutzers vom Benutzer an. Nachdem der Benutzer gültige Anmeldeinformationen übermittelt hat, authentifiziert der IdP den Benutzer.
4. Der IdP gibt die erfolgreiche Authentifizierung in Form einer SAML-Antwort an den Client zurück. Der Client übergibt die SAML-Antwort an Tableau Cloud oder TCM.
5. Tableau Cloud oder TCM überprüft, ob der Benutzername in der SAML-Antwort mit einem im Tableau Cloud-Repository gespeicherten lizenzierten Benutzer übereinstimmt. Wenn eine Übereinstimmung verifiziert wurde, antwortet Tableau Cloud oder TCM dem Client mit dem angeforderten Inhalt oder den angeforderten Informationen.

## Andere Artikel in diesem Abschnitt