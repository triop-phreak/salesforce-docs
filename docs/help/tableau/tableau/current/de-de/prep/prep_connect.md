---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09c244657662c4c6692b097ec3752ce7ea3f8f812b36681081b0f4d9f753da58
title: Herstellen einer Verbindung zwischen Tableau Prep und Ihren Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c950e2764d493d4730832f5527b256bd0fb101d7e61d13bbfd1d412577b46f8
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Zum Hauptinhalt springen](#main-content)

# Herstellen einer Verbindung zu Daten

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

Mit Tableau Prep können Sie Ihre Daten für die Analyse bereinigen und formen.Der erste Schritt in diesem Prozess besteht darin, die Daten zu identifizieren, mit denen Sie arbeiten.

Die Informationen in diesem Thema gelten für alle Plattformen, sofern nicht ausdrücklich anders angegeben.Weitere Informationen zum Erstellen von Schemata im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server/de-de/prep_web_auth.htm) in der Tableau Server-Hilfe.

Sie können auf eine der folgenden Weisen eine Verbindung mit Ihren Daten herstellen:

- [Integrierte Connectoren für bekannte Datentypen](#AboutConnectors)
- [Benutzerdefinierte Connectoren für andere Datentypen](#custom-connectors)
- [Veröffentlichte Datenquellen](#published_datasource)
- [Tableau-Datenextrakte](#data_extract)
- [Tableau Catalog](#catalog)

## Herstellen einer Verbindung über integrierte Connectoren für bekannte Datentypen

Die häufigste Methode zur Herstellung einer Verbindung mit Daten ist die Verwendung der integrierten Connectoren in Tableau Prep Builder.Diese sind für die meisten bekannten Datentypen verfügbar und neue Connectoren werden häufig mit neuen Versionen von Tableau Prep Builder hinzugefügt.Um eine Liste der verfügbaren Connectoren zu sehen, öffnen Sie Tableau Prep Builder oder starten Sie ein Schema im Web und klicken Sie dann auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png), um die verfügbaren Connectoren unter Verbinden im linken Bereich anzuzeigen.

Die meisten integrierten Connectoren funktionieren auf allen unseren Plattformen gleich und werden im Thema [Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) in der Tableau Desktop\-Hilfe beschrieben.

**Hinweis**: Verwenden Sie beim Herstellen einer Verbindung mit einer Datenquelle nicht den reservierten Namen „Anzahl der Datensätze“ (Number of Records) für einen Feldnamen oder ein berechnetes Feld.Die Verwendung dieses reservierten Namens führt zu einem Berechtigungsfehler.

### Überlegungen zur Verwendung integrierter Connectoren

- VARBINARY- oder BINARY-Datentypen werden nicht unterstützt.Wenn Sie eine Verbindung zu einer Datenquelle herstellen, die diesen Datentyp enthält, werden diese Felder im Eingabeschritt nicht in die Feldliste aufgenommen.Weitere Informationen finden Sie unter [Tableau Prep Builder: VARBINARY and BINARY Columns Silently Excluded During Data Ingestion](https://help.salesforce.com/de-de/s/articleView?id=005390299&type=1) (Tableau Prep Builder: VARBINARY- und BINARY-Spalten bei der Datenaufnahme stillschweigend ausgeschlossen) in der Knowledgebase.
- Wenn Sie ein Schema in einer Version öffnen, in der der Connector nicht unterstützt wird, kann das Schema zwar geöffnet werden, weist aber möglicherweise Fehler auf oder wird nicht ausgeführt, bis die Datenverbindungen entfernt werden.
- Bei Verwendung eines MySQL-basierten Connectors ist das Standardverhalten, dass die Verbindung sicher ist, wenn SSL aktiviert ist.Tableau Prep Builder unterstützt jedoch keine benutzerdefinierten zertifikatbasierten SSL-Verbindungen für MySQL-basierte Connectoren.
- Seit Version 2025.1 können Sie eine Verbindung zu lokalen Datenquellen herstellen, Ihr Schema in Tableau Cloud veröffentlichen und es nach einem Zeitplan ausführen.Ab Version 2026.3.1 gehört dazu auch, dass Snowflake über ein privates Netzwerk erreicht wird (ab Version 2026.3.1).Dies erfordert einen Tableau Bridge-Client, der in einem Bridge-Clientpool konfiguriert ist, wobei die Domäne Ihrer Datenbank oder Ihres Servers der Zulassungsliste für Privatnetzwerke hinzugefügt worden ist.Wenn Sie eine Verbindung in Tableau Prep Builder oder im Web herstellen, müssen Sie sicherstellen, dass Ihre Server-URL mit der in Ihrem Bridge-Clientpool konfigurierten Domäne übereinstimmt.Weitere Informationen finden Sie im Anschnitt [Datenbanken](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#cloud_databases) des Themas „Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud“.
- Das Ausführen von Prep Conductor-Schemata, die über Bridge eine Verbindung zu Flatfiles herstellen, wird nicht unterstützt.Um erfolgreiche Prep Conductor-Schemaaktualisierungen zu ermöglichen, verschieben Sie das Flatfile an einen Speicherort, auf den Tableau Cloud direkt zugreifen kann (Google Drive, Box, Dropbox usw.).
- Einige Connectoren, die in den folgenden Abschnitten beschrieben werden, haben unterschiedliche Anforderungen bei der Verwendung mit Tableau Prep Builder.
- Seit Version 2025.3 können Sie beim Herstellen einer Verbindung mit Tableau Server oder Tableau Cloud in Tableau Prep Builder auswählen, ob Sie die Authentifizierung mit dem eingebetteten Browser durchführen möchten, der im Lieferumfang von Tableau Prep enthalten ist, oder ob Sie den Standardbrowser für Ihren Computer verwenden möchten.Weitere Informationen finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#before-you-publish).
- Wenn Sie ab Version 2026.3 die Einstellungen für Schemaoptimierung entweder auf Alle Optimierungsfunktionen aktivieren oder auf Verbinden von Tabellen innerhalb derselben Datenbankverbindung zulassen eingestellt haben, übergibt Tableau Prep so viel Verarbeitungslast wie möglich direkt an Ihre Quelldatenbank-Engine, anstatt sie auf Ihrem lokalen Computer oder in Tableau Server mithilfe von Hyper durchzuführen.Weitere Informationen finden Sie unter [Optimieren der Schemaleistung](https://help.tableau.com/current/prep/de-de/prep_optimize_performance.htm).
    
    - **Lassen Sie diese Optionen aktiviert, wenn**: Sie mit großen, indizierten Datenbanktabellen arbeiten und möchten, dass Tableau Prep die native Indizierungs- und Rechenleistung der Datenbank nutzt, um die lokale Speichernutzung und Netzwerklast zu minimieren.
    - **Schalten Sie auf „Anpassen“ um oder deaktivieren Sie, wenn**:
        
        - Bei Datenbankabfragen Zeitüberschreitungen oder Serverüberlastungsfehler auftreten.
        - Ihnen unerwartete Verknüpfungsergebnisse oder sortierungsbezogene Fehler bei Feldern mit Zeichenfolgen gemeldet werden.
        - Ihr Datenbanktreiber Probleme mit komplexen generierten SQL-Unterabfragen hat.

Herstellen einer Verbindung zu Cloud-Datenquellen über Tableau Server oder Tableau Cloud

Sie können eine Verbindung zu Cloud-Datenquellen in Tableau Prep analog zu Tableau Desktop herstellen. Wenn Sie aber Schemata veröffentlichen möchten, die eine Verbindung zu Datenquellen in der Cloud herstellen, und diese nach einem Zeitplan auf Ihrem Server ausführen möchten, müssen Sie Ihre Anmeldeinformationen in Tableau Server oder Tableau Cloud konfigurieren.

Sie richten Ihre Anmeldeinformationen auf der Registerkarte Einstellungen auf der Seite Meine Kontoeinstellungen ein und stellen mit den gleichen Anmeldeinformationen eine Verbindung zu Ihrem Cloud-Connector-Eingang her.

#### Tableau Prep Builder

Klicken Sie beim Veröffentlichen des Schemas im Dialogfeld Veröffentlichen auf Bearbeiten, um die Verbindung zu bearbeiten. Wählen Sie dann in der Dropdown-Liste Authentifizierung die Option Einbetten <Ihre Anmeldeinformationen>.

Sie können auch Anmeldeinformationen direkt aus dem Veröffentlichungsdialogfeld (Tableau Prep Builder\-Version 2020.1.1 und höher) beim Veröffentlichen des Schemas hinzufügen und diese dann beim Veröffentlichen automatisch in Ihr Schema einbetten.Weitere Informationen finden Sie unter [Veröffentlichen eines Schemas in Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#Publish).

Wenn Sie keine gespeicherten Anmeldeinformationen eingerichtet haben und in der Dropdown-Liste Authentifizierung die Option Aufforderung für Benutzer auswählen, müssen Sie nach der Veröffentlichung des Schemas die Verbindung bearbeiten und Ihre Anmeldeinformationen auf der Registerkarte Verbindungen in Tableau Server oder Tableau Cloud eingeben, da das Schema sonst nicht ausgeführt werden kann.

#### Tableau Prep im Web

In der Webdokumenterstellung können Sie Anmeldeinformationen aus dem oberen Menü unter Datei > Verbindungsanmeldeinformationen einbetten.Weitere Informationen finden Sie unter [Veröffentlichen von Schemata](https://help.tableau.com/current/server/de-de/prep_web_auth.htm#publishing-flows) in der Tableau Server-Hilfe.

![Das Menü „Datei“ zeigt das Untermenü „Anmeldeinformationen für die Verbindung“ sowie „In veröffentlichtes Schema einbetten“, um Ihre Anmeldeinformationen für die Datenverbindung in ein Schema einzubetten, wenn dieses veröffentlicht wird.](/tableau/current/de-de/prep/de-de/Img/prep_embed_credentials.png)

In Tableau Prep Builder\-Version 2019.4.1 wurden die folgenden Cloud-Connectoren hinzugefügt, sie sind auch beim Erstellen oder Bearbeiten von Schemata im Web verfügbar:

- Box
- DropBox
- Google Drive
- OneDrive

Weitere Informationen zum Herstellen einer Verbindung zu Ihren Daten mithilfe dieser Connectoren finden Sie im Hilfethema zu [Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) in der Tableau Desktop\-Hilfe.

Herstellen einer Verbindung zu Salesforce-Daten

_Wird in Tableau Prep Builder seit Version 2020.2.1 und beim Erstellen von Schemata im Web in Tableau Server und Tableau Cloud seit Version 2020.4 unterstützt._

Tableau Prep Builder unterstützt die Verbindung mit Daten über den Salesforce-Connector, wie auch Tableau Desktop, allerdings gibt es einige Unterschiede.

- Tableau Prep Builder unterstützt jeden Verknüpfungstyp, den Sie verwenden möchten.
- Benutzerdefinierte SQL kann in Tableau Prep Builder 2022.1.1 oder höher erstellt werden.Schemata, die benutzerdefinierte SQL verwenden, können in 2020.2.1 oder höher ausgeführt und vorhandene Schritte können bearbeitet werden.
- Die Verwendung einer Standardverbindung für das Erstellen einer eigenen benutzerdefinierten Verbindung wird derzeit nicht unterstützt.
- Sie können den Standardnamen einer Datenquelle nicht ändern, um einen eindeutigen ober benutzerdefinierten Namen festzulegen.
- Wenn Sie Schemata auf Tableau Server veröffentlichen und gespeicherte Anmeldeinformationen verwenden möchten, muss der Serveradministrator Tableau Server mit einer OAuth-Client-ID und einem geheimen Schlüssel für den Connector konfigurieren.Weitere Informationen finden Sie unter [Einrichten von OAuth für Salesforce.com](https://help.tableau.com/current/server/de-de/config_oauth_sfdc.htm) in der Hilfe zu Tableau Server.
- Um die inkrementelle Aktualisierung für Schema-Eingaben auszuführen, die den Salesforce-Connector verwenden, müssen Sie Tableau Prep Builder-Version 2021.1.2 oder höher verwenden.Weitere Informationen zur inkrementellen Aktualisierung finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).

Tableau Prep importiert die Daten, indem ein Extrakt erstellt wird.Derzeit werden nur Extrakte für Salesforce unterstützt.Das Laden des ersten Extrakts kann je nach Datenmenge einige Zeit in Anspruch nehmen.Im Eingabeschritt wird ein Timer angezeigt, während die Daten geladen werden.

Allgemeine Informationen zur Verwendung des Salesforce-Connectors finden Sie in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung unter [Salesforce](https://help.tableau.com/current/pro/desktop/de-de/examples_salesforce.htm).

Verbinden mit der Salesforce Data Cloud

Sie können mithilfe des Salesforce Data Cloud-Connectors (veröffentlicht in Tableau Cloud im Oktober 2023) eine Verbindung zu Daten herstellen, die Salesforce Data Cloud verwenden.Weitere Informationen finden Sie unter [Verbinden von Web-Authoring in Tableau Cloud mit der Salesforce Data Cloud](https://help.tableau.com/current/online/de-de/config_oauth_sfdc_cdp_online.htm).

Um eine Verbindung mit Salesforce Data Cloud-Daten herzustellen, verwenden Sie den Salesforce Data Cloud-Connector.Der Salesforce Data Cloud-Connector erkennt Datenräume, präsentiert klarere Objektbeschriftungen und verfügt über beschleunigte Abfragen.

1. Wählen Sie im Bereich "Verbindungen" aus der Server-Connector-Liste Salesforce Cloud.
2. Klicken Sie im Dialogfeld Salesforce Data Cloud auf Anmelden.
3. Melden Sie sich mit Ihrem Benutzernamen und Kennwort bei Salesforce an.
4. Wählen Sie Zulassen aus.
5. Schließen Sie das Browserfenster.
6. Wählen Sie in Tableau Prep einen Datenspeicherplatz aus, um Tabellen anzuzeigen.
7. Wählen Sie eine Tabelle aus.

Verbinden mit Google BigQuery-Daten

Tableau Prep Builder unterstützt das Herstellen einer Verbindung zu Daten über Google BigQuery, genau wie Tableau Desktop.

Sie müssen Anmeldeinformationen konfigurieren, damit Tableau Prep mit Google BigQuery kommunizieren kann.Wenn Sie planen, Schemata in Tableau Server oder Tableau Cloudzu veröffentlichen, müssen OAuth-Verbindungen auch für diese Anwendungen konfiguriert werden.

**Hinweis**: Tableau Prep unterstützt derzeit nicht die Verwendung von Google BigQuery-Anpassungsattributen.

- [OAuth für Google einrichten](https://help.tableau.com/current/server/de-de/config_oauth_google.htm) – OAuth-Verbindungen für Tableau Server konfigurieren.
- [OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm) – OAuth-Verbindungen für Tableau Cloud konfigurieren.

#### Konfigurieren von SSL für die Verbindung mit Google BigQuery (nur MacOS)

Wenn Sie Tableau Prep Builder auf dem Mac verwenden und Sie die Verbindung mit Big Query über einen Proxy herstellen, müssen Sie die SSL-Konfiguration ändern, um sich mit Google BigQuery zu verbinden

**Hinweis**: Für Windows-Benutzer sind keine zusätzlichen Schritte erforderlich.

Gehen Sie wie folgt vor, um SSL für OAuth-Verbindungen mit Google BigQuery zu konfigurieren:

1. Exportieren Sie das SSL-Zertifikat für Ihren Proxy in eine Datei, zum Beispiel "proxy.cer".Ihr Zertifikat finden Sie unter `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Suchen Sie die Version von Java, die Sie zum Ausführen von Tableau Prep Builder verwenden.Beispiel: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Öffnen Sie die Eingabeaufforderung des Terminals und führen Sie den folgenden Befehl für Ihre Tableau Prep Builder-Version aus:
    
    **Hinweis**: Der Befehl "keytoo" muss aus dem Verzeichnis ausgeführt werden, das die Version von Java enthält, die Sie zum Ausführen des Tableau Prep Builder verwenden.Möglicherweise müssen Sie Verzeichnisse wechseln, bevor Sie diesen Befehl ausführen.Zum Beispiel `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Führen Sie dann Befehl "keytool" aus.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Beispiel**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Wenn Sie beim Ausführen des keytool-Befehls FileNotFoundException (Zugriff verweigert) erhalten, versuchen Sie, den Befehl mit umfassenderen Berechtigungen auszuführen.Beispiel: `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Einrichten und Verwalten von Google BigQuery-Zugangsdaten

Die Anmeldeinformationen, die Sie in Ihrem Eingabeschritt für die Verbindung mit Google BigQuery verwenden, müssen mit den Anmeldeinformationen übereinstimmen, die auf der Registerkarte Einstellungen auf der Seite Meine Kontoeinstellungen für Google BigQuery in Tableau Server oder Tableau Cloud eingestellt sind.

Wenn Sie bei der Veröffentlichung Ihres Schemas in Ihrer Authentifizierungseinstellung unterschiedliche Anmeldeinformationen oder keine Anmeldeinformationen auswählen, schlägt das Schema mit einem Authentifizierungsfehler fehl, bis Sie die Verbindung für das Schema in Tableau Server oder Tableau Cloud bearbeiten.

Gehen Sie wie folgt vor, um Ihre Anmeldeinformationen zu bearbeiten:

1. Klicken Sie in Tableau Server oder Tableau Cloud, auf der Registerkarte Verbindungen auf der Google BigQuery-Verbindung auf Weitere Aktionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png).
2. Wählen Sie Verbindung bearbeiten.
3. Wählen Sie die gespeicherten Anmeldeinformationen aus, die auf der Registerkarte Einstellungen auf der Seite Meine Kontoeinstellungen eingestellt sind.

#### Anmeldung mit einer Dienstkontodatei (JSON-Datei)

_Wird in Tableau Prep Builder Version 2021.3.1 und höher unterstützt.Der Zugriff auf das Dienstkonto ist beim Erstellen von Schemata im Web nicht verfügbar_.

1. Fügen Sie ein Dienstkonto als gespeicherte Anmeldeinformation hinzu.Weitere Informationen finden Sie unter [Ändern von OAuth für Google in „Gespeicherte Anmeldeinformationen“](https://help.tableau.com/current/server/de-de/config_oauth_google.htm).
2. Melden Sie sich mit Ihrer E-Mail-Adresse oder Ihrer Telefonnummer bei Google BigQuery an und wählen Sie anschließend Weiter aus.
3. Wählen Sie unter „Authentifizierung“ die Option Mit der Dienstkontodatei (JSON) anmelden aus.
4. Geben Sie den Dateipfad ein oder verwenden Sie die Schaltfläche Durchsuchen, um danach zu suchen.
5. Klicken Sie auf Anmelden.
6. Geben Sie Ihr Kennwort ein, um fortzufahren.
7. Wählen Sie Akzeptieren aus, damit Tableau auf Ihre Google BigQuery-Daten zugreifen kann.Sie werden aufgefordert, den Browser zu schließen.

#### Mit OAuth anmelden

_Wird in Tableau Prep Builder seit Version 2020.2.1 und beim Erstellen von Schemata im Web in Tableau Server und Tableau Cloud seit Version 2020.4 unterstützt._

1. Melden Sie sich mit Ihrer E-Mail-Adresse oder Ihrer Telefonnummer bei Google BigQuery an und wählen Sie anschließend Weiter aus.
2. Wählen Sie unter „Authentifizierung“ die Option Mit OAuth anmelden aus.
3. Klicken Sie auf Anmelden.
4. Geben Sie Ihr Kennwort ein, um fortzufahren.
5. Wählen Sie Akzeptieren aus, damit Tableau auf Ihre Google BigQuery-Daten zugreifen kann.Sie werden aufgefordert, den Browser zu schließen.

Weitere Informationen zum Festlegen und Verwalten Ihrer Anmeldeinformationen finden Sie in den folgenden Themen:

[Kontoeinstellungen verwalten](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

[Veröffentlichen eines Schemas in Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#Publish) für Informationen zum Einstellen von Authentifizierungsoptionen beim Veröffentlichen eines Schemas.

[Anzeigen und Beheben von Fehlern](https://help.tableau.com/current/server/de-de/prep_conductor_monitor_flow.htm#view-and-resolve-errors) für Informationen zur Behebung von Verbindungsfehlern in Tableau Server oder Tableau Cloud.

Herstellen einer Verbindung mit Snowflake

_Wird in Tableau Prep Builder und Tableau Cloud ab Version 2026.3.1 unterstützt._

Tableau Prep unterstützt Verbindungen zu Snowflake-Instanzen, die sich in privaten Netzwerken befinden oder Private Link verwenden.Wenn Sie Prep-Schemas in Tableau Cloud ausführen, werden Abfragen sicher über Ihren Tableau Bridge-Clientpool weitergeleitet, anstatt über das Internet übertragen zu werden.

#### Voraussetzungen

1. Stellen Sie sicher, dass der Tableau Bridge-Client für die Verwendung eines Bridge-Clientpools (nicht des Standardpools) in Tableau Cloud unter Einstellungen > Bridge konfiguriert ist.
2. Fügen Sie Ihre Snowflake-Serveradresse (z. B. privatelink.snowflakecomputing.com) der Zulassungsliste für Privatnetzwerke für Ihren benannten Tableau Bridge-Clientpool hinzu.

Weitere Informationen finden Sie unter [Konfigurieren von Pools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).

#### Verbinden und Veröffentlichen

1. Melden Sie sich in Tableau Prep Builder bei Tableau Cloud an (Server > Anmelden).
2. Wählen Sie im Bereich Verbindungen den Eintrag „Snowflake“ aus.Geben Sie dann Ihre Server-Anmeldeinformationen ein, und wählen Sie Ihre Datenbank und Ihr Schema aus.
3. Erstellen Sie Ihr Schema, und wählen Sie dann im Ausgabeschritt Ausgabe speichern in als Veröffentlichte Datenquelle aus.
4. Wählen Sie im oberen Menü Server > Schema veröffentlichen aus.
5. Wählen Sie im Dialogfeld Schema veröffentlichen im Abschnitt Verbindungen den Punkt Bearbeiten aus.
6. Aktivieren Sie das Kontrollkästchen Direkte Verbindung, betten Sie Ihre Anmeldeinformationen ein, und veröffentlichen Sie das Schema.
7. Öffnen Sie das Schema in Tableau Cloud, und führen Sie dann das Schema aus.

Verbinden mit SAP HANA-Daten

_Wird in Tableau Prep Builder seit Version 2019.2.1 und beim Erstellen von Schemata im Web in Tableau Server und Tableau Cloud seit Version 2020.4 unterstützt._

Tableau Prep Builder, Tableau Server und Tableau Cloud unterstützen Verbindungen zu Daten über SAP HANA genauso wie Tableau Desktop, allerdings gibt es einige Unterschiede.

Stellen Sie eine Verbindung mit der Datenbank auf dieselbe Weise her, die Sie in Tableau Desktop verwenden würden.Weitere Informationen finden Sie unter [SAP HANA](https://help.tableau.com/current/pro/desktop/de-de/examples_saphana.htm).Nachdem Sie die Verbindung hergestellt und nach der Tabelle gesucht haben, ziehen Sie die Tabelle auf den Verknüpfungsbereich, um mit dem Bau Ihres Schemas zu beginnen.

**Hinweis**: Dieser Connector erfordert Tableau Server, Version 2019.2 und höher, um das Schema nach einem Zeitplan auszuführen.Wenn Sie eine frühere Server-Version verwenden, können Sie die Schemadaten über die Befehlszeilenschnittstelle aktualisieren.Weitere Informationen zum Ausführen von Schemata von der Befehlszeile finden Sie unter [Aktualisieren von Schema-Ausgabedateien über die Befehlszeile](https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm).Weitere Informationen zur Versionskompatibilität finden Sie unter [Versionskompatibilität mit Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_conductor_compatibility.htm).

- Wenn Ihre SAP HANA-Datenbank Variablen und Parameter enthält, müssen Sie diese Daten im Eingabeschritt auf der Registerkarte Einstellungen im Abschnitt Variablen und Parameter eingeben, um diese Werte festzulegen.Bei älteren Tableau Prep-Versionen (2026.1 und früher) müssen Sie im Eingabeschritt zu der Registerkarte Variablen und Parameter navigieren.
- Die Verbindung zu SAP HANA-Datenquellen, die Variablen- und Parameterwerte verwenden, wird nur für Live-Datenquellen unterstützt.Für veröffentlichte SAP HANA-Datenquellen wird diese Option nicht unterstützt.
- Ab Tableau Cloud 2026.2 können Sie über Tableau Bridge eine Verbindung zu lokalen SAP HANA-Datenquellen herstellen, die Variablen und Parameter enthalten.
- In Tableau Prep Builder ab Version 2019.2.2 und im Web ab Version 2020.4.1 können Sie initiale SQL-Befehle verwenden, um Ihre Verbindung abzufragen.Wenn mehrere Werte für eine Variable vorliegen, können Sie den gewünschten Wert aus einer Dropdown-Liste auswählen.

**Eingeben von Variablen und Parametern**

1. Stellen Sie eine Verbindung zu Ihrer SAP HANA-Datenquelle her.
2. Wählen Sie im Bereich Eingabe auf der Registerkarte Einstellungen die Variablen und Operanden aus, die Sie verwenden möchten.
    
    ![SAP HANA-Eingabe für Parameter und Variablen](/tableau/current/de-de/prep/de-de/Img/prep_SAPHANA_262.png)
    
    In früheren Versionen (2026.1 und früher) klicken Sie auf die Registerkarte „Variablen und Parameter“, und wählen Sie dann die Variablen und Operanden aus, die Sie verwenden möchten.
    
    ![Wenn mehrere Werte für eine Variable vorliegen, können Sie den gewünschten Wert aus einer Dropdown-Liste auswählen.](/tableau/current/de-de/prep/de-de/Img/prep_SAPHANA.png)
3. Wählen Sie einen Eintrag aus einer Liste mit vorab festgelegten Werten aus, oder geben Sie benutzerdefinierte Werte ein, um Ihre Datenbank abzufragen und die benötigten Werte zurückzugeben, oder fügen Sie weitere Variablen hinzu.Zum Hinzufügen von Variablen klicken Sie auf die Plus-Schaltfläche ![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png) im Bereich Variablen, wählen Sie eine Variable und einen Operanden aus, und geben Sie dann einen benutzerdefinierten Wert ein.
    
    ![Um weitere Werte hinzuzufügen, klicken Sie im Bereich „Variablen“ auf die Plus-Schaltfläche, wählen Sie eine Variable und einen Operanden aus und geben Sie dann einen benutzerdefinierten Wert ein.](/tableau/current/de-de/prep/de-de/Img/prep_SAPHANA2.png)

Herstellen der Verbindung zu räumlichen Dateien und Datenbanken

_Wird in Tableau Prep Builder seit Version 2020.4.1 und beim Erstellen von Schemata im Web in Tableau Server und Tableau Cloud seit Version 2020.4 unterstützt._

Sie können eine Verbindung zu räumlichen Dateien und Datenquellen in Tableau Prep Builder herstellen oder beim Bearbeiten von Schemata im Web.

**Hinweis**: Dateien mit der Erweiterung „.shp“ werden im Internet derzeit nicht unterstützt.Wenn Sie eine Verbindung zu Dateien dieses Typs herstellen müssen, nehmen Sie dies in Tableau Prep Builder vor, und veröffentlichen Sie dann Ihr Schema auf Ihrem Server.

Tableau Prep unterstützt die folgenden Verbindungstypen:

- Formate räumlicher Dateien
    - Tableau Prep Builder: Esri-Shapefiles, Esri File-Geodatenbanken, KML, TopoJSON, GeoJSON, Extrakte, MapInfo MID/MIF, TAB-Dateien und gezippte Shapefiles.
    - Tableau Server und Tableau Cloud: Gezippte Shapefiles, KML, TopoJSON, GeoJSON, Esri File-Geodatenbanken und Extrakte.
- Räumliche Datenbanken (Amazon Redshift, Microsoft SQL Server, Oracle und PostgreSQL).

Ab Version 2026.1 können Sie mithilfe räumlicher Funktionen berechnete Felder erstellen und im Schritt „Verknüpfen“ mithilfe des Operators Überschneidungen räumliche Daten verknüpfen.Weitere Informationen finden Sie unter [Erstellen von räumlichen Berechnungen und Verknüpfungen](https://help.tableau.com/current/prep/de-de/prep_spatial_calculations_and_joins.htm).

Sie können auch räumliche Tabellen mit nicht räumlichen Tabellen mithilfe einer Standardverknüpfung kombinieren und räumliche Daten in einer Extraktdatei (.hyper) ausgeben.Die Visualisierung räumlicher Daten in einer Kartenansicht in Tableau Prep wird derzeit nicht unterstützt.

#### Unterstützte Bereinigungsvorgänge

Bei der Verwendung von räumlichen Daten werden einige Bereinigungsvorgänge nicht unterstützt.Nur die folgenden Bereinigungsvorgänge sind in Tableau Prep verfügbar, wenn Sie mit Formdateidaten arbeiten.

- Filter: Nur zum Entfernen von Null- oder unbekannten Werten
- Feld umbenennen
- Feld duplizieren
- Nur Feld beibehalten
- Feld entfernen
- Berechnetes Feld erstellen

#### Bevor Sie sich verbinden

Stellen Sie vor dem Herstellen einer Verbindung zu räumlichen Dateien sicher, dass sich die folgenden Dateien im selben Verzeichnis befinden:

- **Esri-Shapefiles**: Der Ordner muss .shp-, .shx-, .dbf- und .prj-Dateien sowie .zip-Dateien der Esri-Shapefile enthalten.
- **Esri File-Geodatenbanken**: Der Ordner muss die .gdb oder .zip der .gdb der File-Datenbanken enthalten.
- **KML-Dateien**: Der Ordner muss die .kml-Datei enthalten.(Es sind keine weiteren Dateien erforderlich.)
- **GeoJSON-Dateien**: Der Ordner muss die .geojson-Datei enthalten. (Es sind keine weiteren Dateien erforderlich.)
- **TopoJSON-Dateien**: Der Ordner muss die .json- oder .topojson-Datei enthalten.(Es sind keine weiteren Dateien erforderlich.)

#### Herstellen der Verbindung zu räumlichen Daten

1. Führen Sie einen der folgenden Schritte aus:
    
    - Öffnen Sie Tableau Prep Builder und klicken Sie auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png).
    - Tableau Server oder Tableau Cloud öffnen.Klicken Sie im Menü Erkunden auf Neu > Schema.
2. Wählen Sie in der Liste der Connectoren Räumliche Datei aus.
    
    Räumlichen Feldern wird der räumliche Datentyp zugewiesen. Das kann nicht geändert werden.Wenn die Felder aus einer räumlichen Datei stammen, wird dem Feld der Standardfeldname "Geometrie" zugewiesen.Wenn die Felder aus einer räumlichen Datenbank stammen, werden die Datenbankfeldnamen angezeigt.Wenn Tableau den Datentyp nicht bestimmen kann, wird das Feld als "Null" angezeigt.
    
    ![Tableau Prep mit räumlichen Daten.](/tableau/current/de-de/prep/de-de/Img/prep_spatial.png)

Verbinden mittels ODBC

_Wird unterstützt in Tableau Prep Builder-Version 2019.2.2 und höhere Versionen.Dieser Typ von Connector wird beim Erstellen von Schemata im Web noch nicht unterstützt._

Wenn Sie eine Verbindung zu Datenquellen herstellen müssen, die nicht im Bereich Verbindungen aufgeführt sind, können Sie sich mit jeder Datenquelle über den Other Databases (ODBC)\-Connector verbinden, der den SQL-Standard unterstützt und die ODBC-API implementiert.Die Verbindung mit Daten über den Other Databases (ODBC)\-Connector funktioniert ähnlich wie bei der Verwendung in Tableau Desktop, allerdings gibt es einige Unterschiede:

- Sie können sich nur mit der Option DSN (Data Source Name) verbinden.
- Um Ihr Schema in Tableau Server zu veröffentlichen und auszuführen, muss der Server mit einem passenden DSN konfiguriert werden.
    
    **Hinweis**: Das Ausführen von Schemata von der Befehlszeile, die den Other Databases-Connector (ODBC) beinhalten, wird derzeit nicht unterstützt.
- Es gibt einen einzigen Verbindungsvorgang sowohl für Windows als auch für MacOS.Die Abfrage von Verbindungsattributen für ODBC-Treiber (Windows) wird nicht unterstützt.
- Nur 64-Bit-Treiber werden vom Tableau Prep Builder unterstützt.

#### Bevor Sie sich verbinden

Um eine Verbindung zu Ihren Daten über den Other Databases (ODBC)\-Connector herzustellen, müssen Sie den Datenbanktreiber installieren und Ihren DSN (Data Source Name) einrichten und konfigurieren.Um Schemata in Tableau Server zu veröffentlichen und auszuführen, muss der Server auch mit einem passenden DSN konfiguriert werden.

> [!IMPORTANT]
> 
> **Wichtig**: Der Tableau Prep Builder unterstützt nur 64-Bit-Treiber.Wenn Sie bereits einen 32-Bit-Treiber eingerichtet und konfiguriert haben, müssen Sie ihn möglicherweise deinstallieren und dann die 64-Bit-Version installieren, falls der Treiber nicht zulässt, dass beide Versionen gleichzeitig installiert werden.

1. Erstellen Sie einen DSN entweder mit dem ODBC Data Source Administrator (64-Bit) (Windows) oder mit einem ODBC Manager-Dienstprogramm (MacOS).
    
    Wenn Sie das Dienstprogramm nicht auf Ihrem Mac installiert haben, können Sie es (z. B. unter [www.odbcmanager.net](http://www.odbcmanager.net/)) herunterladen oder die Datei odbc.ini manuell bearbeiten.
2. Fügen Sie im ODBC Data Source Administrator (64-Bit) (Windows) oder im ODBC Manager-Dienstprogramm (MacOS) eine neue Datenquelle hinzu, wählen Sie dann den Treiber für die Datenquelle aus und klicken Sie auf Fertig stellen.
    
    ![Liste der Treiber zum Einrichten einer neuen Datenquelle in Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_odbc_driver_setup.png)
3. Geben Sie im Dialogfeld ODBC-Treiber-Setup die Konfigurationsinformationen wie Servername, Port, Benutzername und Passwort ein.Klicken Sie auf Testen (wenn Ihr Dialog diese Option hat), um zu überprüfen, ob Ihre Verbindung korrekt eingerichtet ist, und speichern Sie dann Ihre Konfiguration.
    
    **Hinweis**: Der Tableau Prep Builder unterstützt keine Abfrage von Verbindungsattributen, daher müssen Sie diese Informationen bei der Konfiguration des DNS einstellen.
    
    Dieses Beispiel zeigt den Konfigurationsdialog für einen MySQL-Connector.
    
    ![Konfigurationsfenster für die MySWL Connector-Datenquelle.](/tableau/current/de-de/prep/de-de/Img/prep_odbc_driver_setup2.png)

#### Verbinden über Other Databases (ODBC)

1. Öffnen Sie Tableau Prep Builder und klicken Sie auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png).
2. Wählen Sie in der Liste der Connectors Other Databases (ODBC) aus.
3. Wählen Sie im Dialogfeld Other Databases (ODBC) einen DSN aus der Dropdown-Liste aus und geben Sie den Benutzernamen und das Passwort ein.Klicken Sie dann auf Anmelden.
    
    ![Anmeldefenster für andere Datenbanken.](/tableau/current/de-de/prep/de-de/Img/prep_ODBC_signin.png)
4. Wählen Sie im Anpassungsbereich Ihre Datenbank aus der Dropdown-Liste aus.
    
    ![Verbindungsliste für andere Tableau Prep-Datenbanken.](/tableau/current/de-de/prep/de-de/Img/prep_ODBC_connection.png)

Verbinden mit Microsoft Excel-Daten und Bereinigen mithilfe von Data Interpreter

_Wird nur für direkte Microsoft Excel-Verbindungen unterstützt.Data Interpreter ist derzeit nicht für Excel-Dateien verfügbar, die in Cloud-Laufwerken gespeichert sind._

**Hinweis**: Das Ausführen von Tableau Prep Conductor zur Aktualisierung von Tableau Prep-Schemata, die über Bridge eine Verbindung zu Flatfiles herstellen, wird nicht unterstützt.Um erfolgreiche Prep Conductor-Schemaaktualisierungen zu ermöglichen, verschieben Sie das Flatfile an einen Speicherort, auf den Tableau Cloud direkt zugreifen kann (Google Drive, Box, Dropbox usw.).

Beim Arbeiten mit Microsoft Excel-Dateien können Sie mit dem Data Interpreter Untertabellen in Ihren Daten erkennen und belanglose Informationen entfernen, um die Daten für die Analyse vorzubereiten.Beim Aktivieren von Data Interpreter werden diese Untertabellen erkannt und im Abschnitt Tabellen des Bereichs Verbindungen als neue Tabellen aufgelistet.Anschließend können Sie sie in den Bereich Schema ziehen.

Wenn Sie Data Interpreter deaktivieren, werden diese Tabellen aus dem Bereich Verbindungen entfernt.Wenn diese Tabellen bereits in dem Schema verwendet werden, führt dies zu Schemafehlern in den fehlenden Daten.

**Hinweis**: Derzeit erkennt der Dateninterpreter nur Untertabellen in Ihren Excel-Tabellen und unterstützt nicht die Angabe der Startzeile für Textdateien und Arbeitsblätter.Außerdem sind Tabellen, die von Data Interpreter erkannt wurden, nicht in den Suchergebnissen der Platzhaltervereinigung enthalten.

Das Beispiel unten zeigt die Ergebnisse der Verwendung von Data Interpreter in einem Excel-Arbeitsblatt im Bereich Verbindungen.Data Interpreter hat zwei zusätzliche Untertabellen erkannt.

<table><tbody><tr><th>Vor Data Interpreter</th><th>Nach Data Interpreter</th></tr><tr><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_DIbefore.png" alt="Das Kontrollkästchen „Data Interpreter verwenden“ im Bereich „Verbindungen“ in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_DIafter.png" alt="Die Ergebnisse des Data Interpreter werden im Abschnitt „Tabellen“ des Bereichs „Verbindungen“ in Tableau Prep angezeigt und zeigen eine Liste der gefundenen Untertabellen."></td></tr></tbody></table>

Wenn Sie Data Interpreter verwenden möchten, führen Sie die folgenden Schritte aus:

1. Wählen Sie Mit Daten verbinden und dann Microsoft Excel aus.
2. Wählen Sie Ihre Datei aus, und klicken Sie auf Öffnen.
3. Aktivieren Sie das Kontrollkästchen Data Interpreter verwenden.
4. Ziehen Sie die neue Tabelle in den Bereich **Schema**, um sie in Ihr Schema einzubeziehen.Wenn Sie die alte Tabelle entfernen möchten, klicken Sie mit der rechten Maustaste auf den Eingabeschritt für die alte Tabelle, und wählen Sie Entfernen aus.

## Verbinden mithilfe von benutzerdefinierten Connectoren

Wenn Tableau Prep keinen integrierten Connector für Ihre ODBC- und JDBC-basierten Daten bereitstellt, können Sie einen benutzerdefinierten Connector verwenden.Sie haben folgende Möglichkeiten:

- Verwenden Sie einen von Partnern erstellten Connector.Weitere Informationen zu Connectoren in Exchange finden Sie unter [Verwenden von von Partnern erstellten Connectoren](#partner_connect).
- Verwenden Sie einen benutzerdefinierten Connector, der mit dem Tableau Connector-SDK erstellt wurde.Das Connector-SDK bietet Tools zum Erstellen eines benutzerdefinierten Connectors für ODBC- oder JDBC-basierte Daten.Mehr Informationen finden Sie unter [Connectoren, die mit dem Tableau Connector-SDK erstellt wurden](https://help.tableau.com/current/pro/desktop/de-de/examples_connector_sdk.htm) in der Tableau Desktop\-Hilfe.

Benutzerdefinierte Connectoren für ODBC- und JDBC-basierte Daten werden in Tableau Prep Builder Version 2020.4.1 und höher unterstützt.

Connector-Entwickler finden mehr Informationen unter [Run Your Connector](https://tableau.github.io/connector-plugin-sdk/docs/run-taco) (Ausführen Ihres Connectors).

Für einige benutzerdefinierte Connectoren muss ein zusätzlicher Treiber installiert werden.Wenn Sie während des Verbindungsvorgangs dazu aufgefordert werden, folgen Sie den Anweisungen zum Herunterladen und Installieren des erforderlichen Treibers.Benutzerdefinierte Connectoren können derzeit nicht mit Tableau Cloud verwendet werden.

#### Verwenden von von Partnern erstellten Connectoren

Von Partnern erstellte oder andere benutzerdefinierte Connectoren sind im Bereich „Verbinden“ verfügbar.Diese Connectoren sind unter „Zusätzliche Verbindungen“ aufgeführt und auch über die [Tableau Exchange-Connectoren](https://extensiongallery.tableau.com/de-de/connectors) Seite verfügbar.

1. Klicken Sie auf Verbindungen im linken Bereich.
2. Klicken Sie im Abschnitt Zusätzliche Connectoren auf den Connector, den Sie verwenden möchten.
3. Klicken Sie auf Installieren und Tableau neu starten.
    
    Nachdem der Connector installiert wurde, wird er im Abschnitt **Mit einem Server** des Bereichs "Verbinden" angezeigt.

**Hinweis:** Wenn Sie eine Warnung erhalten, dass die Connectoren nicht geladen werden können, installieren Sie die benötigte .taco-Datei von der Seite [Tableau Exchange-Connectoren](https://extensiongallery.tableau.com/de-de/connectors).Wenn Sie aufgefordert werden, die Treiber zu installieren, wechseln Sie zu [Tableau Exchange](https://extensiongallery.tableau.com/de-de/connectors), wo Sie Download-Anweisungen und Speicherorte für Treiber erfahren.

## Herstellen von Verbindungen zu veröffentlichten Datenquellen

Veröffentlichte Datenquellen sind solche, die Sie für andere freigeben können.Wenn Sie eine Datenquelle anderen Benutzern zur Verfügung stellen möchten, können Sie sie aus Tableau Prep Builder (Version 2019.3.1 und höher) in Tableau Server oder Tableau Cloud oder als Ausgabe aus Ihrem Schema veröffentlichen.

Sie können eine veröffentlichte Datenquelle als Eingabedatenquelle für Ihr Schema verwenden, unabhängig davon, ob Sie in Tableau Prep Builder oder im Web arbeiten.

**Hinweis**: Wenn Sie ein Schema veröffentlichen, das eine veröffentlichte Datenquelle als Eingabe enthält, wird der Herausgeber als standardmäßiger Schemabesitzer zugeordnet.Wenn das Schema ausgeführt wird, verwendet es den Schemabesitzer für das Konto Ausführen als.Weitere Informationen über das Konto Ausführen als finden sich unter [Konto Als Dienst ausführen](https://help.tableau.com/current/server/de-de/runas.htm).Nur der Site- oder Serveradministrator kann den Eigentümer von Schemata in Tableau Server oder Tableau Cloud ändern, und zwar ausschließlich auf sich selbst.

Tableau Prep Builder unterstützt:

- Veröffentlichte Datenquellen mit Benutzerfiltern oder -funktionen in Tableau Prep Builder seit Version 2021.1.3.
- Verbindungen zu einem einzelnen Server und Site.Die Anmeldung bei einem anderen Server oder demselben Server und einer anderen Site wird nicht unterstützt.Sie müssen für das Folgende den gleichen Server oder die gleiche Site-Verbindung verwenden:
    
    - Verbinden Sie sich mit der veröffentlichten Datenquelle.
    - Veröffentlichen Sie die Schema-Ausgabe in Tableau Server oder Tableau Cloud.
    - Planen Sie das Schema für die Ausführung auf Tableau Server oder Tableau Cloud.
    
    Wenn Ihr Schema veröffentlichte Datenquellen verwendet und Sie sich vom Server abmelden, wird die Schema-Verbindung unterbrochen.Das Schema befindet sich in einem Fehlerzustand und Sie können die Daten aus der veröffentlichten Datenquelle nicht im Profilbereich oder Datenraster sehen.

**Hinweis:** Tableau Prep Builder unterstützt keine veröffentlichten Datenquellen, die mehrdimensionale (Cube-)Daten, Multi-Server-Verbindungen oder veröffentlichte Datenquellen mit zugehörigen Tabellen enthalten.

Tableau Server Und Tableau Cloud unterstützen:

- Veröffentlichte Datenquellen mit Benutzerfiltern oder -funktionen in Tableau Server und Tableau Cloud seit Version 2021.2.
- Erstellen oder Bearbeiten eines Schemas im Web mithilfe einer veröffentlichten Datenquelle (Tableau Server oder Tableau Cloud, Version 2020.4 und höher)
- Eine Verbindung mit veröffentlichten Datenquellen herstellen (Tableau Server und Tableau Cloud, Version 2019.3 1 und höher)
    
    **Hinweis:** Frühere Versionen von Tableau Server unterstützen möglicherweise nicht alle Funktionen der veröffentlichten Datenquelle.

#### Über Anmeldeinformationen und Berechtigungen:

- Ihnen muss auf der Server-Site, bei der Sie angemeldet sind, eine Rolle als Explorer oder höher zugewiesen sein, um eine Verbindung zu veröffentlichten Datenquellen herzustellen.Nur Creators können Schemata im Web erstellen oder bearbeiten.Weitere Informationen zu den Site-Rollen finden Sie unter [Benutzer-Site-Rollen festlegen](https://help.tableau.com/current/server/de-de/users_site_roles.htm) in der Tableau Server-Hilfe.
- In Tableau Prep Builder wird der Zugriff auf die Datenquelle basierend auf der Identität des beim Server angemeldeten Benutzers autorisiert.Ihnen werden nur die Daten angezeigt, auf die Sie Zugriff haben.
- Bei der Webdokumenterstellung in Tableau Prep (Tableau Server und Tableau Cloud) wird der Zugriff auf Datenquellen auch basierend auf der Identität des Benutzers autorisiert, der beim Server angemeldet ist.Ihnen werden nur die Daten angezeigt, auf die Sie Zugriff haben.
    
    Wenn Sie das Schema jedoch manuell oder mithilfe eines Zeitplans ausführen, wird der Zugriff auf die Datenquelle basierend auf der Identität des Schemaeigentümers autorisiert.Der letzte Benutzer, der ein Schema veröffentlicht hat, wird der neue Schemaeigentümer.
- Site- und Server-Administratoren können den Schemaeigentümer ändern, aber nur auf sich selbst.
- Für die Verbindung mit der veröffentlichten Datenquelle müssen Anmeldeinformationen eingebettet werden.
    
    **Tipp:** Wenn für die Datenquelle keine Anmeldeinformationen eingebettet sind, aktualisieren Sie die Datenquelle, um die eingebetteten Anmeldeinformationen aufzunehmen.

### Verwenden von veröffentlichten Datenquellen in Ihrem Schema

Um eine Verbindung mit einer veröffentlichten Datenquelle herzustellen und sie in Ihrem Schema zu verwenden, befolgen Sie die Anweisungen für Ihre Tableau Prep-Version:

Tableau Prep Builder-Version 2020.2.2 und später und im Web

Sie können direkt über den Bereich "Verbinden" eine Verbindung zu veröffentlichten Datenquellen und weiteren herstellen, die in Tableau Server oder Tableau Cloud gespeichert sind.Wenn Sie das [Datenmanagement](https://www.tableau.com/de-de/products/add-ons/data-management) mit Tableau Catalog aktiviert haben, können Sie auch nach Datenbanken und Tabellen suchen und eine Verbindung zu ihnen herstellen sowie nach Metadaten zu den Datenquellen (z. B. Beschreibungen, Datenqualitätswarnungen und Zertifizierungen) anzeigen oder filtern.

Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

1. Öffnen Sie Tableau Prep Builder und klicken Sie auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png).
    
    Klicken Sie bei der Webdokumenterstellung auf der Startseite auf Erstellen > Schema oder auf der Seite Erkunden auf Neu > Schema.Klicken Sie anschließend auf Verbindung zu Daten herstellen.
2. Wählen Sie im Bereich Verbinden unter DatensucheTableau Server aus.
    
    ![Tableau Prep-Verbindung zu Tableau Server.](/tableau/current/de-de/prep/de-de/Img/prep_SearchDataCatalog.png)
3. Melden Sie sich an, um eine Verbindung zu Ihrem Server oder Ihrer Site herzustellen.
    
    In der Webdokumenterstellung wird das Dialogfeld Suche nach Daten für den Server geöffnet, bei dem Sie angemeldet sind.Seit Version 2025.3 können Sie auch Ihre Server-Authentifizierungsmethode (eingebetteter Browser oder Standardbrowser) auswählen.Weitere Informationen finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#before-you-publish).
4. Suchen Sie im Dialogfeld Datensuche aus einer Liste verfügbarer veröffentlichter Datenquellen.Verwenden Sie die Filteroption, um nach Verbindungstyp und zertifizierten Datenquellen zu filtern.
5. Wählen Sie die Datenquelle aus, die Sie verwenden möchten, und klicken Sie dann auf Verbinden.
    
    Wenn Sie nicht über die Berechtigung zum Herstellen einer Verbindung mit einer Datenquelle verfügen, sind die Zeile und die Schaltfläche Verbindenabgeblendet.
    
    **Hinweis:** Die Dropdown-Liste Inhaltstyp wird nicht angezeigt, wenn Datenmanagement mit Tableau Catalog nicht aktiviert ist.In der Liste werden nur veröffentlichte Datenquellen angezeigt.
    
    ![Suchen Sie nach dem Bereich „Daten“ mit dem ausgewählten Inhaltstyp „Datenquellen“.](/tableau/current/de-de/prep/de-de/Img/prep_SearchDataCatalog2.png)
6. Die Datenquelle wird dem Schemabereich hinzugefügt.Im Bereich Verbindungen können Sie weitere Datenquellen auswählen oder die Suchoption verwenden, um Ihre Datenquelle zu finden und sie in den Schemabereich zu ziehen, um Ihr Schema aufzubauen.Die Registerkarte Tableau Server im Eingabebereich zeigt Details zur veröffentlichten Datenquelle.
    
    ![Ein Tableau Prep-Schema, das im Bereich „Verbindungen“ eine Liste durchsuchbarer Datenquellen anzeigt.](/tableau/current/de-de/prep/de-de/Img/prep_dai_metadata.png)
7. (Optional) Wenn Sie Datenmanagement mit Tableau Catalog aktiviert haben, verwenden Sie die Dropdown-Liste Inhaltstyp, um nach Datenbanken und Tabellen zu suchen.
    
    ![Suchen Sie nach dem Bereich „Daten“ mit dem ausgewählten Inhaltstyp „Datenquellen“.](/tableau/current/de-de/prep/de-de/Img/prep_SearchDataCatalog3.png)
    
    Sie können die Filteroption in der oberen rechten Ecke verwenden, um Ihre Ergebnisse nach Verbindungstyp, Datenqualitätswarnungen und Zertifizierungen zu filtern.
    
    ![Eine Suchleiste mit Filtern für Verbindungstyp, Datenqualitätswarnungen und Zertifizierung.](/tableau/current/de-de/prep/de-de/Img/prep_connectto_filter.png)

Tableau Prep Builder-Version 2020.2.1 und früher

1. Öffnen Sie Tableau Prep Builder und klicken Sie auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png).
2. Wählen Sie in der Liste der Connectors Tableau Server aus.
    
    ![Der Tableau Prep Connect-Bereich zeigt die hervorgehobene Tableau Server-Verbindung.](/tableau/current/de-de/prep/de-de/Img/prep_connect_dai.png)
3. Melden Sie sich an, um eine Verbindung zu Ihrem Server oder Ihrer Site herzustellen.
4. Wählen Sie Ihre Datenquelle aus oder verwenden Sie die Suchfunktion, um Ihre Datenquelle zu finden und ziehen Sie sie in den Bereich Schema, um Ihr Schema zu starten.Die Registerkarte Tableau Server im Eingabebereich zeigt Details zur veröffentlichten Datenquelle.
    
    ![Ein Tableau Prep-Schema, das im Bereich „Verbindungen“ eine Liste durchsuchbarer Datenquellen anzeigt.](/tableau/current/de-de/prep/de-de/Img/prep_dai_metadata.png)

## Herstellen einer Verbindung zu virtuellen Verbindungen

_Wird in Tableau Prep Builder ab Version 2021.4.1 und in Tableau Server und Tableau Cloud ab Version 2021.4 unterstützt.Datenmanagement ist erforderlich, um dieses Feature verwenden zu können._

Sie können eine Verbindung zu Daten herstellen, indem Sie virtuelle Verbindungen für Ihre Schemata verwenden.Virtuelle Verbindungen sind eine gemeinsam nutzbare Ressource, die einen zentralen Zugriffspunkt auf Daten bietet.

#### Überlegungen beim Herstellen einer Verbindung mit virtuellen Verbindungen:

- Die Datenbankanmeldeinformationen sind in der virtuellen Verbindung eingebettet.Sie müssen sich nur bei Ihrem Server anmelden, um auf die Tabellen in der virtuellen Verbindung zuzugreifen.
- Datenrichtlinien, die Sicherheit auf Zeilenebene anwenden, können in die virtuelle Verbindung aufgenommen werden.Wenn Sie mit Ihren Schemata arbeiten und diese ausführen, werden nur Tabellen, Felder und Werte angezeigt, auf die Sie Zugriff haben.
- Sicherheit auf Zeilenebene in virtuellen Verbindungen gilt nicht für die Schemaausgabe.Allen Benutzern mit Zugriff auf die Schemaausgabe werden die gleichen Daten angezeigt.
- Benutzerdefinierte SQL und Initial SQL werden nicht unterstützt.
- Parameter werden nicht unterstützt.Weitere Informationen zur Verwendung von Parametern in Ihrem Schema finden Sie unter [Erstellen und Verwenden von Parametern in Schemata](https://help.tableau.com/current/prep/de-de/prep_parameters.htm).

Weitere Informationen zu virtuellen Verbindungen und Datenrichtlinien finden Sie in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm)\-Hilfe.

1. Öffnen Sie Tableau Prep Builder und klicken Sie auf die Schaltfläche Verbindung hinzufügen![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png).
    
    Klicken Sie bei der Webdokumenterstellung auf der Startseite auf Erstellen > Schema oder auf der Seite Erkunden auf Neu > Schema.Klicken Sie anschließend auf Verbindung zu Daten herstellen.
2. Wählen Sie im Bereich Verbinden unter DatensucheTableau Server aus.
    
    ![Tableau Prep-Verbindung zu Tableau Server.](/tableau/current/de-de/prep/de-de/Img/prep_SearchDataCatalog.png)
3. Melden Sie sich an, um eine Verbindung zu Ihrem Server oder Ihrer Site herzustellen.
    
    In der Webdokumenterstellung wird das Dialogfeld Datensuche für den Ordner geöffnet, bei dem Sie angemeldet sind.
4. Klicken Sie auf Alle Typen.
    
    ![](/tableau/current/de-de/prep/de-de/Img/prep_search_vconn.png)
5. Wählen Sie Virtuelle Verbindungen aus.
    
    ![](/tableau/current/de-de/prep/de-de/Img/prep_select_vconn.png)
6. Wählen Sie die Datenquelle aus, die Sie verwenden möchten, und klicken Sie dann auf Verbinden.
7. Die Datenquelle wird dem Schemabereich hinzugefügt.Im Bereich Verbindungen können Sie in der Liste der Tabellen auswählen, die in der virtuellen Verbindung enthalten sind, und diese in den Schemabereich ziehen, um mit Ihrem Schema zu beginnen.
    
    ![Tableau Prep-Tabellen und Datenvorschau.](/tableau/current/de-de/prep/de-de/Img/prep_virtual_connections3.png)

**Hinweis**: Wenn beim Herstellen einer Verbindung mit einer virtuellen Verbindung im Anpassungsbereich Vorgänge vom Typ Umbenennung angezeigt werden, entfernen Sie diese nicht.Tableau Prep generiert diese Vorgänge automatisch, um Feldern benutzerfreundliche Namen zum Anzeigen zuzuordnen.

## Verbinden mit Tableau-Datenextrakten

Sie können eine Verbindung zu einem Datenextrakt als Eingabe für Ihr Datenschema herstellen.Extrakte sind gespeicherte Teilmengen von Daten, die Sie mithilfe von Filtern und der Konfiguration anderer Beschränkungen erstellen können.Extrakte werden als .hyper-Dateien gespeichert.

Weitere Informationen zur Verwendung von Extrakten mit Tableau Prep Builder finden Sie unter [Speichern und Freigeben Ihrer Arbeit](https://help.tableau.com/current/prep/de-de/prep_save_share.htm).

## Verbinden mit Daten über Tableau Catalog

Wenn Sie das [Datenmanagement](https://www.tableau.com/de-de/products/add-ons/data-management) mit Tableau Catalog aktiviert haben, können Sie auch nach Datenbanken, Dateien und Tabellen suchen, die in Tableau Server oder Tableau Cloud gespeichert sind, und Verbindungen zu ihnen herstellen.

Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

## Andere Verbindungsoptionen

Wenn Sie eine Verbindung herstellen, werden möglicherweise auch die folgenden Optionen angezeigt, je nachdem, welche Verbindung Sie auswählen.

### Verbindung zu Daten mithilfe von benutzerdefinierter SQL

Wenn Sie genau wissen, welche Informationen Sie aus einer Datenbank benötigen, und sich mit der Erstellung von SQL-Abfragen auskennen, können Sie benutzerdefinierte SQL-Abfragen verwenden, um auf Daten zuzugreifen, genau wie in Tableau Desktop.Sie können benutzerdefinierte SQL verwenden, um Ihre Daten in unterschiedlichen Tabellen zu vereinen, Felder für datenbankübergreifende Vereinigungen umzuwandeln, die Größe Ihrer Daten zu Analysezwecken zu verringern oder neu zu strukturieren usw.

1. Stellen Sie eine Verbindung mit der Datenquelle her und wählen Sie im Bereich "Verbindungen" im Feld "Datenbank" eine Datenbank aus.
2. Klicken Sie auf den Link Benutzerdefiniertes SQL, um die Registerkarte "Benutzerdefinierte SQL" zu öffnen.
    
    ![Die benutzerdefinierte SQL-Registerkarte in einem Tableau Prep-Schemaeingabeschritt, in der Sie eine SQL-Abfrage eingeben können, um eine Verbindung zu Daten herzustellen.](/tableau/current/de-de/prep/de-de/Img/prep_custom_sql.png)
3. Geben Sie die Abfrage ein oder fügen Sie sie in das Textfeld ein und klicken Sie anschließend auf "Ausführen", um die Abfrage auszuführen.
    
    ![Die benutzerdefinierte SQL-Registerkarte in einem Tableau Prep-Schema-Eingabeschritt zeigt eine Beispiel-SQL-Abfrage.](/tableau/current/de-de/prep/de-de/Img/prep_custom_SQL2.png)
4. Fügen Sie im Schemabereich einen Bereinigungsschritt hinzu, um zu sehen, dass dem Schema nur relevante Felder aus der benutzerdefinierten SQL-Abfrage hinzugefügt werden.

### Verwenden von anfänglichen SQL-Anweisungen zum Abfragen Ihrer Verbindungen

_Wird in Tableau Prep Builder Version 2019.2.2 und höher unterstützt, und wenn Schemata im Web ab Version 2020.4.1 erstellt werden_

Sie können einen Initial SQL-Befehl angeben, der dann ausgeführt wird, wenn eine Verbindung zu einer Datenbank hergestellt wird, die ihn unterstützt.Wenn Sie sich beispielsweise mit Amazon Redshift verbinden, können Sie eine SQL-Anweisung eingeben, um beim Verbinden mit der Datenbank einen Filter anzuwenden, genau wie beim Hinzufügen von Filtern im Eingabeschritt.Der SQL-Befehl wird angewendet, bevor Daten abgetastet und in den Tableau Prep geladen werden.

Ab Tableau Prep Builder-Version 2020.1.3 und im Web können Sie auch Parameter für die Übergabe von Anwendungsnamen, Versionen und Schemanamen hinzufügen, um bei der Abfrage Ihrer Datenquelle Tracking-Daten mit einzubeziehen.

### Ausführen von initialen SQL-Befehlen

Um Ihre Daten zu aktualisieren und den initialen SQL-Befehl auszuführen, gehen Sie wie folgt vor:

- Ändern Sie den anfänglichen SQL-Befehl und aktualisieren Sie den Eingabeschritt, indem Sie erneut eine Verbindung herstellen.
- Führen Sie das Schema aus.Der anfängliche SQL-Befehl wird ausgeführt, bevor alle Daten verarbeitet werden.
- Führen Sie das Schema in Tableau Server oder Tableau Cloud aus.Anfängliche SQL-Befehle werden bei jeder Ausführung des Schemas ausgeführt, und zwar im Rahmen des Datenladevorgangs.

**Hinweis**: [Datenmanagement](https://www.tableau.com/de-de/products/add-ons/data-management) ist erforderlich, um Ihr Datenschema zeitplangesteuert in Tableau Server oder Tableau Cloud auszuführen.Weitere Informationen zu Datenmanagement finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/server/de-de/dm_overview.htm).

![Ein Formular zur Verbindung mit Amazon Redshift.](/tableau/current/de-de/prep/de-de/Img/prep_initialSQL.png)

1. Wählen Sie im Anpassungsbereich einen Connector in der Liste aus, der Initial SQL unterstützt.
2. Klicken Sie auf den Link Initial SQL zeigen , um den Dialog zu erweitern und Ihre SQL-Anweisungen einzugeben.

### Parameter in einer anfänglichen SQL-Anweisung einschließen

_Wird in Tableau Prep Builder Version 2020.1.3 und höher und beim Erstellen von Schemata im Web ab Version 2020.4.1 unterstützt._

Sie können die folgenden Parameter an Ihre Datenquelle übergeben, um zusätzliche Details über Ihre Tableau Prep-Anwendung, die Version und den Schemanamen hinzuzufügen.Die Parameter TableauServerUser und TableauServerUserFull werden derzeit nicht unterstützt.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parameter</th><th>Beschreibung</th><th>Zurückgegebener Wert</th></tr><tr><td>TableauApp</td><td>Die Anwendung, die für den Zugriff auf Ihre Datenquelle verwendet wird</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>Die Versionsnummer der Anwendung</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: Gibt die genaue Version zurück.Beispiel: 2020.4.1.</p><p>Tableau Prep Conductor: Gibt die Hauptversion des Servers zurück, auf dem Tableau Prep Conductor aktiviert ist.Beispiel: 2020.4</p></td></tr><tr><td>FlowName</td><td>Der Name der TFL-Datei in <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Beispiel: Unterhaltungsdaten_bereinigt</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt