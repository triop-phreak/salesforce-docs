---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f66de3bdd52d7d330c460ca31eb3e7d5f565a4aecfa579edd4b95f6888bab965
title: SAP Sybase ASE
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00a1790d015887fb2fccdab6668b46098496e9ea7c0a763182f4e5691b8df063
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# SAP Sybase ASE

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer SAP Sybase ASE-Datenbank und das Einrichten der Datenquelle beschrieben.

Tableau stellt eine Verbindung zu Sybase ASE-Version 15.2 und höher her.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Den Namen des Servers, mit dem Sie sich verbinden möchten, die Portnummer und, wenn Sie Single Sign-on verwenden, den Dienstnamen
- Authentifizierungsmethode: Integrierte Authentifizierung (Single Sign-on) oder Benutzername und Kennwort
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option SAP Sybase ASE aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Servers ein, zu dem Sie eine Verbindung herstellen möchten, und geben Sie den gewünschten Port an. Geben Sie optional den Dienstnamen ein. Wenn Sie Single Sign-on verwenden, müssen Sie den Dienstnamen eingeben.
    2. Wählen Sie die Methode zur Authentifizierung aus:
        
        Integrierte Authentifizierung – Wählen Sie diese Option aus, wenn Ihre Umgebung für Single Sign-on (SSO) konfiguriert ist.
        
        Benutzername und Kennwort – Geben Sie den Benutzernamen und das Kennwort für die Anmeldung beim Server ein.
    3. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    4. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus, oder suchen Sie über das Textfeld anhand des Namens nach einer Datenbank.
    3. Wählen Sie in der Dropdown-Liste Schema ein Schema aus, oder suchen Sie über das Textfeld ein Schema nach Namen.
    4. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
        
        Sie können auch eine gespeicherte Prozedur in der Datenbank angeben. Um auf gespeicherte Prozeduren zuzugreifen, muss die Datenbank mit einem verknüpften Server konfiguriert werden. Dabei kann es sich um einen Remote-Server oder einen Verweis auf die Datenbank selbst handeln (bekannt als _Loopback_). Weitere Informationen finden Sie unter [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_stored_procedures.htm).
    5. Ziehen Sie die Tabelle oder die gespeicherte Prozedur in den Arbeitsbereich, und wählen Sie dann die Blattregisterkarte aus, um mit der Analyse zu beginnen.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

Hinweis: Kerberos-Authentifizierung für SAP Sybase ASE unterstützt keine Delegierung. Das bedeutet, dass Sie, wenn Sie Integrierte Authentifizierung ausgewählt haben, die Anmeldedaten des Viewers (der anzeigenden Person) nicht als Authentifizierungsmethode verwenden können, wenn Sie eine Arbeitsmappe oder Datenquelle in Tableau Server veröffentlichen; Sie können nur Serverkonto „Als Benutzer ausführen“ verwenden. Dabei muss das Serverkonto „Als Benutzer ausführen“ über ein Konto in der SAP Sybase ASE-Datenbank verfügen.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.