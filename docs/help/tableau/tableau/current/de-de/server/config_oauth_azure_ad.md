---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8e356299ce1745cddb68f402141209c5adc114b8d0c2ecdecdf1fbaa8e2a7d5
title: Konfigurieren von Azure AD für OAuth und Modern Authentication
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/config_oauth_azure_ad.md
canonical_url: https://help.tableau.com/current/server/de-de/config_oauth_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 461af9acdbad23fc213e713e0ccb5f0fc6c0715f7487aa0a37df69a837eaf448
description: Configure Azure AD OAuth and modern authentication for Azure and Microsoft connectors in Tableau Server.
products:
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Azure AD für OAuth und Modern Authentication

Die Connectoren Azure Synapse, Azure SQL Database, Azure Databricks, Azure Data Lake Gen2, OneDrive und SharePoint Online sowie SharePoint Lists (JDBC) unterstützen die Authentifizierung über Azure AD durch die Konfiguration eines OAuth-Clients für Tableau Server.

**Hinweis**: Einmalig zu verwendende Aktualisierungstoken (auch rollierende Aktualisierungstoken oder Aktualisierungstoken-Rotation genannt) werden für Azure/Entra ID-OAuth-Verbindungen zu Tableau derzeit nicht unterstützt. Die Unterstützung dieser Token ist für eine zukünftige Version geplant.

