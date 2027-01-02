---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bbb3019aedcfa5e272957a9653bf045a75e265c0f37813107cadcc1d2561ae0
title: Festlegen des Benutzerauthentifizierungstyps für SAML
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4fdddef567960b34a5ed1d5c7be22d55d7a218fa898bb18487422b2d49744af4
description: Set the authentication method for users on a Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen des Benutzerauthentifizierungstyps für SAML

Auf einer Site, die für Site-spezifisches SAML konfiguriert wurde, können Administratoren den Authentifizierungstyp für Benutzer angeben. Wenn Tableau Server beispielsweise für Site-spezifisches SAML und serverweites SAML konfiguriert wurde, können Administratoren festlegen, welche Benutzer sich mit Site-spezifischem SAML authentifizieren können und welche Benutzer sich über serverweites SAML authentifizieren.

Sie können den Authentifizierungtyp angeben, wenn Sie Benutzer zu Tableau Server hinzufügen, aber auch jederzeit danach.

1. Wenn Sie auf der Tableau Server\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Aktivieren Sie auf der Seite Site-Benutzer die Kontrollkästchen neben den Benutzern, denen Sie einen Authentifizierungstyp zuweisen möchten.
3. Wählen Sie im Menü Aktionen die Option Authentifizierung aus.
    
    ![Ein Aktionsmenü mit der Option zur Authentifizierung.](/tableau/next/de-de/server-linux/de-de/Img/users_set_authentication.png)
4. Wählen Sie im Dialogfeld "Authentifizierung" die Option Site-SAML oder Serverstandard aus.

## Hinweise

- Benutzer, die sich mit dem sitespezifischen SAML-Verfahren authentifizieren, dürfen nur zu einer Site gehören. Falls ein Benutzer zu mehreren Sites gehören muss, wählen Sie die Server-Standardeinstellung als dessen Authentifizierungstyp aus. Abhängig von der Art und Weise, wie das Site-spezifische SAML-Verfahren vom Serveradministrator konfiguriert wurde, handelt es sich bei der Standardeinstellung des Servers um eine lokale Authentifizierung oder eine serverweite SAML-Authentifizierung.
- Wenn Sie die Authentifizierung für einen Benutzer ändern und auf Site-spezifisches SAML festlegen, wird der Benutzer bei der nächsten Anmeldung an die Site Ihres Identitätsanbieters weitergeleitet, um die Anmeldeinformationen anzugeben.