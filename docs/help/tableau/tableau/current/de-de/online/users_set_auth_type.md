---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db5471d054d19b1a03c6cba3e7f686f7b7d44f20d16d087c43d8eb227773c120
title: Festlegen des Benutzerauthentifizierungstyps
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/de-de/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18460b2a8b15fba627ea003a8606f946d8eb30d95f90c8ae55ec958aaf6975dd
description: Set the authentication method for users on a Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Festlegen des Benutzerauthentifizierungstyps

Auf einer Google-, OIDC-, Salesforce- oder SAML-fähigen Siteoder Tableau Cloud Manager (TCM)-Mandanten können Site- bzw. Cloud-Administratoren die Authentifizierungsmethode der Benutzer festlegen. Sie können beispielsweise angeben, welche Benutzer mithilfe ihrer SSO-Anmeldeinformationen auf Tableau Cloud oder TCM zugreifen können.

Sie können den Authentifizierungtyp angeben, wenn Sie Benutzer zu Tableau Cloud hinzufügen, aber auch jederzeit danach.

**Für Tableau Cloud**

1. Wenn Sie auf der Tableau Cloud\-Site angemeldet sind, wählen Sie **Benutzer** aus.
2. Aktivieren Sie auf der Seite Benutzer die Kontrollkästchen neben den Benutzern, denen Sie einen Authentifizierungstyp zuweisen möchten.
3. Wählen Sie im Menü Aktionen die Option Authentifizierung aus.
    
    ![Ein Aktionsmenü mit der Option zur Authentifizierung.](/tableau/current/de-de/online/de-de/Img/users_set_authentication.png)
4. Wählen Sie im Dialogfeld "Authentifizierung" die Authentifizierungsmethode oder Tableau mit MFA aus.

**Für TCM**

1. Wenn Sie beim TCM angemeldet sind, wählen Sie **Benutzer** aus.
2. Wählen Sie auf der Seite Benutzer links das Filtersymbol aus und markieren Sie das Kontrollkästchen Nur Cloud-Administratoren anzeigen.
3. Aktivieren Sie die Kontrollkästchen neben den Benutzern, deren Authentifizierungstyp Sie zuweisen oder ändern möchten.
4. Wählen Sie im Menü Aktionen die Option Site-Mitgliedschaft aus.
5. Wählen Sie im Dialogfeld „Site-Mitgliedschaft“ unter dem Dropdown-Menü Authentifizierung für Tableau Cloud Manager die Authentifizierungsmethode oder Tableau mit MFA.

## Hinweise

- Wenn sich in Tableau Cloud die Authentifizierung für die Site ändert, wird auf der Seite „Benutzer“ in der Spalte „Authentifizierung“ ein Warnsymbol angezeigt, wenn einem Benutzer diese Authentifizierungsmethode zugewiesen ist. Seit November 2025 (Tableau 2024.3) wird in der Spalte „Authentifizierung“ für diesen Benutzer „Nicht definiert“ angezeigt, wenn einem Benutzer eine Authentifizierungsmethode zugewiesen wird, deren Konfiguration gelöscht wurde.
    
    **Hinweis:** Möglicherweise wird auch „Nicht definiert“ angezeigt, wenn beim Zuweisen einer Authentifizierungsmethode zu einem Benutzer mithilfe der Tableau REST-API das Attribut `authSetting` anstelle des Attributs `idpConfigurationId` verwendet wurde. Weitere Informationen finden Sie unter den Methoden [Benutzer zur Site hinzufügen](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) und [Benutzer aktualisieren](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_users_and_groups.htm#update_user) in der Tableau REST-API-Hilfe.
- Wenn Sie die Authentifizierung von Tableau mit MFA für einen Benutzer in Google ändern, wird der Benutzer bei der nächsten Anmeldung an die Site Ihres Identitätsanbieters weitergeleitet, um die Anmeldeinformationen bereitzustellen.
- Wenn sich Benutzer mithilfe der Anmeldeinformationen ihres externen Identitätsanbieters anmelden und Sie ihren Authentifizierungstyp in „Tableau mit MFA“ ändern, erhalten sie, sofern sie nicht bereits über Tableau-Anmeldeinformationen verfügen, eine E-Mail von Tableau mit Anweisungen zum Erstellen neuer Tableau-Anmeldeinformationen.
- Tableau empfiehlt, ein dediziertes Site- oder Cloud-Administratorkonto einzurichten, das ständig für die Authentifizierung für Tableau mit MFA konfiguriert ist. Im Falle eines Problems mit Ihrem Identitätsanbieter wird durch ein dediziertes Tableau-Konto sichergestellt, dass Sie immer Zugriff auf Ihre Site haben.
- Weitere Informationen zur Authentifizierungsoption für Tableau mit MFA finden Sie unter [Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/to_security_mfa.htm).