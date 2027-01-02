---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34501faad533dd5383475a26fc5c53af0f1f9496a6d12ca5836269a7c38ca55d
title: Databricks
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0a32f54ffb97a6a9efff94b12f45e92d9b8a443ec3f6b9891b466695c5207db
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Databricks

In diesem Artikel wird beschrieben, wie Sie Tableau mit einer Databricks-Datenbank verbinden und die Datenquelle einrichten.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten
- HTTP-Pfad zur Datenquelle
- Authentifizierungsmethode:
    - Databricks-Anmeldung (empfohlen)
    - Persönliches Zugriffstoken
    - Dienstprinzipal
- Melden Sie sich mit Anmeldeinformationen an, die für die von Ihnen gewählte Authentifizierungsmethode verwendet werden sollen:
    - Databricks-Anmeldedetails (OAuth)
    - Kennwort für den persönlichen Zugriffstoken
    - Dienstprinzipal-Client-ID und -Geheimnis
- Rufen Sie Verbindungsdetails für eine Databricks-Rechenressource ab.
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Databricks aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Server-Hostnamen ein.
    2. Geben Sie den HTTP-Pfad zur Datenquelle ein.
    3. Wählen Sie die Authentifizierungsmethode aus: Databricks-Anmeldung (empfohlen), Persönliches Zugriffstoken oder Dienstprinzipal.
        
        Hinweis: Einfache Authentifizierung mit einem Databricks-Benutzernamen und -Kennwort hat im Juli 2024 das Ende ihrer Lebensdauer erreicht. Weitere Informationen finden Sie unter [Ende der Lebensdauer für von Databricks verwaltete Kennwörter](https://docs.databricks.com/en/security/auth/password-deprecation.html).
    4. Geben Sie die Anmeldeinformationen für die von Ihnen gewählte Authentifizierungsmethode ein:
        
        - Für eine Databricks-Anmeldung melden Sie sich mit Ihrer konfigurierten OAuth-Anwendung an. Weitere Informationen finden Sie unter [Konfigurieren von Databricks-Anmeldung in Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html).
        - Geben Sie für den persönlichen Zugriffstoken das entsprechende **Kennwort**ein. (Informationen zu Zugriffstoken finden Sie auf der Databricks-Website unter [Persönliche Zugriffstoken](https://docs.databricks.com/aws/en/dev-tools/auth/pat).)
        - Geben Sie als Dienstprinzipal eine Client-ID und ein -Geheimnis an. (Weitere Informationen zum Verwalten von Databricks-Dienstprinzipalen finden Sie unter [Verwalten von Dienstprinzipalen](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) auf der Databricks-Website.)
    5. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    6. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Schema ein Schema aus oder suchen Sie über das Textfeld ein Schema nach Namen.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Bewährte Praktiken und Fehlerbehebung bei Databricks

Weitere Informationen über das Optimieren Ihrer Arbeitsmappen, Verbindungen und der allgemeinen Tableau-Leistung finden Sie in [Optimieren der Arbeitsmappenleistung](https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- Informationen zu Best Practices und der Fehlerbehebung bei der Verwendung von Tableau mit Databricks-Clustern finden Sie in [Connect Tableau and Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) (Tableau und Databricks verbinden) in der Databricks-Dokumentation.