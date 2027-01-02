---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6be9d2b5d26d23027f282ed08f73477fdbf0e04cdbe63fdfd6289511d45025c
title: Konfigurieren von Snowflake für die Schlüsselpaar-Authentifizierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e28e43164670b57e6c9b8fcdac5a92898880e7be3a724cee7571f3455c913f9
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Tableau für Snowflake Schlüsselpaar-Authentifizierung

Um Arbeitsmappen oder Schemata, die mit Snowflake-Datenquellen erstellt wurden, welche mit der Schlüsselpaar-Authentifizierung geschützt sind, von Tableau Desktop oder Tableau Prep auf einer Tableau Server\-Site zu veröffentlichen, müssen Sie diese Site ebenfalls so konfigurieren, dass diese Anmeldedaten unterstützt werden. Fügen Sie zu diesem Zweck Ihre neuen oder aktualisierten Authentifizierungsdetails für die Snowflake-Schlüsselpaar-Authentifizierung in Ihren Kontoeinstellungen zum Abschnitt „Saved Credentials“ (Gespeicherte Anmeldeinformationen) hinzu.

**Hinweise**

- Um die Verwendung von Schlüsselpaar-Authentifizierung für Verbindungen mit Snowflake zu unterstützen, müssen Sie einen ODBC-Treiber von Snowflake installieren, der die Version 3.4.0 oder höher hat.
- Sie müssen OpenSSL Version 3.x oder neuer verwenden, um die Schlüssel für diese Authentifizierung zu erstellen.
- Der Benutzer muss für jede Instanz von Tableau Desktop, die durch Schlüsselpaar-Authentifizierung geschützte Snowflake-Daten verwendet, beim Herstellen einer Verbindung zu Daten die Schlüsseldatei bereitstellen. Weitere Informationen finden Sie unter [Snowflake](https://help.tableau.com/current/pro/desktop/de-de/examples_snowflake.htm).
- Arbeitsmappen, Datenquellen und Prep-Schemas, die Schlüsselpaar-Authentifizierung enthalten, müssen in Tableau Cloud oder Tableau Server aus Tableau Desktop oder Tableau Prep Builder veröffentlicht werden.
- Schlüsselpaar-Authentifizierung wird derzeit für Folgendes nicht unterstützt:
    
    - Webdokumenterstellung für Arbeitsmappen oder Datenquellen, einschließlich der Bearbeitung vorhandener veröffentlichter Arbeitsmappen oder Datenquellen im Web
    - Prep-Webdokumenterstellung, einschließlich der Bearbeitung vorhandener Prep-Schemas im Web
    - Virtuelle Verbindungen (VConns)

## Hinzufügen von Details zur Schlüsselpaar-Authentifizierung

1. Melden Sie sich bei Tableau Cloud oder Tableau Server an, und navigieren Sie zu Ihrer Seite Eigene Kontoeinstellungen.
2. Suchen Sie im Abschnitt Security (Sicherheit) nach Saved Credentials for Data Sources (Gespeicherte Anmeldeinformationen für Datenquellen).
3. Klicken Sie neben Snowflake auf Hinzufügen.
4. Wählen Sie im Fenster Add a New Saved Credential (Neue gespeicherte Anmeldeinformationen hinzufügen) die Option Key-pair Authentication (Schlüsselpaar-Authentifizierung) und klicken Sie dann auf Add (Hinzufügen).
5. Geben Sie im Fenster Add Key-pair Authentication Credential (Anmeldeinformationen für Schlüsselpaar-Authentifizierung hinzufügen) Ihren Snowflake-Server, die Rolle (optional) und den Benutzernamen ein, der diesen Anmeldeinformationen zugeordnet ist.
    
    Hinweis: Bei der Rolle und dem Benutzernamen wird die Groß-/Kleinschreibung berücksichtigt, und sie müssen mit dem übereinstimmen, was auf Tableau Cloud oder Tableau Server unter Eigene Kontoeinstellungen > Snowflake Schlüsselpaarinformationen gespeichert ist.
6. Klicken Sie bei Private Key File (Private Schlüsseldatei) auf Choose a file (Datei auswählen), und wählen Sie die P8-Datei aus, die Ihren privaten Schlüssel enthält.
7. (Optional) Wenn der Schlüssel mit einem Passwort oder einer Passphrase verknüpft ist, geben Sie diese in das Feld Password (Passwort) ein und klicken Sie dann auf Add (Hinzufügen).

Sie können nun durch Schlüsselpaar-Authentifizierung geschützte Arbeitsmappen und Schemata von Tableau Desktop oder Tableau Prep Builder für Ihre Site freigeben.

## Siehe auch

- [Snowflake](https://help.tableau.com/current/pro/desktop/de-de/examples_snowflake.htm) – Learn how to set up a connection to Snowflake to retrieve and analyze data (Erfahren Sie, wie Sie eine Verbindung zu Snowflake einrichten, um Daten abzurufen und zu analysieren)