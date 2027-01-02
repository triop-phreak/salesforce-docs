---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bb7e14cab3ee4bc4aad3250cc59e87e70f0e75e0f29c8230cd98627c5a839bc
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f60a5bc1cbf344908f839fce5458161615f8a891ec537142012627a0a5e90e9
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Azure SQL Synapse Analytics

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Azure Synapse Analytics (ehemals Azure SQL Data Warehouse) und das Einrichten der Datenquelle beschrieben.

**Hinweis:** Stellen Sie sicher, dass Sie den Server bereits eingerichtet haben, bevor Sie fortfahren.Weitere Informationen zur Serverkonfiguration finden Sie unter [Konfigurieren von Azure AD für OAuth und Modern Authentication](https://help.tableau.com/current/server/de-de/config_oauth_azure_ad.htm).

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Vollständig qualifizierter Name des Servers, auf dem die Datenbank, zu der Sie eine Verbindung herstellen möchten, bereitgestellt wird. Beispiel: myserver-20171113.database.windows.net
- (Optional) Name der Datenbank
- Authentifizierungsmethode:
    
    - Benutzername und Kennwort
    - Active Directory-Kennwort
    - Azure Active Directory über OAuth (integriert)
        
        **Hinweis:** Um diese Option zu verwenden, muss Ihr Systemadministrator die "Benutzerzustimmung" im Azure Active Directory-Tenant Ihrer Organisation aktivieren.Weitere Informationen finden Sie in der Microsoft-Dokumentation zum [Konfigurieren der Benutzerzustimmung](https://docs.microsoft.com/de-de/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Active Directory-Dienstprinzipal.Weitere Informationen zu dieser Authentifizierungsmethode finden Sie unter [Azure-Dienstprinzipale](#Azure).
- Die Anmeldedaten sind abhängig von der ausgewählten Authentifizierungsmethode und können Folgendes umfassen:
    
    - Benutzername und Kennwort
    - Active Directory-Benutzername und -Kennwort
    - Azure Active Directory-Instanz-URL
    - Dienstprinzipal-ClientID und -Client-Geheimnis
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- Soll das Isolationsniveau der Datenbank in Bezug auf "Daten, für die kein Commit ausgeführt wurde, lesen" festgelegt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter **Verbinden** die Option **Azure Synapse Analytics** aus.Eine vollständige Liste der Datenverbindungen wird angezeigt, wenn Sie unter **Mit einem Server** die Option **Mehr** auswählen.Gehen Sie dann wie folgt vor:
    1. Geben Sie die URL des Servers ein, zu dem Sie eine Verbindung herstellen möchten.
    2. (Optional) Geben Sie den Namen einer Datenbank ein, wenn eine Verbindung zu einer enthaltenen Datenbank erstellt werden soll.
    3. Geben Sie an, wie Sie sich beim Server anmelden möchten – mit einem Benutzernamen und Kennwort, mit einem Active Directory-Benutzernamen und -Kennwort, mit einem Active Directory-Prinzipal oder mit einer integrierten Azure Active Directory-Anmeldung über OAuth.
    4. Geben Sie Ihren Benutzernamen und das Kennwort ein.Bei Verwendung eines Dienstprinzipals verwenden Sie die ClientID als Benutzernamen und das Client-Geheimnis als Kennwort.  
        Wenn Sie Azure Active Directory über OAuth verwenden, geben Sie eine Azure Active Directory-Instanz-URL ein.Weitere Informationen finden Sie in der Dokumentation von Microsoft zu [Endpunkten](https://docs.microsoft.com/de-de/azure/active-directory/develop/active-directory-v2-protocols#endpoints).
        
        **Hinweis:** Wenn Ihre Organisation mehr als einen Azure Active Directory-Tenant verwendet, muss die Azure Active Directory-Instanz-URL mit dem Tenant übereinstimmen, in dem die Datenbank konfiguriert ist.Sie können die Tenant-ID in Ihrem Azure-Portal oder bei Ihrem Azure-Administrator erhalten.
    5. Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL erfordern.
    6. Geben Sie an, ob Folgendes durchgeführt werden soll: Daten, für die kein Commit ausgeführt wurde, lesen.Mit dieser Option kann Tableau auf der Isolationsebene ohne Lesezugriff ausgeführt werden.Lange Abfragen von Tableau – einschließlich Extraktaktualisierungen – können die Datenbank blockieren und Transaktionen verzögern.Wählen Sie diese Option, damit Abfragen Zeilen lesen dürfen, die von anderen Transaktionen verändert wurden, selbst wenn dafür noch kein Commit ausgeführt wurde. Wird diese Option gelöscht, dann verwendet Tableau das Standard-Isolationsniveau, das von der Datenbank vorgegeben wird.
    7. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    8. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder geben Sie im Suchfeld einen Teil des Namens ein, um nach der Tabelle zu suchen.
        
        Sie können auch eine gespeicherte Prozedur in der Datenbank angeben.Weiteren Informationen zu gespeicherten Prozeduren und einer Liste mit spezifischen Beschränkungen für SQL-Server-Datenbanken finden Sie unter [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_stored_procedures.htm).
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

**Hinweis:** Tableau Desktop unterstützt den TIME-Datentyp von Microsoft SQL Server nicht.Felder dieses Datentyps werden nicht importiert und in Tableau Desktop nicht angezeigt.Felder des TIME-Datentyps werden in Tableau Desktop nicht angezeigt, wenn sie in gespeicherten Prozeduren enthalten sind.Weitere Informationen finden Sie unter [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_stored_procedures.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

> [!WARNING]
> 
> **Hinweis:** Auch wenn die Option **Azure Active Directory über OAuth** im Fenster "Connector" von Azure SQL Synapse Analytics angezeigt wird, wird sie auf einem Mac nicht unterstützt.

## Azure-Dienstprinzipale

Tableau unterstützt die Verwendung eines Dienstprinzipals mit Azure Synapse- und Azure SQL-Datenbank-Connectoren.Ein Azure-Dienstprinzipal ist eine Sicherheitsidentität, die den Benutzerzugriff auf Azure-Ressourcen über gehostete Dienste, Anwendungen wie Tableau und automatisierte Tools ermöglicht.Der Zugriff auf Ressourcen wird über rollenbasierte Einschränkungen verwaltet, wodurch Benutzer steuern können, was für eine Ebene von Zugriff möglich sein soll und welche Ressourcen erreichbar sein sollen.Die aus Azure Active Directory stammenden Dienstprinzipale nutzen rollenbasierte Zugriffskontrollen.Sie können verwendet werden, um Tableau-Anwendungen zu authentifizieren, wenn diese eine Verbindung mit Azure Synapse- oder Azure SQL-Datenbanken herstellen.

Zum Erstellen eines Dienstprinzipals für die Authentifizierung in Microsoft Entra (ehemals Azure Active Directory) [folgen Sie diesen Anweisungen](https://learn.microsoft.com/de-de/entra/identity-platform/howto-create-service-principal-portal) von Microsoft.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.