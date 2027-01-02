---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e143ee6abcca5c88b2709a0a9423274a0966b9d68b7640682d43d386db58def2
title: Apache Hive
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ddb5866737af12676e82ddb4ed238eeed7a2cdb07ea7deb0fcb14f924c136b9
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Apache Hive

In diesem Artikel wird beschrieben, wie Sie Tableau mit der Open-Source-Software Apache Hive verbinden und die Datenquelle einrichten.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Den Namen des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten, und die Portnummer
- Authentifizierungsmethode:
    
    - Keine
    - Anonym
    - Einfach
    - LDAP
    - Integriert (Kerberos)
- Benutzername und Passwort hängen von der gewählten Authentifizierungsmethode ab
- Transportmodus
- Datenbank
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Apache Hive aus. Um eine vollständige Liste der Datenverbindungen anzuzeigen, wählen Sie unter Mit einem Server die Option Mehr aus. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des **Servers** und den **Port** ein.
    2. Wählen Sie eine **Authentifizierungsmethode** aus und geben Sie einen Benutzernamen und ein Kennwort ein, wenn Sie dazu aufgefordert werden.
    3. Wählen Sie einen **Transportmodus**.
    4. (Optional) Geben Sie eine **Datenbank** ein, zu der eine Verbindung hergestellt werden soll.
    5. Legen Sie SSL verwenden auf „True“ fest, wenn SSL erforderlich ist.
    6. (Optional) Geben Sie das SSL-Serverzertifikat im vollständigen PEM-Format an oder geben Sie einen lokalen Dateipfad zum Zertifikat an. Wenn keine Angabe erfolgt, werden alle Zertifikate akzeptiert, denen das Gerät vertraut.
    7. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.