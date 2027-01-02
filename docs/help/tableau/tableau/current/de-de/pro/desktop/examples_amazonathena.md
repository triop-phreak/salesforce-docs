---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78384eb2409361c4df13a0c5e9ec13c835636853e68b0cdbcda05cd16e5d42a7
title: Amazon Athena
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2d8da18f4a23d19f94bfc16ec17508b1d664d1263c307557123c9f1bfc2657b
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Amazon Athena

In diesem Abschnitt wird beschrieben, wie von Tableau aus eine Verbindung mit Amazon Athena-Daten hergestellt und die Datenquelle eingerichtet wird.Weitere Informationen zur Verwendung von OAuth/OIDC mit Amazon Athena finden Sie unter [Einrichten von Amazon Athena IAM OAuth](https://help.tableau.com/current/pro/desktop/de-de/amazon_athena_idp.htm).

**Hinweis:** Um eine Verbindung zu Amazon Athena herzustellen, müssen die Ports 443 (SSL) und 444 offen sein.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten.Das Format sollte wie folgt lauten: athena.\[region\].amazonaws.com.Beispiel: `athena.us-east-1.amazonaws.com`
- Benennen Sie das S3-Staging-Verzeichnis.Beispiel: `s3://aws-athena-query-results-123456785678-us-eastexample-2/`.
- Zugangsschlüssel für Amazon Web Services (AWS) (Zugangsschlüssel-ID und geheimer Zugangsschlüssel).Weitere Informationen finden Sie im Abschnitt [Zugangsschlüssel](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) auf der AWS-Website.
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

> [!TIP]
> 
> **Tipp:** Um mehrere Benutzer und Arbeitsgruppen zu unterstützen, können Sie im Serverfeld eine Arbeitsgruppe hinzufügen.Beispiel: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Amazon Athena aus.Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen.Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Servers ein.
    2. Geben Sie den Namen des S3-Staging-Verzeichnisses ein.
    3. Geben Sie Ihre AWS-Zugangsschlüssel-ID in das Feld Benutzername ein.
    4. Geben Sie den geheimen AWS-Zugangsschlüssel in das Feld Kennwort ein.
    5. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    6. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie unter **Verbindungen** die standardmäßige Datenquelle aus.
    2. Wählen Sie den Katalog und die Datenbank aus, mit der Sie arbeiten möchten.
    3. Ziehen Sie mindestens eine Tabelle in Ihren Arbeitsbereich.
    4. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

> [!TIP]
> 
> **Tipp**: Wenn Sie im Dropdown-Menü „Catalog“ nur die Standardeinstellung **AWSDataCatalog** sehen, können Sie zu einer athena.properties-Datei die Zeile `MetadataRetrievalMethod=ProxyAPI` hinzufügen, um das Problem zu umgehen.Weitere Informationen finden Sie unter [Anpassen von JDBC-Verbindungen mit einer Eigenschaftsdatei](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Anpassen von JDBC-Verbindungen

Amazon Athena verwendet eine JDBC-Verbindung, die Sie mithilfe einer Eigenschaftsdatei anpassen können.Weitere Informationen finden Sie unter [Anpassen von JDBC-Verbindungen mit einer Eigenschaftsdatei](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) in Tableau Community.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [Herstellen einer Verbindung zu den S3-Daten mit dem Amazon Athena-Connector in Tableau 10.3](https://www.tableau.com/de-de/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) (und höher) – Tableau-Blog-Beitrag mit Links zu Amazon Athena-Ressourcen.
- [Tableau Desktop Fails To Connect to Amazon Athena through Proxy With Error Code 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=de-de) (Tableau Desktop kann keine Verbindung über den Proxy zu Amazon Athena herstellen – Fehlercode 37CE01A3) Tableau Knowledgebase-Artikel mit Schritten zur Lösung des Problems.

## Andere Artikel in diesem Abschnitt