**Hinweis**: Die OAuth-Unterstützung für Azure AD wird nur von [Microsoft SQLServer-Treiber 17.3](https://docs.microsoft.com/de-de/sql/connect/odbc/using-azure-active-directory?view=sql-server-ver15) und höher unterstützt.

## Schritt 1: OAuth-Client für Azure registrieren

Führen Sie die folgenden Schritte aus, um eine OAuth-Anwendung für Azure unter einem bestimmten Azure-Mandanten zu registrieren und zu konfigurieren.

1. Melden Sie sich beim [Azure-Portal](https://portal.azure.com/) an.
2. Wenn Sie Zugang zu mehreren Mandanten haben, wählen Sie den Mandanten aus, in dem Sie eine Anwendung registrieren möchten.
3. Suchen Sie **Azure Active Directory** und wählen Sie es aus.
4. Wählen Sie unter **Verwalten** die Option **App-Registrierungen** und dann **Neue Registrierung**.
5. Geben Sie "Tableau Server OAuth" oder einen ähnlichen Wert als **Namen** ein.
6. Wählen Sie unter dem Feld **Unterstützte Kontotypen** auf der App-Registrierungsseite aus, wer diese Anwendung verwenden darf.

**Hinweis**: Wenn Sie die Client-ID und den Client-Geheimniswert Ihrer Anwendung für Konten unter einem anderen Mandanten verwenden möchten, wählen Sie die zweite Option („Mandantenfähig“).

8. Unter **Uri umleiten** (optionales) Feld, wählen Sie **Web** und geben Sie dann die Internetadresse Ihres Servers ein, an die Sie die Zeichenfolge anhängen: `/auth/add_oauth_token`.

Beispiel: `https://your_server_url.com/auth/add_oauth_token`

10. Wählen Sie **Registrieren**. Nach Abschluss der Registrierung zeigt das Azure-Portal den Übersichtsbereich der App-Registrierung an, der die Anwendungs-ID (Client-ID) enthält. Dieser Wert wird auch als _Client-ID_ bezeichnet und identifiziert Ihre Anwendung in der Microsoft Identity-Plattform eindeutig.
11. Kopieren Sie die ID, die in den folgenden Schritten als Feld `[your_client_id]` verwendet wird.
12. Wählen Sie in der linken Leiste **Zertifikate & Geheimnisse** und dann **Neues Client-Geheimnis** aus.
13. Fügen Sie eine Beschreibung der Abbildung hinzu.
14. Wählen Sie **Client-Secret-Lebensdauer**.
15. Wählen Sie **Hinzufügen** aus, und kopieren Sie dann den Wert für das Geheimnis. Der Wert für das Geheimnis wird in den folgenden Schritten als `[your_client_secret_value]` verwendet.
16. Wählen Sie **API-Berechtigungen** auf der linken Leiste.
17. Wählen Sie **Berechtigungen hinzufügen**.
18. Wählen Sie Microsoft Graph.
19. Wählen Sie Delegierte Berechtigungen.
20. Wählen Sie unter Berechtigungen auswählen alle OpenId-Berechtigungen aus (E-Mail, offline\_access, OpenID, Profil).
21. Wählen Sie Berechtigungen hinzufügen.
22. Fügen Sie zusätzliche Berechtigungen hinzu. Führen Sie die folgenden Schritte für die Connectoren aus, die Sie aktivieren:
    - Azure-SQL-Datenbank
        1. Klicken Sie auf Berechtigung hinzufügen.
        2. Wählen Sie Meine APIs.
        3. Klicken Sie auf Azure SQL-Datenbank, dann auf Delegierte Berechtigungen.
        4. Wählen Sie user\_impersonation aus und klicken Sie dann auf Berechtigungen hinzufügen.
    - OneDrive und SharePoint Online
    
    1. Klicken Sie auf Berechtigung hinzufügen.
    2. Wählen Sie Microsoft Graph.
    3. Klicken Sie auf Delegierte Berechtigungen.
    4. Geben Sie unter Berechtigungen auswählen im Filtersuchfeld die folgenden Berechtigungen ein und fügen Sie sie hinzu:
    
    - Files.Read.All
    - Sites.Read.All
    - User.Read
    
    - SharePoint-Listen (JDBC)
    
    1. Klicken Sie auf Berechtigung hinzufügen.
    2. Wählen Sie Microsoft Graph.
    3. Klicken Sie auf Delegierte Berechtigungen.
    4. Geben Sie unter Berechtigungen auswählen im Filtersuchfeld Folgendes ein und fügen Sie dann die Berechtigung „User.Read“ hinzu.
    5. Klicken Sie erneut auf Berechtigung hinzufügen.
    6. Wählen Sie SharePoint.
    7. Klicken Sie auf Delegierte Berechtigungen.
    8. Erweitern Sie den Abschnitt AllSites, wählen Sie die Berechtigung „AllSites.Manage“ aus und fügen Sie sie hinzu.

## Schritt 2: Konfigurieren von Tableau Server für Azure

Zum Konfigurieren von Tableau Server muss ein TSM-Befehl (Tableau Server Manager) ausgeführt werden. Azure Data Lake Storage Gen2 erfordert einen anderen Satz von Befehlen als der übliche Befehl, der für Azure Synapse, Azure SQL Database oder Databricks zum Einsatz kommt.

### Konfigurieren des Standard-OAuth-Clients für Azure Data Lake Storage Gen2

Zum Konfigurieren von Tableau Server für Data Lake Storage Gen2 müssen Sie über die folgenden Konfigurationsparameter verfügen:

- **Azure OAuth-Client-ID:** Die Client-ID wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als `[your_client_id]` in den ersten tsm-Befehl.
- **Azure OAuth-Client-Geheimnis:** Das Client-Geheimnis wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert für `[your_client_secret_value]` in den zweiten tsm-Befehl.
- **Tableau Server-URL**: Geben Sie Ihre Tableau Server-URL ein (z. B. `https://myco.com`). Kopieren Sie diesen Wert als `[your_server_url]` in den dritten tsm-Befehl.

Führen Sie die folgenden tsm-Befehle aus, um Tableau Server-OAuth für Azure Data Lake Storage Gen2 zu konfigurieren:

- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Konfigurieren des Standard-Clients für Azure Synapse, Azure SQL Database oder Databricks

Zum Konfigurieren von Tableau Server müssen Sie über die folgenden Konfigurationsparameter verfügen:

- **Azure OAuth-Client-ID:** Wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie den Wert für `[your_client_id]` in den tsm-Befehl.
- **Azure OAuth-Client-Geheimnis:** Wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert für `[your_client_secret_value]` in den zweiten tsm-Befehl.
- **Tableau Server-URL**: Dies ist Ihre Tableau Server-URL, wie z. B. `https://myco.com`.
- **Konfigurations-ID:** Der Wert für den `oauth.config.id`\-Parameter in dem folgenden tsm-Befehl. Gültige Werte:
    - Azure Synapse: `azure_sql_dw`
    - Azure SQL Database: `azure_sqldb`
    - Databricks: `databricks`

Führen Sie die folgenden tsm-Befehle aus, um Azure AD für Azure Synapse, Azure SQL Database oder Databricks zu konfigurieren. So richten Sie beispielsweise Azure Synapse ein:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Konfigurieren eines standardmäßigen OAuth-Clients für OneDrive und SharePoint Online

Um Tableau Server OneDrive und SharePoint Online zu konfigurieren, benötigen Sie die folgenden Konfigurationsparameter:

- **Azure OAuth-Client-ID:** Die Client-ID wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_id\] in den ersten tsm-Befehl.
- **Azure OAuth-Client-Geheimnis:** Das Client-Geheimnis wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_secret\_value\] in den zweiten tsm-Befehl.
- **Tableau Server-URL**: Dies ist Ihre Tableau Server-URL, wie z. B. `https://myco.com`. Kopieren Sie diesen Wert als \[your\_server\_url\] in den dritten tsm-Befehl.

