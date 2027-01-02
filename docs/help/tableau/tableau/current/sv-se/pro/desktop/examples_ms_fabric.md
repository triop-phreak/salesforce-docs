---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82956b6fc4c8131483dc9872748db7910c685da32dba0bd9228a0949e47488c2
title: Microsoft Fabric
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bcc68f823a62555b9c59de6bc25941fef692e39d168031ea7aeb92b09055bf6
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Microsoft Fabric

I den här artikeln beskrivs hur du ansluter Tableau till Microsoft Fabric.

## Ansluta med en SQL-slutpunkt för MSFT Fabric Warehouse eller Lakehouse (rekommenderas)

Tableau kan ansluta till en SQL-slutpunkt för Microsoft Fabric Warehouse eller Lakehouse med Tableau-kopplingen för [Azure SQL-databas](https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_database.htm). Detta är den rekommenderade konfigurationen, eftersom användarupplevelsen då fungerar bäst och är mest tillförlitlig.

**Obs!** Information om hur du ansluter till Power BI:s semantiska modeller finns i [Upprätta Power BI-anslutningen](#make_cx_powerBI) nedan.

### Innan du börjar

Innan du ansluter till Microsoft Fabric ser du till att du har:

- Ett giltigt Entra ID-konto med behörighet att konfigurera användarautentisering. Mer information finns i [Konfigurera Azure AD för OAuth och modern autentisering](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm) i Tableau Server-hjälpen.
    
    - **Obs!** SQL-autentisering [stöds inte](https://learn.microsoft.com/sv-se/fabric/data-warehouse/connectivity#considerations-and-limitations) för SQL-slutpunkter i Microsoft Fabric.
- En Microsoft Fabric-kapacitet med [nödvändiga behörigheter](https://learn.microsoft.com/sv-se/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) för att komma åt arbetsytan i Fabric och dela relevanta datauppsättningar.
- En Microsoft Fabric-arbetsyta med en SQL-slutpunkt för Lakehouse eller Warehouse.
- [Beviljat åtkomst](https://learn.microsoft.com/sv-se/fabric/data-warehouse/share-warehouse-manage-permissions) till SQL-slutpunkten.
- Installerat Tableaus [drivrutin för Azure SQL-databasen](https://www.tableau.com/sv-se/support/drivers "länk till sidan Nedladdning av drivrutiner") och läst igenom dokumentationen för [Azure SQL-databas](https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_database.htm).

### Upprätta Microsoft Fabric-anslutningen

1. Starta Tableau och välj **Azure SQL-databas** under **Anslut**.
2. På fliken Allmänt i dialogrutan för anslutning anger du följande:
    1. Server:Kopiera [SQL-anslutningssträngen](https://learn.microsoft.com/sv-se/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) från Fabrics SQL-slutpunkt.
    2. **Databas (valfritt)**: Namn på datalagret i Fabric.
    3. Välj autentiseringsmetod:  
        Mer information finns i [Autentiseringsmetod](https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_database.htm#azure-auth-method).
    4. Klicka på Logga in

Tableau visar de tillgängliga tabellerna. Du kan påbörja analysen på samma sätt som med vilken SQL-baserad anslutning som helst.

## Upprätta Power BI-anslutningen

Du kan också ansluta Tableau till en semantisk modell i Power BI med den befintliga Tableau-kopplingen [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/sv-se/examples_msas.htm). Den här kopplingen rekommenderas dock inte för produktionssituationer och stöds inte av Tableau.

**Obs!** Power BI:s semantiska modeller, som tidigare kallades Power BI-datauppsättningar, bygger på tabellmodellerna i SQL Server Analysis Services (SSAS) och exponerar anslutningar via en XMLA-slutpunkt. På grund av de äganderättsliga förhållandena för SSAS-tabellmodellerna och XMLA-protokollets inkompatibilitet med SQL finns det vissa begränsningar och vi rekommenderar inte detta tillvägagångssätt.

### Innan du börjar

Innan du ansluter till Fabrics semantiska modeller kontrollerar du att du har:

- Ett giltigt Entra ID-konto med behörighet att konfigurera användarautentisering. Mer information finns i [Konfigurera Azure AD för OAuth och modern autentisering](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm) i Tableau Server-hjälpen.
- Ett giltigt Entra ID-konto med behörighet att konfigurera användarautentisering. Mer information finns i [Konfigurera Azure AD för OAuth](https://learn.microsoft.com/sv-se/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) i Tableau Server-hjälpen.
- En Microsoft Power BI Pro-licens med innehåll som publiceras till en Microsoft Fabric-kapacitet.
- Konfigurerat [XMLA-slutpunkten](https://learn.microsoft.com/sv-se/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) på arbetsytan i Fabric.
- Laddat ner den drivrutin som behövs. [Här](https://learn.microsoft.com/sv-se/analysis-services/client-libraries?view=asallproducts-allversions) hittar du Microsofts klientbibliotek och du kan läsa mer om anslutningskonfiguration i [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/sv-se/examples_msas.htm).

### Så här ansluter du till Power BI:

1. Kopiera URL:en från anslutningssträngen för XMLA-slutpunkten på arbetsytan i Fabric.
2. Öppna Tableau Desktop.
3. I rutan Anslut väljer du kopplingen **Microsoft Analysis Services**.
4. Ange följande:
    
    1. Server:Kopiera [SQL-anslutningssträngen](https://learn.microsoft.com/sv-se/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) från Fabrics SQL-slutpunkt.
    2. Autentisering: Välj autentiseringsmetod.  
        **Obs!** Tableau har bara stöd för Windows-autentisering och användarnamn/lösenord.
5. Välj databas (datauppsättning) och kuber.
    
    **Obs!** Du kan råka ut för problem med schemamatchning och olika funktionsbegränsningar. Detta beror på att Tableau och Power BI-motorn för semantikmodeller inte är helt kompatibla med varandra. Du hittar mer information i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).

## Relaterad information

- [Azure SQL-databas](https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/sv-se/examples_msas.htm)
- [Datalageranslutning i MSFT Fabric](https://learn.microsoft.com/sv-se/fabric/data-warehouse/connectivity) (Microsoft)
- [XMLA-slutpunkt i Power BI](https://learn.microsoft.com/sv-se/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.