---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25d074bd7a977b0158d6d5695f353bb31fe1d0e0d6d1ee0b5981fbde82143e4a
title: Festlegen des Benutzerauthentifizierungstyps für SAML
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/de-de/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 118b62b00e09316de0d5b27a17ad62dcab2f9ce2a4a1652c13f08a7e194933d7
description: Set the authentication method for users on a Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen des Benutzerauthentifizierungstyps für SAML

Auf einer Site, die für Site-spezifisches SAML konfiguriert wurde, können Administratoren den Authentifizierungstyp für Benutzer angeben. Wenn Tableau Server beispielsweise für Site-spezifisches SAML und serverweites SAML konfiguriert wurde, können Administratoren festlegen, welche Benutzer sich mit Site-spezifischem SAML authentifizieren können und welche Benutzer sich über serverweites SAML authentifizieren.

Sie können den Authentifizierungtyp angeben, wenn Sie Benutzer zu Tableau Server hinzufügen, aber auch jederzeit danach.

1. Wenn Sie auf der Tableau Server\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Aktivieren Sie auf der Seite Site-Benutzer die Kontrollkästchen neben den Benutzern, denen Sie einen Authentifizierungstyp zuweisen möchten.
3. Wählen Sie im Menü Aktionen die Option Authentifizierung aus.
    
    ![Ein Aktionsmenü mit der Option zur Authentifizierung.](/tableau/current/de-de/server/de-de/Img/users_set_authentication.png)
4. Wählen Sie im Dialogfeld "Authentifizierung" die Option Site-SAML oder Serverstandard aus.

## Hinweise

- Benutzer, die sich mit dem sitespezifischen SAML-Verfahren authentifizieren, dürfen nur zu einer Site gehören. Falls ein Benutzer zu mehreren Sites gehören muss, wählen Sie die Server-Standardeinstellung als dessen Authentifizierungstyp aus. Abhängig von der Art und Weise, wie das Site-spezifische SAML-Verfahren vom Serveradministrator konfiguriert wurde, handelt es sich bei der Standardeinstellung des Servers um eine lokale Authentifizierung oder eine serverweite SAML-Authentifizierung.
- Wenn Sie die Authentifizierung für einen Benutzer ändern und auf Site-spezifisches SAML festlegen, wird der Benutzer bei der nächsten Anmeldung an die Site Ihres Identitätsanbieters weitergeleitet, um die Anmeldeinformationen anzugeben.