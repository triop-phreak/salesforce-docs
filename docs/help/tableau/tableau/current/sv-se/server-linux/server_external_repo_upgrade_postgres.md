---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b49c96d39aac0b5804fda8815aaf0a688de2b799589ceee2171e8be31a0124f0
title: Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_repo_upgrade_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dfa7a6da76b5b6aace8d4617b7ea89667fe5d8500df23499d280a3efdec231d
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL

**Viktigt:** Från och med version 2026.3 installerar Tableau Server tjänster som kräver tillägget pgvector i PostgreSQL-databasen (lagringsplats).Detta installeras från och med Tableau Server version 2026.2, men om du använder en extern lagringsplats kan du behöva installera och konfigurera pgvector-tillägget separat.Mer information finns i [Om Tableau Server och tillägget pgvector i PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_repository_pgvector.htm).

När det sker en ändring av PostgreSQL-huvudversionens krav för Tableau Server finns det några specifika instruktioner som du måste följa för att säkerställa att uppgraderingen av Tableau Server lyckas. Tableau Server 2020.4 kräver till exempel att lagringsplatsen använder PostgreSQL-version 12. Detta är en ändring av huvudversionen för PostgreSQL version 9.x som används i Tableau Server-versioner tidigare än 2020.4. Om du därför uppgraderar från en tidigare version av Tableau Server till version 2020.4 eller senare måste du vidta de åtgärder som beskrivs i följande avsnitt för att slutföra uppgraderingen.

Detta ämne omfattar även produktkompatibiliteten mellan PostgreSQL och Tableau Server.

## Innan du uppgraderar

Du kan inte göra en uppgradering på plats för att uppdatera PostgreSQL-versionen för din befintliga PostgreSQL-databasinstans på Amazon RDS eller på Azure-databasen för PostgreSQL DB. Du måste istället skapa en ny instans och peka Tableau Server mot den nya instansen under uppgraderingen. Använd följande information för att skapa en ny instans och förbereda för uppgraderingen:

