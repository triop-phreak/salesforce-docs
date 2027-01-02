---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abd8165d880e0f6dab78a9cbd1e51a48e3a27e7d7fa854638c38ddfb75bc9dfa
title: Microsoft Fabric
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d96b3d98bd3ad362a4557f6ca003ff4809f972d94158bda16d07b00f31ef43e
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Microsoft Fabric

In diesem Artikel wird beschrieben, wie eine Verbindung zwischen Tableau und Microsoft Fabric hergestellt wird.

## Herstellen einer Verbindung mithilfe eines MSFT Fabric Warehouse- oder Lakehouse SQL-Endpunkts (empfohlen)

Tableau kann von Hause aus mithilfe des Tableau [Azure SQL-Datenbank](https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_database.htm) eine Verbindung zu einem Microsoft Fabric Warehouse- oder Lakehouse SQL-Endpunkt herstellen. Dies ist die empfohlene Konfiguration, da sie die zuverlässigste und leistungsfähigste Benutzererfahrung bietet.

**Hinweis:** Informationen über das Herstellen einer Verbindung zu Power BI-Semantikmodellen finden Sie unter [Herstellen der Power BI-Verbindung](#make_cx_powerBI) weiter unten.

### Voraussetzungen

Bevor Sie eine Verbindung zu Microsoft Fabric herstellen, müssen Sie sicherstellen, dass Sie die folgenden Voraussetzungen erfüllt haben:

- Ein gültiges Entra ID-Konto mit Berechtigungen zum Konfigurieren der Benutzerauthentifizierung. Weitere Informationen dazu finden Sie unter [Konfigurieren von Azure AD für OAuth und Modern Authentication](https://help.tableau.com/current/server/de-de/config_oauth_azure_ad.htm) in der Tableau Server-Hilfe.
    
    - **Hinweis:** SQL-Authentifizierung wird für Microsoft Fabric-SQL-Endpunkte [nicht unterstützt](https://learn.microsoft.com/de-de/fabric/data-warehouse/connectivity#considerations-and-limitations).
- Eine Microsoft Fabric-Kapazität mit [erforderlichen Berechtigungen](https://learn.microsoft.com/de-de/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) für den Zugriff auf den Fabric-Arbeitsbereich und die Freigabe der relevanten Datensätze.
- Ein Microsoft Fabric-Arbeitsbereich mit einem Lakehouse- oder Warehouse-SQL-Endpunkt.
- Stellen Sie sicher, dass Sie [Zugriff auf den](https://learn.microsoft.com/de-de/fabric/data-warehouse/share-warehouse-manage-permissions) SQL-Endpunkt gewährt haben.
- Sie haben den Tableau [Azure SQL-Datenbanktreiber](https://www.tableau.com/de-de/support/drivers "Link zur Seite „Treiber-Download“") installiert und die Dokumentation für die [Azure SQL-Datenbank](https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_database.htm) gelesen.

### Herstellen der Microsoft Fabric-Verbindung

1. Starten Sie Tableau und wählen Sie unter **Verbinden** die Option **Azure SQL Datenbank** aus.
2. Geben Sie auf der Registerkarte „Allgemein“ des Verbindungsdialogs Folgendes ein:
    1. Server: Kopieren Sie die [SQL-Verbindungszeichenfolge](https://learn.microsoft.com/de-de/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) aus dem Fabric-SQL-Endpunkt.
    2. **Datenbank (optional):** Der Name Ihres Fabric-Warehouses.
    3. Wählen Sie Ihre Authentifizierungsmethode aus:  
        Weitere Informationen dazu finden Sie unter [Authentifizierungsmethode](https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_database.htm#azure-auth-method).
    4. Klicken Sie auf Anmelden.

Tableau zeigt die verfügbaren Tabellen an. Sie können wie bei jeder anderen SQL-basierten Verbindung mit dem Analysieren beginnen.

## Herstellen der Power BI-Verbindung

Sie können Tableau auch mit einem Power BI-Semantikmodell verbinden, indem Sie den vorhandenen [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/de-de/examples_msas.htm) von Tableau verwenden. Dieser Connector wird jedoch nicht für den Produktionseinsatz empfohlen und von Tableau nicht unterstützt.

**Hinweis:** Power BI-Semantikmodelle (früher als Power BI-Datasets bezeichnet), bauen auf SSAS Tabular-Modellen (SQL Server Analysis Services) auf und stellen Konnektivität über einen XMLA-Endpunkt zur Verfügung. Aufgrund der proprietären Natur von SSAS Tabular und der Inkompatibilität des XMLA-Protokolls mit SQL gibt es Einschränkungen, und wir empfehlen diesen Ansatz nicht.

### Voraussetzungen

Stellen Sie vor dem Herstellen einer Verbindung zu Fabric-Semantikmodellen sicher, dass Sie über Folgendes verfügen:

- Ein gültiges Entra ID-Konto mit Berechtigungen zum Konfigurieren der Benutzerauthentifizierung. Weitere Informationen dazu finden Sie unter [Konfigurieren von Azure AD für OAuth und Modern Authentication](https://help.tableau.com/current/server/de-de/config_oauth_azure_ad.htm) in der Tableau Server-Hilfe.
- Ein gültiges Entra ID-Konto mit Berechtigungen zum Konfigurieren der Benutzerauthentifizierung. Weitere Informationen dazu finden Sie unter [Konfigurieren von Azure AD für OAuth](https://learn.microsoft.com/de-de/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) in der Tableau Server-Hilfe.
- Eine Microsoft Power BI Pro-Lizenz mit Inhalten, die in einer Microsoft Fabric-Kapazität veröffentlicht wurden.
- Konfigurierter [XMLA-Endpunkt](https://learn.microsoft.com/de-de/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) im Fabric-Arbeitsbereich.
- Sie haben den erforderlichen Treiber heruntergeladen. Informationen zur Clientbibliothek von Microsoft finden Sie [hier](https://learn.microsoft.com/de-de/analysis-services/client-libraries?view=asallproducts-allversions) und Details über die Connector-Konfiguration finden Sie unter [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/de-de/examples_msas.htm).

### So stellen Sie eine Verbindung mit Power BI her:

1. Kopieren Sie die URL aus der Verbindungszeichenfolge für den XMLA-Endpunkt des Fabric-Arbeitsbereichs.
2. Öffnen Sie Tableau Desktop.
3. Wählen Sie im Bereich Verbinden den **Microsoft Analysis Services**\-Connector aus.
4. Geben Sie Folgendes ein:
    
    1. Server: Kopieren Sie die [SQL-Verbindungszeichenfolge](https://learn.microsoft.com/de-de/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) aus dem Fabric-SQL-Endpunkt.
    2. Authentifizierung: Wählen Sie Ihre Authentifizierungsmethode aus.  
        **Hinweis:** Tableau unterstützt nur Windows-Authentifizierung und Benutzername/Kennwort.
5. Wählen Sie Ihre Datenbank (Datensatz) und Cubes aus.
    
    **HiInweis:** Möglicherweise gibt es Probleme mit der Schemaauflösung und verschiedene Einschränkungen bei der Funktionalität. Diese resultieren aus Kompatibilitätslücken zwischen Tableau und der Power BI-Semantikmodell-Engine. Weitere Informationen finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm).

## Verwandte Informationen

- [Azure SQL-Datenbank](https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/de-de/examples_msas.htm)
- [Warehouse-Konnektivität in MSFT Fabric](https://learn.microsoft.com/de-de/fabric/data-warehouse/connectivity) (Microsoft)
- [XMLA-Endpunkt in Power BI](https://learn.microsoft.com/de-de/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.