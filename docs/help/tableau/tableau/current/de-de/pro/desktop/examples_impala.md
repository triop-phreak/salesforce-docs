---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6accff218454cc5289443a3169a201dbe0ae98018d6f917814c3a027832909e9
title: Impala
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c780755550fc2072860f773fa63bca985bc3c03bf6e2fa564a7209a21bdb44d9
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Impala

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Impala-Datenbank und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name und Port des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten
- Authentifizierungsmethode:
    
    - Keine Authentifizierung
    - Kerberos
    - Benutzername
    - Benutzername und Kennwort
    - OAuth 2.0/OIDC
- Transporttyp (nur Benutzername und Kennwortauthentifizierung): 
    
    - Binär
    - SASL
- Die Anmeldedaten sind abhängig von der ausgewählten Authentifizierungsmethode und können Folgendes umfassen:
    
    - Benutzername
    - Kennwort
    - Bereich
    - Host-FQDN
    - Dienstname
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

Hinweis: Stellen Sie sicher, dass Sie die neuesten verfügbaren Treiber verwenden. Informationen zum Abrufen der neuesten Treiber finden Sie unter [Impala](http://www.tableau.com/de-de/support/drivers) auf der Seite "Tableau-Treiber herunterladen".

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau und wählen Sie unter Verbinden die Option Impala aus. Für eine vollständige Liste der Datenverbindungen wählen Sie Mehr unter Mit einem Server. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers der Datenbank und die zu verwendende Portnummer ein. Port 21050 ist die Standardeinstellung.
    2. Wählen Sie in der Dropdown-Liste **Authentifizierung** die gewünschte Authentifizierungsmethode aus:
        
        - Wählen Sie **Keine Authentifizierung** aus, wenn der Server keine Anmeldeinformationen für den Zugriff benötigt
        - Wählen Sie **Kerberos** aus, wenn Ihre Umgebung Kerberos erfordert
        - Wählen Sie **Benutzername** aus, wenn der Server nur einen Benutzernamen benötigt
        - Wählen Sie **Benutzername und Kennwort** aus, wenn der Server kennwortgeschützt ist
        - Wählen Sie **Mit OAuth anmelden** aus, um mithilfe von OAuth 2.0/OIDC die Identität von einem externen IdP für Impala zu verbinden, und wählen Sie den von Ihnen konfigurierten **OAuth-Anbieter** aus. Weitere Informationen zur Konfiguration finden Sie unter [Konfigurieren von externem OAuth für Impala](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_impala.htm).
    3. Geben Sie die angeforderten Informationen ein. Nach welchen Informationen Sie gefragt werden, ist abhängig von der gewählten Authentifizierungsmethode.
    4. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    5. Wählen Sie Anmelden aus.
        
        Wählen Sie beim Herstellen einer Verbindung zu einem SSL-Server die Option SSL anfordern aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor: 
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie das Symbol für die Suche aus der Dropdown-Liste Schema aus, oder geben Sie den Namen des Schemas in das Textfeld ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann das Schema aus.
    3. Wählen Sie das Symbol für die Suche aus dem Textfeld Tabelle aus, oder geben Sie den Tabellennamen ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann die Tabelle aus.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).
        
        **Hinweis:** Dieser Datenbanktyp unterstützt nur Gleichheitszeichen-Verknüpfungsoperatoren (=).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

## Andere Artikel in diesem Abschnitt