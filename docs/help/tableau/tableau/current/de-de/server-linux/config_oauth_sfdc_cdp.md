---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d0ad79e77e0912697beb5cddecd1eb7bd2e04678c5d405db498575c2fad80cf
title: Verbinden von Tableau Server mit der Salesforce Data Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a810f7a3137616b1092900562f2d93e8d789a1ef0ea3b7a711ffbaca422b0039
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Verbinden von Tableau Server mit der Salesforce Data Cloud

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Der Salesforce Data Cloud-Connector wurde für Tableau Desktop und Tableau Prep in 2023.2, für Tableau Cloud im Juni 2023 und für Tableau Server in 2023.3 veröffentlicht. Dieser Connector verbindet Tableau nahtlos mit Data Cloud und ist für Tableau Desktop, Tableau Cloud, Tableau Server und Tableau Prep verfügbar. Im Vergleich zum älteren CDP-Connector lässt sich mit dem Salesforce Data Cloud-Connector einfacher eine Verbindung herstellen. Er hat Objektbeschriftungen anstelle von API-Namen und verfügt über beschleunigte Abfragen.

**Hinweis**: Data Cloud hieß zuvor Customer Data Platform (CDP). Der CDP-Connector wurde in Tableau Server 2023.3 eingestellt, war in Tableau Server 2024.2 nicht mehr verfügbar und wurde für Tableau Server 2025.1 und höher vollständig entfernt. Vorhandene Assets, die den CDP-Connector verwenden, müssen mit dem Salesforce Data Cloud-Connector neu erstellt werden.

