---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f9c1f50d418b531b1f0876627a566538300223fb5ac1283de31b6527700a378
title: Konfigurieren von SCIM mit Microsoft Entra ID
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/scim_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/de-de/scim_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66b32083f4f62535f668b15014d241f9c70ed1b70b4098d0fff7adc0de0a5757
description: Configure SCIM user and group provisioning with Microsoft Entra ID.
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von SCIM mit Microsoft Entra ID

Sie können mithilfe von Microsoft Entra ID (auch bekannt als Azure Active Directory (AD)) die Benutzerverwaltung konfigurieren, Gruppen bereitstellen und Site-spezifische Tableau Cloud\-Rollen zuweisen.

Während Sie die folgenden Schritte durchführen, kann es hilfreich sein, die Entra-ID-Dokumentation griffbereit zu haben. Siehe dazu das Tutorial [Konfigurieren von Tableau Cloud für die automatische Benutzerbereitstellung](https://docs.microsoft.com/de-de/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial).

**Hinweise:**

- Wenn Sie die Bereitstellung für Ihre Anwendung bereits aktiviert haben und aktualisieren möchten, um den Tableau SCIM 2.0-Endpunkt zu verwenden, lesen Sie den Microsoft-Artikel [Aktualisieren einer Tableau Cloud\-Anwendung](https://docs.microsoft.com/en-us/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial#update-a-tableau-cloud-application-to-use-the-tableau-cloud-scim-20-endpoint). Wenn Sie die Bereitstellung für eine neue Instanz der Tableau Cloud\-Anwendung einrichten, führen Sie die folgenden Schritte aus.

- Diese Schritte beziehen sich auf eine Anwendung eines Drittanbieters und können ohne unser Wissen geändert werden. Wenn die hier beschriebenen Schritte nicht mit den in Ihrem Identitätsanbieter-Konto angezeigten Bildschirmen übereinstimmen, können Sie den allgemeinen Artikel [SCIM](https://help.tableau.com/current/online/de-de/scim_config_online.htm) gemeinsam mit der IdP-Dokumentation verwenden.
- Die Konfigurationsschritte im IdP erfolgen möglicherweise in einer anderen Reihenfolge als in Tableau.

## Schritt 1: Voraussetzungen erfüllen

Für die SCIM-Funktionalität ist es erforderlich, dass Sie Ihre Site für die Unterstützung von SAML, OIDC oder Google-SSO (Single Sign-On) konfigurieren.

1. Für die Verwendung von SAML-Authentifizierung führen Sie die Schritte durch, die im Abschnitt „Hinzufügen von Tableau Cloud zu Ihren Microsoft Entra ID-Anwendungen“ in [Konfigurieren von SAML mit Microsoft Entra ID](https://help.tableau.com/current/online/de-de/saml_config_azure_ad.htm) aufgeführt sind.
2. Für die Verwendung von OIDC-Authentifizierung führen Sie die Schritte durch, die unter [Konfigurieren von Tableau Cloud oder TCM für OpenID Connect](https://help.tableau.com/current/online/de-de/openid_auth_server_config.htm) aufgeführt sind.
3. Nachdem Sie Tableau Cloud aus dem Azure Marketplace hinzugefügt haben, bleiben Sie noch im Entra-Portal und in Tableau Cloud angemeldet, wobei die folgenden Seiten angezeigt werden sollten:
    
    - In Tableau Cloud die Seite Einstellungen > Authentifizierung.
    - Im Entra-Portal die Seite Tableau Cloud Anwendung > Bereitstellung.

## Schritt 2: Aktivieren von SCIM-Unterstützung

Gehen Sie wie folgt vor, um SCIM-Unterstützung (Cross-domain Identity Management) mit Microsoft Entra ID zu aktivieren. Siehe auch den Abschnitt [Hinweise und Einschränkungen für die SCIM-Unterstützung mit Azure Active Directory](#azure-ad-support-notes) unten.

**Hinweis:** Verwenden Sie für die Schritte im Entra-Portal die Tableau Cloud-App aus der Galerie.

### In Tableau Cloud

1. Melden Sie sich als Site-Administrator bei Ihrer Tableau Cloud-Site an und wählen Sie Einstellungen > Authentifizierung aus.
2. Gehen Sie wie folgt vor:
    
    1. Klicken Sie auf der Seite Authentifizierung unter System für die domänenübergreifende Identitätsverwaltung (SCIM) auf die Schaltfläche **Neue Konfiguration**.
    2. Führen Sie im Dialogfeld Neue SCIM-Konfiguration Folgendes aus:
        
        1. Geben Sie einen Namen für die SCIM-Konfiguration ein.
        2. Kopieren Sie die Basis-URL, die in den SCIM-Einstellungen Ihres IdP verwendet werden soll.
        3. Wählen Sie im Dropdown-Menü Authentifizierung die -Authentifizierungskonfiguration aus, die mit SCIM verknüpft werden soll.
        4. Klicken Sie auf **Speichern**.
            
            **Hinweis:** Damit wird der Abschnitt SCIM-Token gefüllt.
            
            ![Eine neue SCIM-Konfiguration](/tableau/current/de-de/online/de-de/Img/scim_config_new.png)
    3. Gehen Sie unter SCIM-Token wie folgt vor:
        
        1. Klicken Sie auf die Schaltfläche Neues Geheimnis.
        2. Klicken Sie im Dialogfeld „Neues Geheimnis“ erneut auf die Schaltfläche Neues Geheimnis. Ein neu generiertes Geheimnis wird angezeigt.
            
            ![](/tableau/current/de-de/online/de-de/Img/scim_config_newsecret_newsecret.png)
        3. Kopieren Sie das Geheimnis und speichern Sie es an einem sicheren Ort.
            
            **Wichtig:**
            
            - Wenn Sie die SCIM-Konfiguration schließen, bevor Sie das Geheimnis zu den SCIM-Einstellungen Ihres IdP hinzufügen können, können Sie die SCIM-Konfiguration bearbeiten. Sie müssen jedoch erneut auf Neues Geheimnis klicken, um ein neues Geheimnis zu generieren.
            - Das Geheimnis ist an den Site-Administrator von Tableau gebunden, der die SCIM-Konfiguration erstellt hat. Wenn sich die Site-Rolle dieses Benutzers ändert oder der Benutzer kein Mitglied der Site mehr ist, wird das Geheimnis ungültig. In diesem Fall kann ein anderer Site-Administrator ein neues Geheimnis für die vorhandene SCIM-Konfiguration generieren und es den SCIM-Einstellungen des IdP hinzufügen oder eine neue SCIM-Konfiguration erstellen, um sicherzustellen, dass die Basis-URL und das Geheimnis den SCIM-Einstellungen des IdP hinzugefügt werden.
            
            ![](/tableau/current/de-de/online/de-de/Img/scim_config_secret.png)
        4. Klicken Sie auf **Schließen**.

### In Microsoft Entra

1. Gehen Sie auf der Seite Bereitstellung in Ihrem Entra-Portal wie folgt vor:
    
    - Wählen Sie als Bereitstellungsmodus die Option Automatisch aus.
    - Wählen Sie als Authentifizierungsmethode die Option Bearerauthentifizierung aus.
    - Fügen Sie bei Mandanten-URL die Basis-URL ein, die Sie aus den Tableau Cloud\-SCIM-Einstellungen kopieren können.
    - Als geheimes Token kopieren Sie das generierte Tableau Cloud SCIM-Geheimnis und fügen es ein.
    
    ![Ein Konfigurationsbildschirm mit Einstellungen zur Bereitstellung von Tableau Cloud.](/tableau/current/de-de/online/de-de/Img/scim-azure-ad-configure-provisioning.png)
2. Klicken Sie auf die Schaltfläche Verbindung testen, um zu überprüfen, ob die Anmeldeinformationen wie erwartet funktionieren, und klicken Sie dann auf Speichern.
3. Stellen Sie im Abschnitt Zuordnungen sicher, dass die Punkte Microsoft Entra ID-Gruppen bereitstellen und Microsoft Entra ID-Benutzer bereitstellen aktiviert sind.
    
    ![Eine Einstellungsseite zum Definieren des Datenflusses zwischen Microsoft Entra ID und Tableau Cloud SCIM.](/tableau/current/de-de/online/de-de/Img/scim-azure-ad-mappings.png)
4. Wählen Sie Microsoft Entra ID-Gruppen bereitstellen aus und überprüfen Sie auf der Seite Attributzuordnungen die Attribute, die von Entra ID mit Tableau Cloud synchronisiert werden. Klicken Sie zum Speichern der Änderungen auf Speichern.
    
    ![Tableau Cloud SCIM-Attributzuordnungen zum Microsoft Entra-ID-Attribut.](/tableau/current/de-de/online/de-de/Img/scim-azure-ad-groups.png)
5. Wählen Sie Microsoft Entra ID-Benutzer bereitstellen aus und überprüfen Sie auf der Seite Attributzuordnung die Attribute, die von Entra ID mit Tableau Cloud synchronisiert werden. Klicken Sie zum Speichern der Änderungen auf Speichern.
    
    ![Eine Tabelle zur Anzeige der Attributzuordnungen, die die Synchronisierung definieren.](/tableau/current/de-de/online/de-de/Img/scim-azure-ad-users.png)

## Schritt 3: Zuweisen von Gruppen zu der Tableau Cloud\-App

Gehen Sie wie folgt vor, um in Microsoft Entra ID der Tableau Cloud\-Galerie-App Gruppen zuzuweisen.

1. Wählen Sie auf der Anwendungsseite Unternehmens-Apps > Benutzer und Gruppen aus.
2. Klicken Sie auf Benutzer/Gruppe hinzufügen.
3. Wählen Sie auf der Seite Aufgabe hinzufügen (Add Assignment) eine Gruppe aus und weisen Sie eine der folgenden Site-Rollen zu:
    
    - _Creator_
    - _SiteAdministratorCreator_
    - _Explorer_
    - _SiteAdministratorExplorer_
    - _ExplorerCanPublish_
    - _Viewer_
    - _Nicht lizenziert_
    
    **Hinweis:** Wenn Sie eine Rolle auswählen, die in der oben genannten Liste nicht aufgeführt ist, wird Ihnen eine Fehlermeldung angezeigt. Weitere Informationen zu Site-spezifischen Rollen finden Sie unter [Festlegen der Site-spezifischen Rollen von Benutzern](https://help.tableau.com/current/online/de-de/users_site_roles.htm).
4. Klicken Sie auf Zuweisen.

### Erstellen von Gruppen für Site-spezifische Rollen

Ein Benutzer kann Mitglied mehrerer Gruppen in Entra ID sein, in Tableau Cloud erhält er jedoch nur die freizügigste Site-spezifische Rolle zugewiesen. Beispiel: Wenn ein Benutzer Mitglied von zwei Gruppen mit den Site-spezifischen Rollen "Viewer" und "Creator" ist, erhält er in Tableau die Site-spezifische Rolle "Creator" zugewiesen.

Um Rollenzuweisungen nachverfolgen zu können, empfiehlt es sich, rollenspezifische Gruppen in Entra ID zu erstellen (z. B. _„Tableau –_ Creator“, _„Tableau – Explorer“_ ). Mithilfe dieser Gruppen können Sie dann neue Benutzer schnell für die richtige Rolle in Tableau Cloud bereitstellen.

Nachfolgend sind Site-spezifische Rollen aufgeführt, von der tolerantesten zu der restriktivsten hin:

- Site-Admin Creator
- Site-Admin Explorer
- Creator
- Explorer (kann veröffentlichen)
- Explorer
- Viewer

**Hinweis:** Benutzer und deren Attribute sollten in Entra ID verwaltet werden. Änderungen, die direkt in Tableau Cloud vorgenommen werden, können zu unerwartetem Verhalten und überschriebenen Werten führen.

## Schritt 4: Gruppen bereitstellen

Nachdem Sie die SCIM-Unterstützung aktiviert und der Anwendung Tableau Cloud in Entra ID Gruppen zugewiesen haben, ist der nächste Schritt die Bereitstellung von Benutzern für Ihre Tableau Cloud-Site.

1. Erweitern Sie auf der Seite Bereitstellung den Abschnitt Einstellungen und definieren Sie unter Umfang die Gruppen, die Sie für Tableau Cloud bereitstellen möchten.
    
    ![Ein Einstellungsmenü zum Abonnieren von E-Mail-Benachrichtigungen bei Fehlern und zum Festlegen der Parameter für die Synchronisierung von Benutzern und Gruppen.](/tableau/current/de-de/online/de-de/Img/scim-azure-ad-enable.png)
    
    **Hinweis:** Die Entra ID-Einstellung „Alle Benutzer und Gruppen synchronisieren“ wird mit Tableau Cloud nicht unterstützt.
2. Schalten Sie den Bereitstellungsstatus auf Ein um.
3. Klicken Sie auf Speichern.

Durch das Speichern wird die anfängliche Synchronisierung der unter Umfang definierten Gruppen gestartet. Die Synchronisierung erfolgt ungefähr alle 40 Minuten, solange der Entra ID-Bereitstellungsdienst ausgeführt wird. Wenn Sie Benutzer außerhalb des Zeitplans manuell bereitstellen möchten, wählen Sie Nach Bedarf bereitstellen aus. Weitere Informationen zur Bereitstellung im Bedarfsfall finden Sie im Microsoft-Artikel [Bedarfsgesteuerte Bereitstellung in Microsoft Entra ID](https://docs.microsoft.com/de-de/azure/active-directory/app-provisioning/provision-on-demand).

Nachdem die Bereitstellung abgeschlossen ist, sollten Sie die Gruppen aus Entra ID auf der Seite Site-Benutzer in Tableau Cloud sehen.

### Ändern der Benutzerauthentifizierung in Tableau Cloud

Standardmäßig wird bereitgestellten Benutzern der Authentifizierungstyp zugewiesen, den Sie SCIM zugeordnet haben. Führen Sie die folgenden Schritte aus, um den Authentifizierungstyp für Benutzer zu ändern.

1. Wählen Sie in Tableau Cloud die Option Benutzer aus.
2. Aktivieren Sie auf der Seite Site-Benutzer die Kontrollkästchen neben den Benutzern, denen Sie einen Authentifizierungstyp zuweisen möchten.
3. Wählen Sie im Menü Aktionen die Option Authentifizierung aus.
4. Wählen Sie im Dialogfeld "Authentifizierung" den bevorzugten Authentifizierungstyp für den Benutzer aus.

Weitere Informationen zu den verschiedenen Authentifizierungstypen in Tableau Cloud finden Sie unter [Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm).

## Hinweise für die SCIM-Unterstützung mit Azure Active Directory

- Sie müssen für jede Site, die Sie mit SCIM verwalten möchten, eine separate Tableau Cloud\-App hinzufügen.
- Wenn die Bereitstellung eines Benutzers in der Tableau Cloud-Anwendung in Azure AD aufgehoben wird oder wenn ein Benutzer vollständig aus Azure AD gelöscht wird, wird der Benutzer in eine Site-spezifische Rolle Nicht lizenziert in Tableau Cloud umgewandelt. Wenn der Benutzer Inhalte besitzt, müssen Sie zunächst die Besitzrechte dieser Elemente neu zuweisen, bevor Sie den Benutzer in Tableau Cloud manuell löschen können.
- Seit Februar 2024 (Tableau 2023.3) wird der Einsatz von SCIM mit [Lizenz beim Anmelden gewähren](https://help.tableau.com/current/online/de-de/grant_role.htm) (Grant License on Sign In, GLSI) unterstützt. Für GLSI ist Folgendes erforderlich:
    
    1\. _Direkt_ in Tableau Cloud muss die Option für eine Gruppe manuell aktiviert und die Site-Mindestrolle für die Benutzer, die Mitglieder der Gruppe sind, ausgewählt werden. Es ist nicht möglich, eine Gruppe mit dem GLSI-Attribut in Azure AD festzulegen, aber Sie können das Attribut für die Gruppe festlegen, die Sie über Azure AD in Tableau Cloud bereitgestellt haben.  
    2\. Der Benutzer muss als _nicht lizenziert_ vom IdP bereitgestellt werden.