Führen Sie die folgenden tsm-Befehle aus, um Tableau Server OAuth für OneDrive und SharePoint Online zu konfigurieren:

- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Konfigurieren eines standardmäßigen OAuth-Clients für SharePoint-Listen (JDBC)

Zum Konfigurieren von Tableau Server für SharePoint-Listen (JDBC) müssen Sie über die folgenden Konfigurationsparameter verfügen:

- **Azure OAuth-Client-ID:** Die Client-ID wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_id\] in den ersten tsm-Befehl.
- **Azure OAuth-Client-Geheimnis:** Das Client-Geheimnis wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_secret\_value\] in den ersten tsm-Befehl.
- **Tableau Server-URL**: Dies ist Ihre Tableau Server-URL, wie z. B. `https://myco.com`. Kopieren Sie diesen Wert als \[your\_server\_url\] in den ersten tsm-Befehl.

Führen Sie die folgenden tsm-Befehle aus, um Tableau Server-OAuth-SharePoint-Listen (JDBC) zu konfigurieren:

- `tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"cdata_sharepoint\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`
- `tsm pending-changes apply`

### Konfigurieren eines standardmäßigen OAuth-Clients für OneDrive (veraltet)

Zum Konfigurieren von Tableau Server für OneDrive (veraltet) müssen Sie über die folgenden Konfigurationsparameter verfügen:

- **Azure OAuth-Client-ID:** Die Client-ID wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_id\] in den ersten tsm-Befehl.
- **Azure OAuth-Client-Geheimnis:** Das Client-Geheimnis wird durch das Verfahren in Schritt 1 generiert. Kopieren Sie diesen Wert als \[your\_client\_secret\_value\] in den zweiten tsm-Befehl.
- **Tableau Server-URL**: Dies ist Ihre Tableau Server-URL, wie z. B. `https://myco.com`. Kopieren Sie diesen Wert als \[your\_server\_url\] in den dritten tsm-Befehl.

Führen Sie zum Fortfahren die folgenden tsm-Befehle aus, um Tableau Server OAuth für OneDrive (veraltet) zu konfigurieren:

