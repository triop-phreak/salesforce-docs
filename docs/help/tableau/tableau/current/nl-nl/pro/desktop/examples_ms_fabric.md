---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8413282013da230b8ac6099ea4226629f981f07c3b598c2b4053f0666e0590a9
title: Microsoft Fabric
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95c65cf6c956d68849fbd67d2f3b26e547ca2a89f1983a99e95904fa0832f817
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Microsoft Fabric

In dit artikel wordt beschreven hoe u Tableau verbindt met Microsoft Fabric.

## Verbinding maken via een MSFT Fabric Warehouse- of Lakehouse SQL-eindpunt (aanbevolen)

Tableau kan een native verbinding maken via een Microsoft Fabric Warehouse- of Lakehouse SQL-eindpunt met de Tableau [Azure SQL-database](https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_database.htm)\-connector. Dit is de aanbevolen configuratie, omdat deze de meest betrouwbare en prestatiegerichte gebruikerservaring biedt.

**Opmerking:** zie [De Power BI-verbinding instellen](#make_cx_powerBI) hieronder voor informatie over het verbinden met semantische Power BI-modellen.

### Voordat u begint

Voordat u verbinding kunt maken met Microsoft Fabric, moet over het volgende beschikken:

- Een geldig Entra ID-account met machtigingen om gebruikersverificatie te configureren. Zie [Azure AD configureren voor OAuth en Modern Authentication](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm) in de Help van Tableau Server voor meer informatie.
    
    - **Opmerking:** SQL-verificatie wordt [niet ondersteund](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/connectivity#considerations-and-limitations) voor Microsoft Fabric SQL-eindpunten.
- Een Microsoft Fabric-mogelijkheid met [vereiste toestemmingen](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) voor toegang tot de Fabric-werkruimte en share met de relevante datasets.
- Een Microsoft Fabric-werkruimte met een Lakehouse- of Warehouse SQL-eindpunt.
- Zorg dat u [toegang hebt verleend](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/share-warehouse-manage-permissions) tot het SQL-eindpunt.
- Het Tableau [Azure SQL Database-stuurprogramma](https://www.tableau.com/nl-nl/support/drivers "link naar de downloadpagina van het stuurprogramma") moet zijn geïnstalleerd en u hebt de [Azure SQL-database](https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_database.htm)\-documentatie doorgelezen.

### De Microsoft Fabric-verbinding instellen

1. Start Tableau op en selecteer onder **Verbinding maken** **Azure SQL Database**.
2. Voer op het tabblad Algemeen van het verbindingsdialoogvenster het volgende in:
    1. Server: Kopieer de [SQL-verbindingsreeks](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) vanaf het Fabric SQL-eindpunt.
    2. **Database (optioneel)**: Naam van uw Fabric-warehouse.
    3. Kies uw verificatiemethode:  
        Zie [Verificatiemethode](https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_database.htm#azure-auth-method) voor meer informatie.
    4. Klik op Aanmelden

Tableau geeft de beschikbare tabellen weer. U kunt uw analyse op dezelfde manier starten als met een SQL-verbinding.

## De Power BI-verbinding instellen

U kunt Tableau ook verbinden met een semantisch Power BI-model via de bestaande Tableau-connector voor [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm). Deze connector wordt echter niet aanbevolen voor productieomgevingen en wordt niet ondersteund door Tableau.

**Opmerking:** Semantische modellen van Power BI, voorheen bekend als Power BI-datasets, zijn gebaseerd op tabelmodellen van SQL Server Analysis Services (SSAS) en maken connectiviteit mogelijk via een XMLA-eindpunt. Vanwege de propriëtaire aard van SSAS Tabular en de incompatibiliteit van het XMLA-protocol met SQL, zijn er beperkingen en raden wij deze aanpak niet aan.

### Voordat u begint

Voordat u verbinding maakt met Fabric Semantic Models, moet u over het volgende beschikken:

- Een geldig Entra ID-account met machtigingen om gebruikersverificatie te configureren. Zie [Azure AD configureren voor OAuth en Modern Authentication](https://help.tableau.com/current/server/nl-nl/config_oauth_azure_ad.htm) in de Help van Tableau Server voor meer informatie.
- Een geldig Entra ID-account met machtigingen om gebruikersverificatie te configureren. Zie [Azure AD for Oauth configureren](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) in de Help bij Tableau Server voor meer informatie.
- Een Microsoft Power BI Pro-licentie met inhoud die is gepubliceerd in een Microsoft Fabric-mogelijkheid.
- Het [XMLA-eindpunt](https://learn.microsoft.com/nl-nl/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) op de Fabric-werkruimte moet zijn geconfigureerd.
- Het vereiste stuurprogramma moet zijn gedownload. Zie [hier](https://learn.microsoft.com/nl-nl/analysis-services/client-libraries?view=asallproducts-allversions) voor de clientbibliotheek van Microsoft en zie [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm) voor details over de connectorconfiguratie.

### Verbinding maken met Power BI:

1. Kopieer de URL uit de verbindingstekenreeks van het XMLA-eindpunt van de Fabric-werkruimte.
2. Open Tableau Desktop.
3. Ga naar het deelvenster Verbinding maken en selecteer de **Microsoft Analyseservices**\-connector.
4. Voer de volgende informatie in:
    
    1. Server: Kopieer de [SQL-verbindingsreeks](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) vanaf het Fabric SQL-eindpunt.
    2. Verificatie: Selecteer uw verificatiemethode.  
        **Opmerking:** Tableau ondersteunt alleen Windows Auth en gebruikersnaam/wachtwoord.
5. Selecteer uw database (dataset) en kubussen.
    
    **Opmerking:** Er kunnen problemen optreden met het oplossen van schema's en er kunnen diverse functionaliteitsbeperkingen zijn. Deze worden veroorzaakt door compatibiliteitsproblemen tussen Tableau en de semantische modelengine van Power BI. Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor meer informatie.

## Gerelateerde informatie

- [Azure SQL-database](https://help.tableau.com/current/pro/desktop/nl-nl/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm)
- [Warehouseconnectiviteit in MSFT Fabric](https://learn.microsoft.com/nl-nl/fabric/data-warehouse/connectivity) (Microsoft)
- [XMLA-eindpunt in Power BI](https://learn.microsoft.com/nl-nl/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Zie ook

- [Databronnen instellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_prepare.htm): voeg meer data toe aan deze databron of bereid uw data voor voordat u deze analyseert.
- [Diagrammen maken en data analyseren](https://help.tableau.com/current/pro/desktop/nl-nl/design_and_analyze.htm): Begin met uw data-analyse.