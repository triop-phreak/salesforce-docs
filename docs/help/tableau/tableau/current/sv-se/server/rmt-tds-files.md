---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46090c20b115f01e2a7c0fc51a08da3e56f40f30c8330ee57451f64fddc6ac30
title: Utforska övervakningsdata med Tableau-datakällfiler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0225ca7231ad0343d1097abdf96874a83073be36f3b3950d99a495b9d308e18f
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Utforska övervakningsdata med Tableau-datakällfiler

Tableau Resource Monitoring Tool inkluderar inbyggda diagram som du kan använda för att övervaka och analysera hälsa och prestanda för Tableau Server.De data som Tableau Resource Monitoring Tool utnyttjar kan laddas ner som Tableau-datakällfiler (.tds) och användas i Tableau Desktop.Du kan ladda ner .tds-filerna från **Admin**\-menyn med hjälp av webbgränssnittet för Resource Monitoring Tool.Denna metod fungerar för både lokala och externa konfigurationer för lagringsplatser.

![Listrutemenyn Admin i Tableau Server.](/tableau/current/sv-se/server/sv-se/Img/rmt-tds-menu.png)

Följande är en lista över Tableau-datakällfiler (.tds) som du kan ladda ner:

- **Bakgrundsuppgifter**: Inkluderar information om schemalagda uppgifter i bakgrundsprocessorn, som extraktuppdateringar, prenumerationer och flöden.
- **Datafrågor**: Information om alla frågor som körs av Tableau Server.
- **Gatewaybegäranden**: HTTP-begäranden som hanteras av Tableau Server inklusive information om VizQL Server-sessioner.
- **Incidenter**: Incidenter som registrerats av Resource Monitoring Tool.
- **Serverprestanda**: Information om Tableau Server-maskinvara och -processer som samlas in av Resource Monitoring Tool.
- **Tableau-entiteter**: Information om platser, projekt, arbetsböcker och vyer i Tableau Server som samlats in av Resource Monitoring Tool.

## Krav

- Den kryptering som används är SCRAM-SHA-256 som stöds av Tableau Desktop 2020.4 och senare.

## Aktivera åtkomst till PostgreSQL-databasen för Resource Monitoring Tool

Tableau-datakällfilen (.tds) innehåller en anslutning till PostgreSQL-databasen för Resource Monitoring Tool.Innan du kan ansluta till en nedladdad .tds-fil måste du ge användaren `readonly` åtkomst till PostgreSQL-databasen för Resource Monitoring Tool.När `readonly`\-användaren har fått åtkomst kan du sedan använda användarnamnet och lösenordet för `readonly` för att ansluta till PostgresSQL-databasen för Resource Monitoring Tool från .tds-filen i Tableau Desktop.

### Resource Monitoring Tool\-version 2022.3 och senare:

#### Resource Monitoring Tool med lokal lagringsplats:

1. Aktivera åtkomst till PostgreSQL-databasen för Resource Monitoring Tool för användaren `readonly` på datorn med RMT-servern:
    
    `rmtadmin data-access ReadOnly`
2. Starta om PostgreSQL-databasen för Resource Monitoring Tool för att konfigurationsändringen ska träda i kraft:
    
    `rmtadmin restart --db`
3. Hämta lösenordet för användaren `readonly`:
    
    `rmtadmin get db.readOnlyPassword`

#### Resource Monitoring Tool med extern lagringsplats:

Du måste konfigurera RDS-instansen för att tillåta åtkomst från Tableau Desktop.Hämta användarnamnet och lösenordet för PostgreSQL-databasen för Resource Monitoring Tool och använd den för att ladda ner .tds-filer.Se [dokumentationen på AWS-webbplatsen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html) för mer information.

### Resource Monitoring Tool\-version 2022.2 och tidigare:

1. Öppna filen `postgresql.conf` i en textredigerare.Filen finns som standard här: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
2. Uppdatera `Listen_addresses = 'localhost'` till `Listen_addresses = '*'`.
    
    **Obs!** Du måste ta bort ”`#`” från den här raden.
3. Öppna filen `pg_hba.conf` i en textredigerare.Den här filen finns också i samma katalog som filen `postresql.conf`.Filen finns som standard här: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`
4. Lägg till följande i slutet av filen `pg_hba.conf` och spara den sedan:
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. Starta om PostgreSQL-databasen för Resource Monitoring Tool för att konfigurationsändringarna ska träda i kraft:
    
    `rmtadmin restart --db`
6. Hämta lösenordet för användaren `readonly`:
    
    `rmtadmin get db.readOnlyPassword`

## Ansluta till .tds-filerna för RMT från Tableau Desktop

När åtkomst till PostgreSQL-databasen för Resource Monitoring Tool har aktiverats för `readonly`\-användaren kan du sedan ansluta till de nedladdade .tds-filerna från Tableau Desktop.

1. I Tableau Desktop går du till **Arkiv > Öppna** och väljer den .tds-fil som laddats ner från webbgränssnittet för Resource Monitoring Tool.
    
    **Obs!** Du kan behöva installera drivrutinerna för PostgreSQL-databasen.Du kan ladda ner drivrutiner från [www.tableau.com/sv-se/support/drivers](http://www.tableau.com/sv-se/support/drivers).
    
    Om Tableau Desktop inte automatiskt ansluter till Postgres-databasen för Resource Monitoring Tool efter att .tds-filen öppnats kan du behöva ange användarnamnet och lösenordet för `readonly`\-användaren manuellt i dialogrutan Redigera anslutning i Tableau Desktop.

## Vem kan göra detta?

Resource Monitoring Tool\-administratören eller en Resource Monitoring Tool\-användare med serverrollen **Ladda ner TDS-filer**.