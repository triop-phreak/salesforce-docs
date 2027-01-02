---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96a081ed43107cae204bafa0c820e9832874c81c80d005579159e6d82d0e7785
title: Ändern von OAuth für Salesforce.com zu "Gespeicherte Anmeldeinformationen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/de-de/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2706343b94effcadc0dd063f5a301c9ec51591073b5b8f3ee24a7fe7c4ebe45
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Ändern von OAuth für Salesforce.com zu "Gespeicherte Anmeldeinformationen"

Der Salesforce.com-Connector verwendet standardmäßig eine verwaltete Keychain für OAuth-Token, die vom Datenanbieter für Tableau Server generiert und von allen Benutzern an derselben Site gemeinsam genutzt werden. Sie können Tableau Server mit gespeicherter Client-ID und Client-Geheimnis konfigurieren. Es gibt drei Szenarien, in denen Sie dies tun sollten:

- **Salesforce-Connector** – Wenn Sie den Salesforce-Connector verwenden, können Sie Tableau Server mit einer OAuth-Client-ID und einem geheimen Schlüssel konfigurieren, damit der Connector gespeicherte Anmeldeinformationen verwenden kann.
- **Schreiben in CRM Analytics:** Wenn Sie Tableau Prep-Schemadaten in Salesforce CRM Analytics (Version 2022.3 und höher) schreiben, konfigurieren Sie Tableau Server mit einer OAuth-Client-ID und einem Geheimnis, damit das Schema in Tableau Server mit gespeicherten Anmeldeinformationen ausgeführt werden kann.
- **Einstein Discovery –** Wenn Sie Einstein Discovery-Erweiterungen in Tableau Server integrieren, müssen Sie Konfigurationen an dieser OAuth-Client-ID und dem Geheimnis vornehmen. Die Möglichkeit, Einstein Discovery und Tableau Server zu integrieren, wurde in Version 2021.1.0 hinzugefügt. Weitere Informationen dazu finden Sie unter [Konfigurieren der Einstein Discovery-Integration](https://help.tableau.com/current/server/de-de/config_einstein_extensions.htm).

Dieses Thema beschreibt, wie Sie Salesforce.com-Datenquellen und Einstein Discovery-Erweiterungen für über OAuth gespeicherte Anmeldeinformationen einrichten können. Führen Sie diese Schritte für jede Tableau Server\-Instanz aus.

Weitere Informationen zur verwalteten Keychain und zu gespeicherten Anmeldeinformationen finden Sie unter [OAuth-Verbindungen](https://help.tableau.com/current/server/de-de/protected_auth.htm).

**Hinweise:** 

- Der Salesforce-Connector erfordert verwaltete Keychains (Standard), serverweites OAuth oder Site-spezifisches OAuth.
- Um gespeicherte Anmeldeinformationen für eine Site zu verwenden, muss zunächst serverweites OAuth konfiguriert werden.
- Serverweites OAuth kann verwendet werden, unabhängig davon, ob Site-weites OAuth konfiguriert ist.
- Wenn Sie Site-spezifisches OAuth verwenden, muss jede Site einzeln konfiguriert werden.
- Zur Unterstützung von Aufforderungen zum Herstellen von Direktverbindungen, zum Bearbeiten von Verbindungen und zur Webdokumenterstellung konvertieren Sie verwaltete Keychains in gespeicherte Anmeldeinformationen, um Fehler zu vermeiden.

### Zusammenfassung der Schritte

Richten Sie OAuth mithilfe der folgenden allgemeinen Schritte ein:

1. Konfigurieren Sie die Anwendungsintegration, indem Sie eine externe Client-App (empfohlen) oder eine verbundene App (veraltet) in Salesforce erstellen.
2. Verwenden Sie die Informationen aus Schritt 1, um Tableau Server zu konfigurieren.
3. (Optional) Konfigurieren Sie Site-spezifisches OAuth.

## Schritt 1: Konfigurieren der App-Integration in Salesforce

Um eine Tableau-Integration mit Salesforce zu ermöglichen, müssen Sie zuerst die Anwendungsintegration in Salesforce konfigurieren. Es wird dringend empfohlen, externe Client-Anwendungen zu verwenden. Wenn verfügbar, können Sie mit Salesforce verbundene Apps verwenden.

### Externe Salesforce-Client-Anwendung (empfohlen)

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

### Verbundene Salesforce-Anwendung (veraltet)

> [!WARNING]
> 
> **Wichtig:** Ab der Version Frühjahr 2026 von Salesforce ist die Erstellung verbundener Apps eingeschränkt. Sie können zwar vorhandene verbundene Apps während und nach Frühjahr 2026 weiterhin verwenden, aber die Verwendung externer Client-Apps (oben) wird dringend empfohlen. Weitere Informationen finden Sie in der Salesforce-Hilfe: [Neue verbundene Apps können im Frühjahr 2026 nicht mehr erstellt werden](https://help.salesforce.com/s/articleView?id=005228017), [Erstellen einer externen Client-App](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)und [Migration einer verbundenen App zu einer externen Client-App.](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

**Hinweis:** Diese Vorgehensweise dokumentiert den Prozess in Salesforce Lightning. Wenn Sie die übliche Schnittstelle verwenden, kann sich die Navigation unterscheiden, aber die Konfiguration ist identisch.

1. Melden Sie sich bei Ihrem Salesforce.com-Entwicklerkonto an, klicken Sie oben rechts auf Ihren Benutzernamen, und wählen Sie anschließend Setup aus.
2. Suchen Sie im linken Navigationsbereich unter Anwendungen nach „Externe Client-Anwendungen“, und wählen Sie dann Einstellungen für externe Client-Anwendungen aus.
3. Klicken Sie auf Neue verbundene Anwendung.
4. Geben Sie der App unter Basisinformationen einen Namen, gehen Sie über das API-Feld, damit es sich selbst im richtigen Format auffüllen kann, und geben Sie eine Kontakt-E-Mail für die App ein.
5. Wählen Sie im Abschnitt API \[OAuth-Einstellungen aktivieren\] die Option OAuth-Einstellungen aktivieren aus.
6. Geben Sie in den neu angezeigten OAuth-Einstellungen für Rückruf-URL den vollqualifizierten Domänennamen Ihres Servers per `https`\-Protokoll ein und fügen Sie folgenden Text an die URL an: `auth/add_oauth_token`.
    
    Beispiel:
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Verschieben Sie folgende Elemente aus Verfügbare OAuth-Bereiche in Ausgewählte OAuth-Bereiche:
    
    - Auf den Identitäts-URL-Dienst (ID, Profil, E-Mail-Adresse, Adresse, Telefonnummer) zugreifen
    - Benutzerdaten über APIs verwalten (api)
    - Anfragen jederzeit ausführen (refresh\_token, Offline-Zugriff)
8. Klicken Sie auf Speichern.

Nachdem Sie die App gespeichert haben, werden von Salesforce folgende IDs in den API-Bereich eingetragen, die Sie zum Konfigurieren von Tableau Server verwenden können:

- Verbraucherschlüssel
- Verbrauchergeheimnis
- Rückruf-URL

## Schritt 2: Konfigurieren von Tableau Server für Salesforce.com-OAuth

Nachdem Sie Tableau-Integration mit Salesforce aktiviert haben und über den Kundenschlüssel, das Kundengeheimnis und die Rückruf-URL verfügen, können Sie Tableau Server für Salesforce-Datenverbindungen und -Ausgaben sowie Einstein Discovery konfigurieren.

1. Führen Sie auf dem Tableau Server-Computer an einer Eingabeaufforderung die folgenden Befehle aus:
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Optional) Wenn Sie den Standard-Anmeldeserver ändern müssen, geben Sie folgenden Befehl ein:
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Geben Sie den folgenden Befehl ein, um die Änderungen anzuwenden:
    
    `tsm pending-changes apply`
    
    Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurieren benutzerdefinierter OAuth für eine Site

Sie können einen benutzerdefinierten Salesforce-OAuth-Client für eine Site konfigurieren.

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

## Verwalten von Zugangstoken

Nachdem Sie den Server für OAuth konfiguriert haben, können Sie Benutzern die Verwaltung ihrer eigenen Zugriffstoken in ihren Profileinstellungen erlauben oder die Token zentral verwalten. Weitere Informationen finden Sie unter [Gespeicherte Zugriffstoken erlauben](https://help.tableau.com/current/server/de-de/allow_saved_tokens.htm).

## Forward-Proxy für OAuth-Authentifizierung

Weitere Informationen zum Einrichten eines Forward-Proxys mit OAuth-Authentifizierung für Tableau Server (nur Windows) finden Sie unter [Konfigurieren eines Forward-Proxys für OAuth-Authentifizierung](https://help.tableau.com/current/pro/desktop/de-de/config_proxy_oauth.htm#server) in der Tableau-Hilfe.