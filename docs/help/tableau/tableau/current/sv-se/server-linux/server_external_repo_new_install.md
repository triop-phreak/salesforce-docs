---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4339ac9bce3c9bd949d59319e7c9954dc2a8ec6c47e99a25a773a1f2a3583d6f
title: Installera Tableau Server med extern PostgreSQL-lagringsplats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_repo_new_install.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_repo_new_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 48289987a7a9a4b61262da07506654cff13e01a7bc20ebb8b3c9aedbf325a067
description: Install Tableau Server with an external PostgreSQL repository.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Tableau Server med extern PostgreSQL-lagringsplats

Det här ämnet beskriver hur du installerar och konfigurerar Tableau Server för att använda en extern tjänst för Tableau Server-lagringsplatser.

## Innan du installerar

- Du måste ha Advanced Management aktiverat på din Tableau Server.Läs mer om Advanced Management i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm).
- Din Tableau Server-miljö måste vara något av följande:
    
    - Offentliga molntjänster:
        - AWS-molntjänster.Mer information om hur du installerar Tableau Server på AWS finns i [Installera Tableau Server på Amazon Web Services](https://help.tableau.com/current/server-linux/sv-se/ts_aws_welcome.htm).
        - Azure-molntjänster.Mer information om hur du installerar Tableau Server på Azure finns i [Installera Tableau Server på Microsoft Azure](https://help.tableau.com/current/server/sv-se/ts_azure_welcome.htm).
        - Google-molntjänster.Mer information om hur du installerar Tableau Server på Google Cloud finns i [Installera Tableau Server för sjukvård på Google Cloud-plattformen](https://help.tableau.com/current/server/sv-se/ts_gcp_welcome.htm).
    - Lokalt: När Tableau Server körs på maskinvaran i din organisation eller ditt företag och inte på ett offentligt moln.
- Du måste ha en instans av PostgreSQL-databasen installerad och klar.Du behöver också ha slutpunkten för din PostgreSQL DB-instans.
    
    - Tableau Server på **AWS**
        - Följ instruktionerna i [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm) för ett fullt hanterat serveralternativ med hjälp av Amazon RDS.
        - För ett självhanterat serveralternativ: Använd AWS EC2 och [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm).
    - Tableau Server på **Azure**:
        - Se [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm) för ett fullt hanterat serveralternativ med hjälp av Azure DB.
        - För ett självhanterat serveralternativ: Använd Azure VM och [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm).
    - Tableau Server på **Google Cloud**:
        - Följ instruktionerna i [Skapa en PostgreSQL-instans på Google Cloud](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_gcp.htm) för ett fullt hanterat serveralternativ med hjälp av Google Cloud PostgreSQL-instansen.
        - För ett självhanterat serveralternativ: Använd Google Cloud VM och [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
    - Se [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm) om du installerar detta lokalt[Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
- Ladda ner SSL-certifikatet:
    
    Säkra anslutningar mellan Tableau Server och den externa lagringsplatsen krävs **inte**, men rekommenderas.
    
    Gör så här om du vill konfigurera SSL-anslutningar för kommunikation mellan Tableau Server och den externa lagringsplatsen:
    
    - Amazon RDS: Läs mer i [Using SSL to Encrypt the Connection to a DB Instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL) (Använda SSL för att kryptera anslutningen till en databasinstans) (på engelska).
    - Azure-databas för PostgreSQL: Se [Configure TLS connectivity for Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-ssl-connection-security) (Konfigurera TLS-anslutning för Azure Database för PostgreSQL) (på engelska).
    - Google Cloud-databas: Se [Konfigurera SSL/TLS-certifikat](https://cloud.google.com/sql/docs/postgres/configure-ssl-instance#enforcing-ssl).
    - Fristående PostgreSQL-databas: CA-certifikatet som du använde för att konfigurera SSL för databasen ska kopieras till den initiala Tableau Server-noden.Mer information om hur du konfigurerar SSL för din PostgreSQL-databas finns i [Konfigurera SSL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm#configure-ssl).

## Installera och konfigurera Tableau Server

### Steg 1: Skapa en konfigurationsfil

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
    
    - Amazon RDS: använd ”rails” som användarnamn.Detta är användaren som du angav när du skapade RDS-instansen.
        
        > [!IMPORTANT]
        > 
        > Du måste använda ”rails” som huvudanvändarnamn.Detta krävs för att den externa lagringsplatsen ska fungera korrekt med Tableau Server.
    - Azure Database, Google Cloud PosgreSQL-instans, eller fristående PostgreSQL-databas: Välj ett användarnamn som uppfyller dina krav.Vi rekommenderar att du använder **postgres** som administratörens användarnamn.Om du väljer ett annat användarnamn ska du se till att användarnamnet inte börjar med **pg** eller **azure**.Användarnamnet får inte heller vara **rails**, **tblwgadmin**, **tableau**, **readonly** eller **tbladminviews**.
- **huvudlösenord:** Detta är lösenordet du angav när du skapade PostgreSQL-databasinstansen.
- **värd:** detta är slutpunkten för din PostgreSQL-databasinstans.
- **port:** databasporten som angav när du skapade PostgreSQL-databasinstansen.

### Steg 2: Installera Tableau Server och konfigurera den externa lagringsplatsen

**Med hjälp av TSM CLI:**

1. [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm): Följ ”Använd TSM CLI”-instruktionerna i det här avsnittet och utför steg 1-5 för att köra installationsprogrammet och installera TSM.
2. [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm): ange Tableau Server-nyckeln och Advanced Management\-nyckeln i aktiveringssteget.Du måste köra följande kommando två gånger, först med Tableau Servers produktnyckel och sedan med Advanced Management\-produktnyckeln:
    
    `tsm licenses activate -k <product key>`
3. [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm): följ ”Använd TSM CLI”-instruktionerna i avsnittet för att konfigurera de ursprungliga nodinställningarna.
    
    > [!IMPORTANT]
    > 
    > Viktigt:Kör inte steget **Initiera och starta Tableau Server** när du konfigurerar den initiala noden.När du har slutfört de andra stegen i ämnet [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm) återgår du till den här sidan och följer resten av instruktionerna.
4. Konfigurera Tableau Server till att använda den externa lagringsplatsen med hjälp av följande kommandon:

- Ange inställningarna för den externa lagringsplatsen med json-filen som du skapade i föregående steg:
    
    `tsm topology external-services repository enable -f <filename>.json -c <ssl certificate file>`
    
    Json-filen är filen som du skapade i det första steget med konfigurationsinställningarna.
    
    **Obs!** SSL-certifikatet behövs endast om du använder krypterade anslutningar mellan Tableau Server och den externa lagringsplatsen.Om detta inte är ett krav för dig måste du ange alternativet --no-ssl.I det här fallet ser tsm-kommandot ut så här:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`
- Använd ändringarna:
    
    `tsm pending-changes apply`

### Steg 3: Slutför tsm initialize

Så här initierar och startar du Tableau Server:

`tsm initialize --start-server --request-timeout 1800`

### Steg 4: Slutför installationen

[Lägg till ett administratörskonto](https://help.tableau.com/current/server-linux/sv-se/startup.htm) och slutför installationen.

## Vem kan göra detta?

Tableau Server-administratörer kan installera och konfigurera Tableau Server.