- `tsm configuration set -k oauth.onedrive.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Szenarien für einen Server-Neustart

Nachdem Sie einen standardmäßigen OAuth-Client konfiguriert haben, kann es zu den folgenden Szenarien kommen.

- Eine Aufforderung zum Neustart wird angezeigt, wenn die ausstehenden Änderungen einen Neustart des Servers erfordern.
- Sie können diese Aufforderung mithilfe der Option `--ignore-prompt` unterdrücken, wobei jedoch der Neustart nicht verhindert wird.
- Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne weitere Aufforderung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

### Einstellen mehrerer Connectoren

Wenn Sie mehrere Connectoren einstellen möchten, müssen Sie diese alle in einen einzigen Befehl aufnehmen. Beispiel:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"databricks\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

## Konfigurieren von benutzerdefinierten OAuth für eine Site

Sie können benutzerdefinierte Azure Data Lake Storage Gen2-, Azure Synapse-, Azure SQL Database-, Databricks OAuth-, OneDrive- und Sharepoint Online-, sowie Sharepoint-Listen (JDBC)-Clients für eine Site konfigurieren.

Erwägen Sie die Konfiguration eines benutzerdefinierten OAuth-Clients, um 1) einen OAuth-Client zu überschreiben, wenn er für den Server konfiguriert ist, oder 2) Unterstützung für die sichere Verbindung zu Daten zu aktivieren, die eindeutige OAuth-Clients erfordern.

Wenn ein benutzerdefinierter OAuth-Client konfiguriert ist, hat die Konfiguration auf Site-Ebene Vorrang vor jeder serverseitigen Konfiguration und alle neu erstellten OAuth-Anmeldeinformationen verwenden standardmäßig den OAuth-Client auf Site-Ebene. Damit die Konfigurationen wirksam werden, ist kein Neustart von Tableau Server erforderlich.

**Wichtig:** Vorhandene OAuth-Anmeldeinformationen, die vor der Konfiguration des benutzerdefinierten OAuth-Clients erstellt wurden, sind vorübergehend verwendbar, aber sowohl Serveradministratoren als auch Benutzer müssen ihre gespeicherten Anmeldeinformationen aktualisieren, um einen kontinuierlichen Datenzugriff zu gewährleisten.

### 1: Vorbereiten der OAuth-Client-ID, des Wertes des Client-Geheimnisses und der Umleitungs-URL

Bevor Sie den benutzerdefinierten OAuth-Client konfigurieren können, benötigen Sie die unten aufgeführten Informationen. Sobald Sie diese Informationen zur Verfügung haben, können Sie den benutzerdefinierten OAuth-Client für die Site registrieren.

- **OAuth-Client-ID und Wert des Client-Geheimnisses:** Registrieren Sie zunächst den OAuth-Client beim Datenanbieter (Connector), um die für Tableau Server generierte Client-ID sowie den dazugehörige Geheimniswert abzurufen.
- **Weiterleitungs-URL:** Notieren Sie sich die korrekte Weiterleitungs-URL. Sie benötigen diese für den Registrierungsprozess in **Schritt 2** weiter unten.
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    Beispiel: https://beispiel.com/auth/add\_oauth\_token

### 2: Registrieren von OAuth-Client-ID und Client-Geheimnis

Befolgen Sie das unten beschriebene Verfahren, um den benutzerdefinierten OAuth-Client bei der Site zu registrieren.

1. Melden Sie sich mit Ihren Administrator-Anmeldeinformationen bei Ihrer Tableau Server-Site an und navigieren Sie zur Seite Einstellungen.
2. Klicken Sie unter „OAuth-Clients-Registrierung“ auf die Schaltfläche OAuth-Client hinzufügen.
3. Geben Sie die erforderlichen Informationen ein, einschließlich der Informationen aus **Schritt 1** oben:
    
    1. Wählen Sie bei Verbindungstyp den Connector aus, dessen benutzerdefinierten OAuth-Client Sie konfigurieren möchten.
    2. Eine OAuth-Instanz-URL ist erforderlich, wenn mehrere OAuth-Clients registriert werden. Andernfalls ist sie optional.
    3. Geben Sie für Client-ID, Client-Geheimnis und Weiterleitungs-URL die Informationen ein, die Sie in **Schritt 1** oben zusammengestellt haben.
    4. Klicken Sie auf die Schaltfläche OAuth-Client hinzufügen, um den Registrierungsprozess abzuschließen.
    
    ![Ein Formular zum Erstellen eines OAuth-Clients, einschließlich Feldern für Verbindungstyp, OAuth-Instanz-URL, Client-ID, Client-Geheimnis und Umleitungs-URL.](/tableau/current/de-de/server/de-de/Img/oauth_custom.png)
4. (Optional) Wiederholen Sie Schritt 3 für alle unterstützten Connectoren.
5. Klicken Sie unten oder oben auf der Einstellungsseite auf die Schaltfläche Speichern, um die Änderungen zu speichern.

### 3: Validieren und Aktualisieren der gespeicherten Anmeldeinformationen

Zur Gewährleistung eines kontinuierlichen Datenzugriffs müssen Sie (und Ihre Site-Benutzer) die zuvor gespeicherten Anmeldeinformationen löschen und sie erneut hinzufügen, um den benutzerdefinierten OAuth-Client für die Site zu verwenden.

1. Navigieren Sie zur Seite Eigene Kontoeinstellungen.
2. Gehen Sie unter Gespeicherte Anmeldeinformationen für Datenquellen wie folgt vor:
    
    1. Klicken Sie neben den vorhandenen gespeicherten Anmeldeinformationen für den Connector, dessen benutzerdefinierten OAuth-Client Sie oben in **Schritt 2** konfiguriert haben, auf Löschen.
    2. Klicken Sie neben dem Namen des Connectors auf Hinzufügen und folgen Sie den Anweisungen, um 1) eine Verbindung mit dem benutzerdefinierten OAuth-Client herzustellen, der oben in **Schritt 2** konfiguriert wurde, und 2) die neuesten Anmeldeinformationen zu speichern.

### 4: Benachrichtigung der Benutzer, um ihre gespeicherten Anmeldeinformationen zu aktualisieren

Stellen Sie sicher, dass Sie Ihre Site-Benutzer darüber informieren, ihre gespeicherten Anmeldeinformationen für den Connector zu aktualisieren, dessen benutzerdefinierten OAuth-Client Sie oben in **Schritt 2** konfiguriert haben. Site-Benutzer können dazu die Vorgehensweise verwenden, die unter [Aktualisierung gespeicherter Anmeldeinformationen](https://help.tableau.com/current/server/de-de/manage_stored_credentials.htm#oauth_update_credentials) beschrieben ist, um ihre gespeicherten Anmeldeinformationen zu aktualisieren.

## Forward-Proxy für OAuth-Authentifizierung

Weitere Informationen zum Einrichten eines Forward-Proxys mit OAuth-Authentifizierung für Tableau Server (nur Windows) finden Sie unter [Konfigurieren eines Forward-Proxys für OAuth-Authentifizierung](https://help.tableau.com/current/pro/desktop/de-de/config_proxy_oauth.htm#server) in der Tableau-Hilfe.