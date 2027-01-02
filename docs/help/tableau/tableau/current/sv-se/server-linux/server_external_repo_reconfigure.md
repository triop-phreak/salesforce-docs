---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fdd2b7554edf44cadb3ab61675b759c42022000b7a54f53b6c439e41b6af8c1
title: Konfigurera om Tableau Server-lagringsplatsen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_repo_reconfigure.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_repo_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bfcf22d17af7b0ad28a0619e3d7358dea63d8613370c90b7ed044b876135cf9
description: Reconfigure the Tableau Server repository between local and external.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera om Tableau Server-lagringsplatsen

Det går att konfigurera Tableau Server med både lokala och externa lagringsplatser. Det här ämnet handlar om de obligatoriska stegen för att konfigurera om befintlig Tableau Server med ett av följande alternativ:

- Flytta den lokala Tableau Server-lagringsplatsen till en extern lagringsplats och konfigurera Tableau Server för användning med en extern lagringsplats.
- Flytta den externa Tableau Server-lagringsplatsen till en lokal Tableau Server-installation och konfigurera Tableau Server för användning med en lokal lagringsplats. Detta innebär att Tableau Server-lagringsplatsen installeras på samma dator eller datorer som din Tableau Server.

**Obs!** Tableau Server måste stoppas innan du kan flytta lagringsplatsen på ett säkert sätt.

Mer information om de här alternativen och externa lagringsplatser finns i [Extern Tableau Server-lagringsplats](https://help.tableau.com/current/server-linux/sv-se/server_external_repo.htm).

## Flytta en lokal lagringsplats till en extern

Tableau Server måste stoppas för att migrera från en lokal till en extern lagringsplats.

Gör följande för att flytta Tableau Server-lagringsplatsen från en lokal till en extern plats:

1. Aktivera Advanced Management\-produktnyckeln på Tableau Server om den inte redan har aktiverats. En Advanced Management\-licens krävs för att konfigurera Tableau Server med en extern lagringsplats.
2. Konfigurera Amazon PostgreSQL-databasinstans för användning som extern lagringsplats.
    1. Amazon: [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm)
    2. Azure-databas: [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm).
    3. Google Cloud-databas: [Skapa en PostgreSQL-instans på Google Cloud](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_gcp.htm)
    4. Fristående PostgreSQL-instans: [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
3. Skapa en json-fil med följande konfigurationsinställningar:
    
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
        - **Azure-databas, Google Cloud-instans och fristående PostgreSQL-instans:** Välj ett användarnamn som uppfyller dina krav. Vi rekommenderar att du använder **postgres** som administratörens användarnamn. Om du väljer ett annat användarnamn ska du se till att användarnamnet inte börjar med **pg** eller **azure**. Användarnamnet får inte heller vara **rails**, **tblwgadmin**, **tableau**, **readonly** eller **tbladminviews**. När du väljer ett annat användarnamn än ”postgres” läggs suffixet ”\_bak” till för den ursprungliga ”postgres”-systemanvändaren på lagringsplatsen efter varje säkerhetskopieringsåterställning, till exempel ”postgres\_bak”.
    - **huvudlösenord:** Detta är lösenordet du angav när du skapade PostgreSQL-databasinstansen.
    - **värd:** detta är slutpunkten för din PostgreSQL-databasinstans.
    - **port:** databasporten som angav när du skapade PostgreSQL-databasinstansen.
4. Kör följande TSM-kommandoradsgränssnitt för att konfigurera Tableau Server för användning med externa lagringsplatser:
    
    `tsm topology external-services repository enable -f file.json -c <ssl certificate file>.pem`
    
    **Obs!** SSL-certifikatet behövs endast om du använder krypterade anslutningar mellan Tableau Server och den externa lagringsplatsen. Om detta inte är ett krav för dig måste alternativet `--no-ssl` anges. I det här fallet ser tsm-kommandot ut så här:  
    `tsm topology external-services repository enable -f <filename>.json --no-ssl`  
    
    Json-filen är filen som du skapade i det första steget med konfigurationsinställningarna. Det går att ladda ner SSL-certifikatfilen enligt anvisningarna i [detta ämne](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html#PostgreSQL.Concepts.General.SSL).
    
    Migrera den lokala lagringsplatsen till den nya externa PostgreSQL-databasinstansen genom att köra ovanstående kommando.

## Flytta en extern lagringsplats till en lokal

Tableau Server måste stoppas för att migrera från en lokal till en extern lagringsplats.

Gör följande för att flytta Tableau Server-lagringsplatsen från extern plats till en lokal installation:

1. Kör följande TSM-kommandoradsgränssnitt för att flytta lagringsplatsen till en specifik nod:
    
    `tsm topology external-services repository disable -n nodeN`
2. Om HA har konfigurerats för lagringsplatsen installerar du lagringsplatsen på en andra nod. Mer information finns i [Exempel: Installera och konfigurera ett HT-kluster med tre noder](https://help.tableau.com/current/server-linux/sv-se/distrib_ha_install_3node.htm).
    
    **Obs!** Du måste köra kommandot i föregående steg först för att kunna installera lagringsplatsen på en andra nod. I det första steget migreras den externa lagringsplatsen till den lokala. Det går sedan att installera lagringsplatsen på en andra nod i Tableau Server.

## Vem kan göra detta?

Tableau Server-administratörer kan konfigurera om externa lagringsplatser. Även behörighet att skapa PostgreSQL-databasinstanser på Amazon eller Azure krävs.