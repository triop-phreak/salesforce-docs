---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdde96472cb17becc501bdab63fb5bfc0e95f307e810ca948eab7b328627d55b
title: Google-Authentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/de-de/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0fa45a0deb93c2045f025c876b5218846172116fbe623cbc37608cd124b59ce9
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Zum Hauptinhalt springen](#main-content)

# Google-Authentifizierung

Wenn in Ihrer Organisation Google genutzt wird, können Sie Tableau Cloud oder TCM zum Verwenden von Google-Konten für SSO mit MFA über OpenID Connect aktivieren. Tableau unterstützt die Google-Authentifizierung als Authentifizierungstyp. Wenn Sie Google-Authentifizierung aktivieren, werden Benutzer auf die Google-Anmeldeseite weitergeleitet, damit sie dort ihre Anmeldeinformationen eingeben, die bei Google gespeichert und verwaltet werden.

## Konfigurieren des Authentifizierungstyps

Wenn Google in Ihrer Organisation bereits genutzt wird, legen Sie den Authentifizierungstyp in Tableau Cloud oder TCM auf Google fest.

**Für Tableau Cloud**

1. Melden Sie sich als Site-Administrator bei Tableau Cloud an.
2. Wählen Sie Einstellungen > Authentifizierung aus, klicken Sie auf die Schaltfläche Neue Konfiguration, und wählen Sie in der Dropdown-Liste „Authentifizierung“ den Eintrag Google aus.
    
    **Hinweis:** Wenn Google in der Liste der verfügbaren Optionen nicht aufgeführt wird, ist Google-Authentifizierung für Ihre Site bereits aktiviert.
3. Geben Sie einen Namen für die Konfiguration ein, und klicken Sie auf Speichern.
    
    ![](/tableau/current/de-de/online/de-de/Img/to_site_auth_google.png)
    
    **Hinweis:** Konfigurationen, die vor Januar 2025 (Tableau 2024.3) erstellt wurden, können nicht umbenannt werden.
4. Fügen Sie neue Benutzer so hinzu (oder aktualisieren Sie vorhandene Benutzer so), dass als deren konfigurierter Authentifizierungstyp „Google“ verwendet wird.
    
    - Informationen zum Hinzufügen von Benutzern finden Sie unter [Hinzufügen von Benutzern zu einer Site](https://help.tableau.com/current/online/de-de/sites_addusers.htm).
    - Informationen zum Aktualisieren der Authentifizierungsmethode eines Benutzers finden Sie unter [Festlegen des Benutzerauthentifizierungstyps](https://help.tableau.com/current/online/de-de/users_set_auth_type.htm).

**Für TCM**

1. Melden Sie sich in TCM als Cloud-Admin an.
2. Wählen Sie Einstellungen > Authentifizierung und aktivieren Sie das Kontrollkästchen Zusätzliche Authentifizierungsmethode konfigurieren.
3. Wählen Sie im Dropdown-Menü „Authentifizierung“ Google aus.
4. Fügen Sie neue Benutzer so hinzu (oder aktualisieren Sie vorhandene Benutzer so), dass als deren konfigurierter Authentifizierungstyp „Google“ verwendet wird.
    
    - Informationen zum Hinzufügen von Benutzern finden Sie unter [Verwalten von Benutzern mit Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_users.htm).
    - Informationen zum Aktualisieren der Authentifizierungsmethode eines Benutzers finden Sie unter [Festlegen des Benutzerauthentifizierungstyps](https://help.tableau.com/current/online/de-de/users_set_auth_type.htm).