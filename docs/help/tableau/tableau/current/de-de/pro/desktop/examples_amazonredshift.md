---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffde2c6b1afb37911e7efab8c597eae0a2bdd48c5feb1b566ca612bc878e2071
title: Amazon Redshift
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dd2880eb913969fcd4164a6f06c6ba2c32b167b941a2e59827c5e14f28b6d20
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Amazon Redshift

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Amazon Redshift-Datenbank und das Einrichten der Datenquelle beschrieben. Anweisungen zum Einrichten von OAuth mit Amazon Redshift finden Sie unter "Einrichten von Amazon Redshift IAM OAuth" in der [Tableau Server-Dokumentation](https://help.tableau.com/current/server/de-de/config_oauth_redshift_iam.htm) oder der [Tableau Cloud-Dokumentation](https://help.tableau.com/current/online/de-de/config_oauth_redshift_iam.htm). Weitere Informationen zur Verwendung des Identity Centers zur Autorisierung finden Sie unter [Einrichten von Amazon Redshift IAM Identity Center OAuth](https://help.tableau.com/current/server/de-de/config_oauth_redshift_iam_idc.htm).

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name und Portnummer des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten.
- Datenbankname
- Authentifizierung:
    
    - Benutzername und Kennwort
    - OAuth mit Föderationstyp [IAM](https://help.tableau.com/current/server/de-de/config_oauth_redshift_iam.htm)
        - Der OAuth-Anbieter muss zuerst installiert werden
        - IAM-Rolle
    
    - OAuth mit Föderationstyp [IAM IDC](https://help.tableau.com/current/server/de-de/config_oauth_redshift_iam_idc.htm)
        - Der OAuth-Anbieter muss zuerst installiert werden
        - IDC Namespace (optional)
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung zu Redshift

1. Wählen Sie auf der Seite Verbinden unter Mit einem Server die Option Amazon Redshift.
2. Geben Sie den Namen des Servers, der die Datenbank hostet, die Portnummer und den Namen der Datenbank ein, mit der Sie sich verbinden möchten.
3. Wählen Sie für Authentifizierung entweder Benutzername und Kennwort oder OAuth als Authentifizierungstyp und füllen Sie dann die für Ihre Auswahl erforderlichen Authentifizierungsfelder aus.
    - Benutzername und Kennwort: Geben Sie den Benutzernamen und das optionale Kennwort ein.
    - OAuth:
        - Wählen Sie im Feld Föderationstyp entweder IAM-Rolle oder Identity Center.
            - Geben Sie für IAM-Rolle den optionalen AWS-Rollen-ARN ein und wählen Sie ggf. Gruppenföderation aus.
            
            **Hinweis:** Der AWS-Rollen-ARN ist erforderlich, wenn Sie die standardmäßigen Authentifizierungs-Plug-ins verwenden.
            
            - Geben Sie für Identity Center den Identity Center-Namespace ein.
        - Wählen Sie den vorkonfigurierten OAuth-Anbieter aus, den Sie verwenden möchten.
4. (Optional) Aktivieren Sie das Kontrollkästchen Andere Datenbanken anzeigen, um die Möglichkeit zu aktivieren, andere Datenbanken zu durchsuchen, während Sie mit Ihrer Ausgangsdatenbank verbunden bleiben. Dies kann zum Verbindungsaufbau zu externen Datenbanken, einschließlich Datenfreigaben, verwendet werden.
    
    **Hinweis:** Diese Funktion ist ab Version 2025.2 verfügbar und erfordert den Redshift ODBC 2.x-Treiber. Wenn Sie Content in Tableau Cloud veröffentlichen, müssen Sie aufgrund eines Problems mit diesem Treiber Bridge verwenden.
5. Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL erfordern.
6. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
7. (Optional) Wählen Sie bei Bedarf Erweitert, um die Verbindung zu ändern, indem Sie benutzerdefinierte Treiberparameter eingeben.
8. Klicken Sie auf Anmelden um mit der Verbindung zu beginnen.

Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.

## Einrichten der Datenquelle

Gehen Sie auf der Datenquellenseite wie folgt vor:

1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
2. Wählen Sie in der Dropdown-Liste Schema ein Schema aus oder suchen Sie über das Textfeld ein Schema nach Namen.
3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
    
    Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

### Anpassen der Verbindung mithilfe von Treiberparametern

Es kann vorkommen, dass Sie die Verbindung mit dem Amazon Redshift Connector ändern möchten. Ab Tableau 2019.2.1 können Sie dies vornehmen, indem Sie Treiberparameter an die Verbindungszeichenfolge im Textfeld Benutzerdefinierte Treiberparameter anfügen:

**Hinweis:** Sie können die von Tableau generierten Treiberparameter nicht ändern; Sie können lediglich die Parameter anhängen.

In diesem Beispiel gibt agarcia Parameter ein, die die Verbundauthentifizierung mithilfe von IDP aktivieren:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

In diesem Beispiel begrenzen Sie die Anzahl der abgerufenen Zeilen auf 1000:

Fetch=1000;

Einzelheiten zu Treiberparametern finden Sie unter [Optionen der ODBC-Treiberkonfiguration](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) auf der Amazon AWS-Website.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [Optimieren der Amazon Redshift- und Tableau-Softwarebereitstellung für bessere Leistung](https://www.tableau.com/de-de/asset/optimize-tableau-amazon-redshift-deployment-whitepaper) – Tableau-Whitepaper (Registrierung oder Anmeldung erforderlich)
- [Untersuchen von Big Data-Analysen mit Amazon Redshift](https://www.tableau.com/de-de/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift) – Tableau-On-Demand-Webinar (Registrierung oder Anmeldung erforderlich)