Wenn Sie Tableau Server 2023.1 oder früher verwenden, finden Sie weitere Informationen unter [Tableau Server (Version 2023.1 und früher)](#Tableau).

## Tableau Server (Version 2023.3 oder höher)

### Schritt 1: Ermöglichen der App-Integration in Salesforce

Um eine Tableau-Integration mit Salesforce zu ermöglichen, müssen Sie zuerst die Anwendungsintegration in Salesforce konfigurieren. Es wird dringend empfohlen, externe Client-Anwendungen zu verwenden. Wenn verfügbar, können Sie mit Salesforce verbundene Apps verwenden.

#### Erstellen einer externen Client-App (empfohlen)

Ab Frühjahr 2026 stellen externe Salesforce-Client-Anwendungen die nächste Generation verbundener Anwendungen dar und werden empfohlen, um eine Tableau-Integration mit Salesforce zu ermöglichen.

1. Melden Sie sich bei Ihrem Salesforce.com-Entwicklerkonto an, klicken Sie auf Ihren Benutzernamen rechts oben auf der Seite, und wählen Sie dann Setup aus.
2. Wählen Sie im linken Navigationsbereich unter Anwendungen den Eintrag Anwendungs-Manager aus.
3. Klicken Sie im Lightning Experience-Anwendungs-Manager auf Neue externe Client-Anwendung.
4. Konfigurieren Sie im Manager der externen Client-Anwendung den erforderlichen Kundenschlüssel, das Clientgeheimnis und die Rückruf-URL, die in Schritt 2 benötigt werden.
5. Klicken Sie auf Erstellen.
6. Nachdem Sie die App erstellt haben, wählen Sie die Registerkarte Einstellungen aus.
7. Überprüfen Sie den Verbraucherschlüssel und das Geheimnis in den OAuth-Einstellungen.

Wenn Sie damit fertig sind, wechseln Sie zu **Schritt 2: Konfigurieren von Tableau Server für Salesforce.com-OAuth**.

Weitere Informationen über das Erstellen einer externen Client-Anwendung finden Sie unter [Erstellen einer externen Client-Anwendung](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) in der Salesforce-Hilfe.

#### Erstellen einer mit Salesforce verbundenen Anwendung (veraltet)

> [!WARNING]
> 
> **Wichtig:** Ab der Version Frühjahr 2026 von Salesforce ist die Erstellung verbundener Apps eingeschränkt. Sie können zwar vorhandene verbundene Apps während und nach Frühjahr 2026 weiterhin verwenden, aber die Verwendung externer Client-Apps (oben) wird dringend empfohlen. Weitere Informationen finden Sie in der Salesforce-Hilfe: [Neue verbundene Apps können im Frühjahr 2026 nicht mehr erstellt werden](https://help.salesforce.com/s/articleView?id=005228017), [Erstellen einer externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)und [Migration einer verbundenen App zu einer externen Client-App.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Für den Salesforce Data Cloud-Connector müssen Sie eine verbundene App in Salesforce erstellen.

Der Salesforce Data Cloud-Connector und der Salesforce-Connector nutzen dieselbe verbundene App. Daher müssen Sie, wenn Sie den Salesforce-Connector bereits verwenden, nur die drei in Schritt 7 aufgeführten Customer Data Platform-Bereiche zu Ihrer vorhandenen verbundenen App hinzufügen.

Allgemeine Schritte finden Sie in der Salesforce-Hilfe unter [Konfigurieren der grundlegenden Einstellungen für verbundene Anwendungen](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5). Alternativ dazu können Sie auch den unten beschriebenen Schritte folgen.

1. Melden Sie sich bei Ihrem Salesforce.com-Entwicklerkonto an, klicken Sie oben rechts auf Ihren Benutzernamen, und wählen Sie anschließend Setup aus.
2. Suchen Sie im linken Navigationsbereich unter Anwendungen nach „Externe Client-Anwendungen“, und wählen Sie dann Einstellungen für externe Client-Anwendungen aus.
3. Klicken Sie auf Neue verbundene Anwendung.
4. Geben Sie der App unter Basisinformationen einen Namen, gehen Sie mit der Tabulatortaste durch das API-Feld, damit es sich selbst im richtigen Format auffüllen kann, und geben Sie eine Kontakt-E-Mail für die App ein.
5. Wählen Sie im Abschnitt API \[OAuth-Einstellungen aktivieren\] die Option OAuth-Einstellungen aktivieren aus.
6. Geben Sie in den neu angezeigten OAuth-Einstellungen für Rückruf-URL den vollqualifizierten Domänennamen Ihres Servers per `https`\-Protokoll ein und fügen Sie folgenden Text an die URL an: `auth/add_oauth_token`.  
    Beispiel:  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Verschieben Sie folgende Elemente aus Verfügbare OAuth-Bereiche in Ausgewählte OAuth-Bereiche:
    - Auf den Identitäts-URL-Dienst (ID, Profil, E-Mail-Adresse, Adresse, Telefonnummer) zugreifen
    - Benutzerdaten über APIs verwalten (api)
    - Anfragen jederzeit ausführen (refresh\_token, Offline-Zugriff)
    - ANSI-SQL-Abfragen in Data Cloud-Daten durchführen (cdp\_query\_api)
    - Customer Data Platform-Profildaten verwalten (cdp\_profile\_api)
    - Daten der Customer Data Platform Ingestion API verwalten (cdp\_ingest\_api)
8. Klicken Sie auf Speichern.

Nachdem Sie die Anwendung gespeichert haben, wird von Salesforce der Abschnitt „API“ mit den folgenden IDs aufgefüllt, die Sie zum Konfigurieren von Tableau Server verwenden werden:

- Verbraucherschlüssel
- Verbrauchergeheimnis
- Rückruf-URL

### Schritt 2: Konfigurieren von Tableau Server für Salesforce.com OAuth

Sobald Ihre verbundene App in Salesforce erstellt wurde und Sie über den Clientschlüssel, das Clientgeheimnis und die Rückruf-URL verfügen, können Sie Tableau Server für Salesforce-Datenverbindungen und -Ausgaben und Einstein Discovery konfigurieren.

1. Führen Sie auf dem Tableau Server-Computer an einer Eingabeaufforderung die folgenden Befehle aus:  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Optional) Wenn Sie den Standard-Anmeldeserver ändern müssen, geben Sie folgenden Befehl ein:  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Geben Sie den folgenden Befehl ein, um die Änderungen anzuwenden:  
    `tsm pending-changes apply`  
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl pending-changes apply eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Aufforderung wird auch dann angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter "tsm pending-changes apply".

## Konfigurieren von benutzerdefinierten OAuth für eine Site

Anweisungen zur Einrichtung finden Sie im Thema [OAuth-Verbindungen](https://help.tableau.com/current/server-linux/de-de/protected_auth.htm#configure-custom-oauth-for-a-site).

## Tableau Server (Version 2023.1 und früher)

> [!WARNING]
> 
> **Warnung:** Die Customer Data Platform ist seit Oktober 2023 veraltet, steht in Tableau Server 2024.2 für neue Verbindungen nicht mehr zur Verfügung und wurde ab Tableau Server 2025.1 vollständig entfernt. Wenn Sie Assets verwenden, die den CDP-Connector nutzen, empfiehlt Tableau dringend, ein Upgrade durchzuführen und stattdessen den Salesforce Data Cloud-Connector zu verwenden.

In diesem Abschnitt wird beschrieben, wie Sie in Tableau Server eine Verbindung zu der Salesforce Customer Data Platform (CDP) über OAuth-Authentifizierung herstellen.

Die in diesem Abschnitt beschriebenen Schritte sind erforderlich, um Salesforce Customer Data Platform-Daten in Tableau Server zu verwenden.

### Schritt 1: Einrichten des Connectors

1. Laden Sie den aktuellen Salesforce Customer Data Platform-Connector (die Datei "Salesforce\_CDP.taco") von der [Tableau Exchange Connectors](https://extensiongallery.tableau.com/products/270)\-Website herunter.
2. Verschieben Sie die .taco-Datei in den Tableau-Ordner für Connectoren:

- Windows: `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux: `/opt/tableau/connectors` ODER `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Starten Sie Tableau Server neu.

### Schritt 2: Installieren des Customer Data Platform-JDBC-Treibers

**Hinweis:** Tableau 2023.1 für Server ist nur mit JDBC-Treibern ab Version 18 kompatibel.

1. Laden Sie den aktuellen JDBC-Treiber (die Datei "Salesforce-CDP-jdbc-\[Version\].jar") von der Salesforce CDP-GitHub-Website herunter: [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. Verschieben Sie die heruntergeladene Datei (Salesforce-CDP-jdbc-\[Version\].jar) an den folgenden Speicherort:

- Windows: `C:\Program Files\Tableau\Drivers`
- Linux: `/opt/tableau/tableau_driver/jdbc`

### Schritt 3: Erstellen einer verbundenen App in Salesforce

> [!WARNING]
> 
> **Wichtig:** Ab der Version Frühjahr 2026 von Salesforce ist die Erstellung verbundener Apps eingeschränkt. Sie können zwar vorhandene verbundene Apps während und nach Frühjahr 2026 weiterhin verwenden, aber die Verwendung externer Client-Apps (oben) wird dringend empfohlen. Weitere Informationen finden Sie in der Salesforce-Hilfe: [Neue verbundene Apps können im Frühjahr 2026 nicht mehr erstellt werden](https://help.salesforce.com/s/articleView?id=005228017), [Erstellen einer externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)und [Migration einer verbundenen App zu einer externen Client-App.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

Erstellen Sie nach dem Erstellen der API-Bereiche eine verbundene App. Allgemeine Schritte finden Sie in der Salesforce-Hilfe unter [Konfigurieren der grundlegenden Einstellungen für verbundene Anwendungen](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5). Alternativ: Führen Sie die unten aufgeführten Schritte durch, um OAuth-Delegierung in Tableau Server zu verarbeiten.

1. Melden Sie sich bei Ihrem Salesforce Customer Data Platform-Konto als Administrator an, klicken Sie rechts oben auf Ihren Benutzernamen und wählen Sie anschließend Setup aus.
2. Suchen Sie im linken Navigationsbereich unter Anwendungen nach „Externe Client-Anwendungen“, und wählen Sie dann Einstellungen für externe Client-Anwendungen aus.
3. Klicken Sie auf Neue verbundene Anwendung.
4. Geben Sie unter Basisinformationen einen Namen für Ihre verbundene App ein (z. B. "Example.com"), gehen Sie mit der Tabulatortaste durch das Feld "API", damit das Feld im richtigen Format aufgefüllt wird, und geben Sie eine E-Mail-Kontaktadresse für die App ein.
5. Wählen Sie im Abschnitt API \[OAuth-Einstellungen aktivieren\] die Option OAuth-Einstellungen aktivieren aus und führen Sie dann Folgendes durch:
    
    1. Geben Sie in den neuen OAuth-Einstellungen, die daraufhin angezeigt werden, bei Rückruf-URL den vollqualifizierten Domänennamen (FQDN) Ihres Tableau-Servers unter Verwendung des `https`\-Protokolls ein und fügen Sie den folgenden Text an die URL an: `/auth/add_oauth_token`.
        
        Beispiel: `https://example.com/auth/add_oauth_token`
    2. Verschieben Sie folgende Elemente aus Verfügbare OAuth-Bereiche in Ausgewählte OAuth-Bereiche:
        
        - Benutzerdaten über APIs verwalten (api)
        - Anforderungen in Ihrem Auftrag jederzeit durchführen (refresh\_token, offline\_access)
        - Customer Data Cloud-Profildaten verwalten (cdp\_profile\_api)
        - ANSI-SQL-Abfragen in Data Cloud-Daten durchführen (cdp\_query\_api)
6. Wenn Sie fertig sind, klicken Sie auf Speichern.
7. Wechseln Sie in die Liste Anwendungs-Manager, navigieren Sie zu Ihrer verbundenen App, klicken Sie auf den Dropdown-Pfeil und wählen Sie dann Verwalten aus.

Nachdem Sie die App gespeichert haben, sind im Abschnitt API (OAuth-Einstellungen aktivieren) die folgenden IDs aufgeführt, die Sie später zum Konfigurieren von Tableau Server verwenden werden:

- Verbraucherschlüssel
- Verbrauchergeheimnis
- Rückruf-URL
    
    **Hinweis:** Speichern Sie Ihren Verbraucherschlüssel, Ihr Geheimnis und Ihre Rückruf-URL für die spätere Verwendung.

## Verwenden von OAuth mit der Customer Data Platform

Erwägen Sie die Konfiguration eines benutzerdefinierten OAuth-Clients, um 1) einen OAuth-Client zu überschreiben, wenn er für den Server konfiguriert ist, oder 2) Unterstützung für die sichere Verbindung zu Daten zu aktivieren, die eindeutige OAuth-Clients erfordern.

Nachdem Ihre verbundene App in Salesforce erstellt wurde und Sie über den Verbraucherschlüssel (Consumer Key), das Verbrauchergeheimnis (Consumer Secret) und die Rückruf-URL (Callback URL) verfügen, können Sie Tableau Server für OAuth-Verbindungen mit Customer Data Platform konfigurieren. Stellen Sie zunächst die folgenden Informationen zusammen.

- **Verbraucherschlüssel**: Der Verbraucherschlüssel (der in Tableau auch als "Client-ID" bezeichnet wird) wird in dem Verfahren am Ende von Schritt 4 generiert. Verwenden Sie diesen Wert als `[your_consumer_key]` in dem folgenden tsm-Befehl.
- **Verbrauchergeheimnis**: Das Verbrauchergeheimnis (das in Tableau auch als "Client-Geheimnis" bezeichnet wird) wird in dem Verfahren am Ende von Schritt 4 generiert. Verwenden Sie diesen Wert als `[your_consumer_secret]` in dem folgenden tsm-Befehl.
- **Rückruf-URL:** Die Rückruf-URL (die in Tableau auch als "Weiterleitungs-URL" bezeichnet wird), ist Ihre Tableau Server-URL `https://example.com` mit angefügter Zeichenfolge "`/auth/add_oauth_token`". Verwenden Sie diesen Wert als `[your_callback_url]` in dem folgenden tsm-Befehl.
- **Konfigurations-ID:** Der Wert für den `oauth.config.id`\-Parameter in dem folgenden tsm-Befehl: `customer_360_audience`

##### Verwenden von TSM-Befehlen für die OAuth-Einrichtung

Führen Sie die folgenden tsm-Befehle aus, um OAuth zu konfigurieren.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### Einstellen mehrerer Connectoren

Wenn Sie mehrere Connectoren einstellen möchten, müssen Sie diese alle in einen einzigen Befehl aufnehmen. Beispiel: 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Schritt 1: Registrieren der OAuth-Client-ID und des Client-Geheimnisses

Folgen Sie dem unten beschriebenen Verfahren, um den benutzerdefinierten OAuth-Client bei Ihrer Site zu registrieren.

1. Melden Sie sich mit Ihren Site-Administrator-Anmeldeinformationen bei Tableau Server an und navigieren Sie zur Seite **Einstellungen**.
2. Klicken Sie unter **OAuth-Clients-Registrierung** auf die Schaltfläche **OAuth-Client hinzufügen**.
3. Wählen Sie als **Verbindungstyp** Customer Data Platform aus.
4. Wählen Sie für OAuth-Anbieter die Option **Benutzerdefinierter IDP** aus.
5. Geben Sie die **Client-ID** ein.
6. Geben Sie die das **Client-Geheimnis** ein.
7. Geben Sie die **Redirect-URL** ein.
8. Klicken Sie unter "OAuth-Konfigurationsdatei auswählen" auf die Schaltfläche **Datei wählen**, um die Konfigurationsdatei hochzuladen.
9. Wählen Sie die Schaltfläche **OAuth-Client hinzufügen**, um den Registrierungsprozess abzuschließen.
10. Wählen Sie unten oder oben auf der Einstellungsseite die Schaltfläche "Speichern", um die Änderungen zu speichern.

### Schritt 2: Validieren und Aktualisieren gespeicherter Anmeldeinformationen

Zur Gewährleistung eines kontinuierlichen Datenzugriffs müssen Sie (und Ihre Site-Benutzer) alle zuvor gespeicherten Anmeldeinformationen löschen und sie erneut hinzufügen.

1. Navigieren Sie zur Seite „Eigene Kontoeinstellungen“.
2. Wählen Sie unter **Gespeicherte Anmeldeinformationen für Datenquellen** die Option **Löschen** neben den vorhandenen gespeicherten Anmeldeinformationen.
3. Wählen Sie neben demselben Connector die Option **Hinzufügen**.
4. Befolgen Sie die Anweisungen, um eine Verbindung zum Customer Data Platform-Connector herzustellen.
5. Wählen Sie **Speichern** aus.

### Schritt 3: Benachrichtigung der Benutzer hinsichtlich der Aktualisierung ihrer gespeicherten Anmeldeinformationen

Stellen Sie sicher, dass Sie Ihre Site-Benutzer benachrichtigen, damit sie ihre gespeicherten Anmeldeinformationen für den Customer Data Platform-Connector aktualisieren. Site-Benutzer können dazu die Vorgehensweise verwenden, die unter „Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen“ beschrieben ist, um ihre gespeicherten Anmeldeinformationen zu aktualisieren.

##### Siehe auch

- Salesforce-Hilfe: [Einrichten von Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5)
- Salesforce-Hilfe: [Aktivieren von Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5)
- Salesforce-Hilfe: [Verwenden von Customer Data Platform-Daten in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)