1. Skapa en ny instans av PostgreSQL-databasinstans:
    1. [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm)
    2. [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm)
    3. [Skapa en PostgreSQL-instans på Google Cloud](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_gcp.htm)
    4. [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
2. SSL-anslutningar krävs **inte,** men de rekommenderas. Om du vill konfigurera SSL-anslutningar för kommunikation mellan Tableau Server och den externa lagringsplatsen gör du följande:
    - **Amazon RDS:** Läs mer i [Using SSL to Encrypt the Connection to a DB Instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) (Använda SSL för att kryptera anslutningen till en databasinstans) (på engelska).
    - **Azure-databas:** Läs mer i [Configure TLS connectivity for Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security) (Konfigurera TLS-anslutning för Azure Database för PostgreSQL) (på engelska).
    - **Google Cloud-instans:** Se [Konfigurera SSL/TLS-certifikat](https://www.google.com/url?q=https://cloud.google.com/sql/docs/postgres/configure-ssl-instance&sa=D&source=docs&ust=1635271250769000&usg=AOvVaw3YRZJ0JQdXSkhNjdOxhuww)
    - **Fristående PostgreSQL-instans:** Läs mer i [Konfigurera SSL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm#configure-ssl).
3. Skapa en konfigurationsfil för den nya instans som du skapade i steg 1.
    
    Skapa en json-fil med följande konfigurationsinställningar:
    
    {
     "flavor":"<flavor name>",
     "masterUsername":"<admin user name>",
     "masterPassword":"<password>", 
     "host":"<instance host name>",
     "port":5432
    }
    
    - **smak:** Detta är den typ av extern tjänst som du ska använda för Tableau Server-lagringsplatsen.
        
        - Amazon RDS: använd ”rds”
        - Azure-databas: använd ”azure”
        - Google Cloud-databas: använd ”gcp”
        - Fristående PostgreSQL-databas: använd ”generic”
    - **huvudanvändarnamn:**
        
        - **Amazon RDS:** använd ”rails” som användarnamn. Detta är användaren som du angav när du skapade RDS-instansen.
            
            > [!IMPORTANT]
            > 
            > Du måste använda ”rails” som huvudanvändarnamn. Detta krävs för att den externa lagringsplatsen ska fungera korrekt med Tableau Server.
        - **Azure Database, Google Cloud-instans eller fristående PostgreSQL-instans:** Välj ett användarnamn som uppfyller dina krav. Vi rekommenderar att du använder **postgres** som administratörens användarnamn. Om du väljer ett annat användarnamn ska du se till att användarnamnet inte börjar med **pg** eller **azure**. Användarnamnet får inte heller vara **rails**, **tblwgadmin**, **tableau**, **readonly** eller **tbladminviews**.
    - **huvudlösenord:** Detta är lösenordet du angav när du skapade PostgreSQL-databasinstansen.
    - **värd:** detta är slutpunkten för din PostgreSQL-databasinstans.
    - **port:** databasporten som angav när du skapade PostgreSQL-databasinstansen. Standardporten för PostgreSQL är 5432.

## Tableau Server-uppgradering

**Obs!** Om du använder den externa lagringsplatsen för Tableau Server måste du uppgradera Tableau-servern med kommandoradsalternativet.

Följande är steg på hög nivå för hur du specificerar parametrar för extern lagringsplats när du kör uppgraderingsskriptet.

En fullständig genomgång av uppgraderingsprocessen för Tableau Server finns i [Uppgradering från tidigare versioner](https://help.tableau.com/current/server-linux/sv-se/sug_plan.htm)

1. På Tableau Server öppnar du en kommandotolk som administratör.
    
    **Obs!** Du måste öppna ett nytt kommandofönster eftersom installationsprogrammet uppdaterar sökvägen för den nya installationen.
2. Navigera till mappen med skript för den nya installationen.
    
    Som standard:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/`
3. Kör uppgraderingsskriptet och ange konfigurationsfilen och SSL-certifikatet:
    
    `upgrade-tsm --external-repository-config-file=<json config file> --external-repository-cert-file=<SSL certificate file>`

## Produktkompatibilitet

Tabellen nedan anger den version av PostgreSQL som stöds med Tableau Server. Använd denna tabell för att bestämma vilken version av PostgreSQL som ska installeras för din externa lagringsplats.

  
**Stöd för Amazon RDS:** Extern lagringsplats med Amazon RDS stöds med Tableau Server version 2019.3 och senare.  
**Stöd för Azure-databas:** Extern lagringsplats med Azure-databasinstans stöds med Tableau Server version 2020.4 och senare.

**Stöd för Google Cloud:** Extern lagringsplats med Google Cloud SQL-instans stöds med Tableau Server version 2021.4 och senare.  
**Stöd för fristående PostgreSQL-instans:** Extern lagringsplats med en fristående installation av PostgreSQL-databasen stöds med Tableau Server version 2021.2 och senare.

Stöd för Google Cloud Platform: Extern lagringsplats med en PostgreSQL-instans på Google Cloud Platform stöds med Tableau Server version 2021.4 och senare.

**Obs!** Den högsta kompatibilitetsversionen för en Tableau Server-version är den lägsta huvudversionen eller en mindre uppdatering av den.Om den lägsta PostgreSQL-kompatibla versionen till exempel är 17.7 så är den högsta kompatibla versionen 17.x, där <x> är lika med eller större än 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versioner</th><th>PostgreSQL-versioner som är kompatibla</th></tr><tr><td><p>2022.3.0 – 2022.3.7</p><p>2023.1.0 – 2023.1.4</p></td><td>13,7</td></tr><tr><td>2022.1.17–2022.1.19<p>2022.3.8 – 2022.3.19</p><p>2023.1.5 – 2023.1.15</p><p>2023.3.0 – 2023.3.8</p></td><td>13,11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13,14</td></tr><tr><td>2024.0–2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9–2024.2.13<p>2025.1.0–2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3–2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x–2026.3.x</p></td><td>17.7</td></tr></tbody></table>

Kompatibilitet med äldre versioner

Tabellen nedan innehåller två kolumner:

1. PostgreSQL-versionen levereras med Tableau Server, som är den version som är installerad med Tableau Server för lokala lagringsplatser.
2. Alla PostgreSQL-versioner stöds för extern lagringsplats.

**Obs!**  
\- För PostgreSQL-versioner tidigare än version 10 anger de två första siffrorna huvudversionen och delversionen representeras av den sista siffran. I till exempel version 9.4.1 anger 9.4 huvudversionen och .1 delversionen.  
\- För PostgreSQL-versioner 10 eller senare anger de två första siffrorna huvudversionen och delversionen representeras av den sista siffran. I till exempel version 11.1, anger 11 huvudversionen och .1 delversionen.  
\- En PostgreSQL-version med en huvudversion som är lika med och en delversion som är större än den Postgres-version som levereras med Tableau Server är alltid godkänd för användning med den externa lagringsplatsen, tillsammans med alla uttryckligen tillåtna äldre versioner.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr style="height: 35px;"><td>Tableau Server-version</td><td>PostgreSQL-version&nbsp;(medföljer Tableau Server)</td><td>Alternativa PostgreSQL-versioner som stöds för extern lagringsplats</td></tr><tr><td>2019.3 - 2019.3.3</td><td>9.6.11</td><td><p>9.6.x, där x är större än 11</p></td></tr><tr><td>2019.3.4 – 2019.3.10</td><td>9.6.15</td><td>9.6.x, där x är större än 15</td></tr><tr><td>2019.3.11 – 2019.3.14</td><td>9.6.17</td><td>9.6.15 eller 9.6.x, där x är större än 17</td></tr><tr><td>2019.4 - 2019.4.1</td><td>9.6.14</td><td>9.6.x, där x är större än 14</td></tr><tr><td>2019.4.2 – 2019.4.6</td><td>9.6.15</td><td>9.6.x, där x är större än 15</td></tr><tr><td>2019.4.7 – 2019.4.13</td><td>9.6.17</td><td>9.6.15 eller 9.6.x, där x är större än 17</td></tr><tr><td>2020.1 - 2020.1.6</td><td>9.6.15</td><td>9.6.x, där x är större än 15</td></tr><tr><td>2020.1.7 – 2020.3.2</td><td>9.6.17</td><td>9.6.15 eller 9.6.x, där x är större än 17</td></tr><tr><td>2020.4 - 2021.4</td><td>12,8</td><td><p>12,8, eller 12,x, där x är större än 8</p></td></tr><tr><td>2022.1 och senare</td><td>13,3</td><td>13,3 eller 13,x, där x är större än 3</td></tr></tbody></table>

## Vem kan göra detta?

Tableau Server-administratörer kan uppgradera och konfigurera Tableau Server.