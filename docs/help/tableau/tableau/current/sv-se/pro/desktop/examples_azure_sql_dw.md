---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edf9d88de3ba57d6db26a290a476f444af8332890a241f329cfcb9be4f9e63eb
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f2440103aa285dfe2a33dd272402a016ee699b77b04193fd169a058c835bb32
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Azure SQL Synapse Analytics

I den här artikeln beskrivs hur du ansluter Tableau till Azure Synapse Analytics (kallades tidigare Azure SQL Data Warehouse) och konfigurerar datakällan.

**Obs!** Kontrollera att du har konfigurerat servern innan du fortsätter.Mer information om serverkonfiguration finns i [Konfigurera Azure AD för OAuth och modern autentisering](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm).

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Fullständigt servernamn som fungerar som värd för den databas som du vill ansluta till, till exempel myserver-20171113.database.windows.net
- (Valfritt) Namn på databasen
- Autentiseringsmetod:
    
    - Användarnamn och lösenord
    - Active Directory-lösenord
    - Azure Active Directory via OAuth (integrerat)
        
        **Obs!** För att kunna använda det här alternativet måste systemadministratören aktivera ”användarmedgivande” i organisationens Azure Active Directory-klient.Mer information finns i Microsofts dokumentation om [konfiguration av användarmedgivande](https://docs.microsoft.com/en-us/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Huvudnamn för Active Directory-tjänsten.Mer information om den här autentiseringsmetoden finns i [Huvudnamn för Azure-tjänster](#Azure).
- Inloggningsuppgifterna beror på vilken autentiseringsmetod du väljer och kan inkludera följande:
    
    - Användarnamn och lösenord
    - Användarnamn och lösenord för Active Directory
    - URL för Azure Active Directory-instansen
    - Klient-ID och klienthemlighet för tjänstens huvudnamn
- Ansluter du till en SSL-server?
- Vill du ställa in databasens isoleringsnivå på Läs ogenomförda data?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj **Azure Synapse Analytics** under **Anslut**.För en fullständig lista över dataanslutningar väljer du **Mer** under **Till en server**.Gör sedan följande:
    1. Ange URL för den server som du vill ansluta till.
    2. (Valfritt) Ange ett databasnamn om du vill ansluta till en inkluderad databas.
    3. Ange hur du vill logga in på servern, med ett användarnamn och lösenord, med ett användarnamn och lösenord för Active Directory, ett huvudnamn för Active Directory-tjänsten eller genom integrerad Azure Active Directory-inloggnings via OAuth.
    4. Ange användarnamn och lösenord.Om du använder ett huvudnamn för tjänsten ska du använda klient-ID:t som användarnamn och klienthemligheten som lösenord.  
        Om du i stället vill använda Azure Active Directory via OAuth anger du en URL för Azure Active Directory-instansen.Mer information finns i Microsofts dokumentation om [slutpunkter](https://docs.microsoft.com/en-us/azure/active-directory/develop/active-directory-v2-protocols#endpoints).
        
        **Obs!** Om din organisation använder fler än en Azure Active Directory-klient, måste URL:en för Azure Active Directory-instansen stämma överens med klienten där databasen har konfigurerats.Du hittar klient-ID i Azure-portalen, eller hos Azure-administratören.
    5. Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
    6. Ange om Läs ogenomförda data ska aktiveras eller inte.Med detta alternativ kan Tableau köras på isoleringsnivån Läs ogenomförda data.Långa frågor från Tableau, inklusive extraktuppdateringar, kan låsa databasen och fördröja transaktioner.Välj det här alternativet för att låta rader som har ändrats av andra transaktioner läsas av frågor, även om raderna inte har bekräftats än. När det här alternativet har rensats använder Tableau standardnivån för isolering som har angetts av databasen.
    7. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    8. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
        
        Du kan även specificera en lagrad procedur i databasen.Mer information om lagrade procedurer, inklusive en lista över begränsningar som är specifika för SQL Server-databaser, finns i [Använda en lagrad procedur](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_stored_procedures.htm).
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

**Obs!** Tableau Desktop har inte stöd för datatypen TIME i Microsoft SQL Server.Fält av den här datatypen importeras inte och visas inte i Tableau Desktop.Fält av datatypen TIME visas inte i Tableau Desktop, om de inkluderas i de lagrade procedurerna.Mer information finns i [Använda en lagrad procedur](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_stored_procedures.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

> [!WARNING]
> 
> **Obs!** Även om alternativet **Azure Active Directory via OAuth** visas i Azure SQL Synapse Analytics-anslutningsfönstret, stöds det inte för MAC.

## Huvudnamn för Azure-tjänster

Tableau har stöd för användning av ett huvudnamn för tjänsten med kopplingar till Azure Synapse och Azure SQL-databaser.Ett huvudnamn för en Azure-tjänst är en säkerhetsidentitet som underlättar användaråtkomst till Azure-resurser via värdtjänster, program som Tableau och automatiserade verktyg.Det tillämpar rollbaserade begränsningar för att hantera åtkomst till resurser, vilket tillåter att användarna reglerar åtkomstnivån och vilka resurser som kan nås.Huvudnamn för tjänster har sitt ursprung i Azure Active Directory och använder rollbaserade åtkomstkontroller.De kan användas för att autentisera Tableau-program vid anslutning till Azure Synapse eller Azure SQL-databaser.

[Följ de här instruktionerna](https://learn.microsoft.com/sv-se/entra/identity-platform/howto-create-service-principal-portal) från Microsoft för att skapa ett huvudnamn för en tjänst för användning med autentisering i Microsoft Entra (tidigare känd som Azure Active Directory).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.