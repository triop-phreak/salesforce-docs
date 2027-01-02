---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2336f38129db269ae6bb9937851d70a00ed3501df6f5a88946823e60c9157cee
title: Salesforce-Authentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/de-de/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1858f2e07ac8f0dd2c6d2f0c1a02db535f2f4ecd69c640168a2577ffaec2963
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Salesforce-Authentifizierung

Wenn in Ihrer Organisation Google genutzt wird, können Sie Tableau Cloud oder Tableau Cloud Manager (TCM) zum Verwenden von Salesforce-Konten für SSO mit MFA über OpenID Connect aktivieren. Seit dem Frühjahr 2021 unterstützt Tableau die Salesforce-Authentifizierung als neuen Authentifizierungstyp. Seit Oktober 2024 unterstützt TCM die Salesforce-Authentifizierung.

Wenn Sie die Salesforce-Authentifizierung aktivieren, werden die Benutzer auf die Salesforce-Anmeldeseite geleitet, um Ihre bei Salesforce gespeicherten und verwalteten Anmeldeinformationen einzugeben. Dieses Szenario unterstützt auch Szenarien, in denen Salesforce die Authentifizierung mit einem anderen Identitätsanbieter verbindet.

## Voraussetzung für den Benutzernamen

Der Benutzername, der in Ihrer Salesforce-Organisation verwendet wird, muss mit dem Feld „Benutzername“ in Tableau Cloud oder TCM übereinstimmen. Beide Benutzernamen liegen im E-Mail-Format vor, dürfen jedoch nicht als E-Mail-Adressen verwendet werden. Überprüfen Sie, ob diese Attribute übereinstimmen. Wenn dies nicht der Fall ist, konfigurieren Sie den Salesforce-Authentifizierungstyp und lesen Sie dann den Abschnitt unten – [Nicht übereinstimmende Benutzernamen](#mismatch).

## Ändern und Konfigurieren des Authentifizierungstyps

Wenn Salesforce in Ihrer Organisation bereits verwendet wird, erfolgt das Festlegen des Authentifizierungstyps auf Salesforce in Tableau Cloud or TCM in drei Schritten:

**Für Tableau Cloud**

1. Installieren Sie in Salesforce das [Tableau Cloud-Paket für verbundene Anwendungen](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Damit sich Benutzer über Ihre Organisation in Tableau Cloud anmelden können, verwalten Sie den Zugriff auf Ihre verbundene Anwendung, indem Sie die entsprechenden Profile oder Berechtigungssätze zuweisen. Legen Sie für die verbundene Anwendung außerdem als vorab vom Administrator genehmigt fest. Weitere Informationen hierzu finden Sie unter [Verwalten sonstiger Zugriffseinstellungen für eine verbundene Anwendung](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=de_DE).
2. Wechseln Sie in Tableau Cloud zur Salesforce-Authentifizierung, indem Sie die folgenden Schritte ausführen:
    
    1. Melden Sie sich in Tableau Cloud als Site-Administrator an.
    2. Wählen Sie Einstellungen > Authentifizierung, klicken Sie auf das Symbol Neue Konfiguration und wählen Sie Salesforce aus dem Dropdown-Menü „Authentifizierung“.
    3. Geben Sie einen Namen für die Konfiguration ein.  
        
        **Hinweis:** Konfigurationen, die vor Januar 2025 (Tableau 2024.3) erstellt wurden, können nicht umbenannt werden.
    4. (Optional) Wenn Sie Ihre Salesforce-Organisation so konfiguriert haben, dass für die Benutzeranmeldung eine benutzerdefinierte Domäne verwendet wird, müssen Sie Tableau Cloud so konfigurieren, dass Benutzer auf die Anmeldeseite umgeleitet werden. Klicken Sie auf Meine Domäne bearbeiten..., um Ihre Salesforce-Domäne vom Typ „Meine Domäne“ einzugeben Tableau Cloud überprüft die Domäne und fügt sie dann als Anmelde-URL hinzu.
    
    ![](/tableau/current/de-de/online/de-de/Img/to_site_auth_salesforce.png)
3. Fügen Sie neue Benutzer so hinzu (oder aktualisieren Sie alle vorhandene Benutzer so), dass Salesforce als ihr konfigurierter Authentifizierungstyp verwendet wird.
    
    - Informationen zum Hinzufügen von Benutzern finden Sie unter [Hinzufügen von Benutzern zu einer Site](https://help.tableau.com/current/online/de-de/sites_addusers.htm).
    - Informationen zum Aktualisieren der Authentifizierungsmethode eines Benutzers finden Sie unter [Festlegen des Benutzerauthentifizierungstyps](https://help.tableau.com/current/online/de-de/users_set_auth_type.htm).

**Für TCM**

1. Installieren Sie in Salesforce das [Tableau Cloud-Paket für verbundene Anwendungen](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Damit sich Benutzer über Ihre Organisation in TCM anmelden können, verwalten Sie den Zugriff auf Ihre verbundene Anwendung, indem Sie die entsprechenden Profile oder Berechtigungssätze zuweisen. Legen Sie für die verbundene Anwendung außerdem als vorab vom Administrator genehmigt fest. Weitere Informationen hierzu finden Sie unter [Verwalten sonstiger Zugriffseinstellungen für eine verbundene Anwendung](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=de_DE).
2. Wechseln Sie in TCM zur Salesforce-Authentifizierung, indem Sie die folgenden Schritte ausführen:
    
    1. Melden Sie sich in TCM als Cloud-Administrator an.
    2. Wählen Sie Einstellungen > Authentifizierung und aktivieren Sie das Kontrollkästchen Zusätzliche Authentifizierungsmethode konfigurieren.
    3. Wählen Sie im Dropdown-Menü „Authentifizierung“ Salesforce aus.
    4. (Optional) Wenn Sie Ihre Salesforce-Organisation so konfiguriert haben, dass für die Benutzeranmeldung eine benutzerdefinierte Domäne verwendet wird, müssen Sie TCM so konfigurieren, dass Benutzer auf die Anmeldeseite umgeleitet werden. Klicken Sie auf Meine Domäne bearbeiten..., um Ihre Salesforce-Domäne vom Typ „Meine Domäne“ einzugeben TCM überprüft die Domäne und fügt sie dann als Anmelde-URL hinzu.
3. Fügen Sie neue Benutzer so hinzu (oder aktualisieren Sie alle vorhandene Benutzer so), dass Salesforce als ihr konfigurierter Authentifizierungstyp verwendet wird.
    
    - Informationen zum Hinzufügen von Benutzern finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).
    - Informationen zum Aktualisieren der Authentifizierungsmethode eines Benutzers finden Sie unter [Festlegen des Benutzerauthentifizierungstyps](https://help.tableau.com/current/online/de-de/users_set_auth_type.htm).

## Problembehebung

### Nicht übereinstimmende Benutzernamen

Wenn vorhandene Benutzer in Tableau Cloud Benutzernamen verwenden, die nicht mit ihren entsprechenden Benutzernamen in Salesforce übereinstimmen, gehen Sie wie folgt vor:

1. Ändern Sie den vorhandenen Tableau Cloud-Benutzer in eine Site-Rolle vom Typ "Unlicensed" (Unlizenziert), um zu verhindern, dass er Lizenzen in Anspruch nimmt.
2. Fügen Sie den neuen Tableau Cloud-Benutzer für Salesforce-Authentifizierung hinzu und stellen Sie dabei sicher, dass der Benutzername mit dem Benutzernamen in Ihrer Salesforce-Organisation übereinstimmt.
3. Falls erforderlich, migrieren Sie bestehende Inhalte, die dem alten Benutzernamen in Tableau Cloud gehören, zu dem neuen Benutzer.

### Erfolglose Anmeldung mit OAUTH\_APP\_BLOCKED in der Rückgabe-URL

Dieses Problem tritt auf, wenn ein Benutzer, für den die Salesforce-Authentifizierung konfiguriert ist, versucht, sich anzumelden und nicht umgeleitet wird. In Tableau Cloud wird eine Meldung angezeigt:

Die Anmeldung war nicht erfolgreich. Versuchen Sie es erneut.

Wenn diese Meldung weiterhin angezeigt wird, notieren Sie sich die unten stehenden Statusinformationen und senden Sie sie an den Kundensupport.

Zudem enthält die Rückgabe-URL im Browser des Benutzers die folgende Zeichenfolge:

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Dies weist darauf hin, dass die verbundene Anwendung in Salesforce von Ihrer Organisation blockiert wird. Einige sicherheitsbewusste Salesforce-Kunden blockieren alle verbundenen Anwendungen und implementieren eine API-Zulassungslistenfunktion, die verhindert, dass die verbundene Anwendung ausgeführt wird.

Um dieses Problem zu beheben, müssen Sie sicherstellen, dass die verbundene Anwendung [Tableau Online – Salesforce User Login via OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) (Tableau Cloud – Salesforce-Benutzeranmeldung über OIDC) installiert ist und darauf die entsprechenden Benutzerprofile und Berechtigungssätze angewendet wurden.  
Für weitere Informationen siehe:

- [Verwalten des Zugriffs auf eine verbundene Anwendung](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Verwalten sonstiger Zugriffseinstellungen für eine verbundene Anwendung](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### Konfigurationsname kann nicht bearbeitet werden

Konfigurationen, die vor Januar 2025 (Tableau 2024.3) erstellt wurden, können nicht umbenannt werden..