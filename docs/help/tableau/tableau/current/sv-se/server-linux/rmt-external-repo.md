---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3772bb13ccd888706fa5e1a166771e44a0bf7cb127091a27aeb090b798183885
title: Extern lagringsplats för Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-external-repo.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-external-repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c7949756613f0029f1ad8164443de6c54630241846e7ac0ed20f5c79f5f3964
description: Configure an external PostgreSQL repository for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Extern lagringsplats för Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool använder en PostgreSQL-databas som lagringsplats för att samla in och lagra Tableau Server-övervakningsdata som används för att tillhandahålla prestanda- och användningsinformation. Denna databas är separat från Tableau Server-databasen.

Före version 2022.3 installerades denna PostgreSQL-lagringsplats automatiskt med RMT Server, på samma dator som RMT Server och detta var det enda tillgängliga alternativet. Från och med version 2022.3 kan du konfigurera om RMT Server för att använda en PostgreSQL-databas som finns externt istället för den lokalt installerade databasen. När RMT Server konfigureras för att använda en PostgreSQL-databas som finns externt hänvisar vi till den som den externa lagringsplatsen.

Plattformen som stöds för att vara värd för den externa lagringsplatsen är en AWS RDS-instans. När lagringsplatsdatabasen finns externt kan du hantera tillgängligheten, säkerhetskopieringarna och katastrofåterställning av lagringsplatskomponenten i RMT Server.

Tillägget av detta alternativ för att konfigurera en extern lagringsplats gör att RMT Server kan konfigureras på följande sätt:

- **Fortsätt att använda den lokalt installerade lagringsplatsen:** Detta innebär att PostgreSQL-databasen som automatiskt installeras med RMT Server på samma dator används som lagringsplats för RMT Server, och inga ytterligare ändringar görs i denna konfiguration.
- **Konfigurera RMT Server för att använda en extern lagringsplats:** Detta innebär att PostgreSQL-databasen som RMT använder finns externt och inte på RMT Server. Detta kräver att du gör vissa konfigurationsändringar efter installationen. För närvarande stöds endast AWS RDS-instanser som värdplattform för PostgreSQL-databasen.

För att konfigurera och hantera den externa lagringsplatsen bör du ha en god förståelse för AWS RDS-plattformen och PostgreSQL-databasen. Vi rekommenderar att du använder [dokumentationen på AWS-webbplatsen](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_PostgreSQL.html) för plattformsrelaterade instruktioner.

Du behöver även veta hur du konfigurerar och hanterar den externa lagringsplatskonfigurationen för Resource Monitoring Tool. Det här ämnet ger dig den informationen i avsnitten nedan.

## Ny installation av Resource Monitoring Tool

Instruktionerna i detta avsnitt gäller för en ny installation av Resource Monitoring Tool. Om du har en befintlig distribution av RMT och vill flytta till en extern lagringsplatskonfiguration går du till avsnittet [Befintlig Resource Monitoring Tool-installation](#Migratin) i detta ämne.

När du installerar RMT Server installerar den automatiskt lagringsplatsdatabasen på samma dator som RMT Server. Processen för att konfigurera den externa lagringsplatsen är en konfiguration efter installationen där du konfigurerar om RMT Server för att använda en PostgreSQL-databas som finns externt.

Använd följande steg för att installera Resource Monitoring Tool och konfigurera om RMT Server för att använda en extern lagringsplats:

1. **Skapa den externa lagringsplatsen:** Skapa en RDS-instans som är värd för den externa lagringsplatsen med följande rekommendationer.
    
    - **Minsta rekommenderade specifikationer för PostgreSQL-instansen:**
        
        - db.m6g.2xlarge (8 vcpu, 32 GiB RAM)
        - SSD-lagring med 500 GB diskutrymme
    - **Instanskonfigurationsvärden:**
        - Max arbetsprocesser: Totalt antal logiska processorer
        - Max antal arbetare per insamling: Min(totalt antal logiska processorer / 2, 4)
        - Max parallella arbetare: Totalt antal logiska processorer
        - Max parallella underhållsarbetare: Min(totalt antal logiska processorer / 2, 4)
        - Delade buffertar: Totalt minne / 4
        - Effektiv cachestorlek: 75 % av totalt minne
        - Underhållsarbetsminne: Totalt minne / 16 Linux, Max 2GB – 1MB i Windows
        - Wal-buffertar: Härleds från delade buffertar, troligen runt 16 MB
        - Arbetsminne: Härleds från delade buffertar och Max antal arbetare per insamling
    
    Lär dig hur du skapar och ansluter till en PostgreSQL DB-instans på AWS på [den här sidan på AWS dokumentationswebbplats](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.PostgreSQL.html).
2. **Installera RMT:** Följ instruktionerna [Installera RMT Server med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-master-install-cli.htm) för att installera RMT Server, men **hoppa över stegen för att skapa en miljö. Du kommer att göra det senare, när du har konfigurerat RMT Server för användning av den externa lagringsplatsen**. **Observera att detta initialt installerar en lokal PostgreSQL-databas.**
3. **Testa anslutningen till den externa lagringsplatsen:** Testa anslutningen till den nya databasen med psql, ett PostgreSQL-administrationsverktyg som installeras med RMT Server;
    
    - Gå till mappen ”bin” i den lokalt installerade PostgreSQL-installationskatalogen.
        
        `/var/opt/tableau/tabrmt/prerequisites/postgresql<version number>/bin`
    - Kör följande kommando för att testa anslutningen. Ersätt ditt eget värde nedan med **aws\_rds\_servername** och ange PostgreSQL-lösenordet du skapade i AWS när du uppmanas att göra det.
        
        `psql -h <aws_rds_servername> -p 5432 -d postgres -U postgres`
        
        Om du får ett felmeddelande i det här skedet och det inte går att ansluta ska du jämföra parametervärdena i kommandot med värdena från AWS RDS-konsolen.
    - När anslutningen har upprättats kan du stänga psql-sessionen med följande kommando:
        
        `\q`
4. Kör `rmtadmin master-setup` **för att konfigurera RMT Server att använda den externa lagringsplatsen**. Använd följande kommandoexempel och redigera kommandot så att det motsvarar din installationssökväg i Resource Monitoring Tool, AWS RDS-instansnamnet, portnumret och användarlösenordet för RDS PostgreSQL-administratören:
    
    - Gå till Resource Monitoring Tool RMT Server-installationskatalogen:
        
        `sudo /var/opt/tableau/tabrmt/master`
    - Kör kommandot för att konfigurera extern lagringsplats:
        
        `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`
5. **Skapa en miljö** och ladda ner startfilen:
    
    - Kör följande kommando för att skapa en miljö:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
    - Ladda ner startfilen för att registrera agenter:
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
        
        Stegen beskrivs i detalj här: [Installera RMT Server med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-master-install-cli.htm).
6. Följ instruktionerna i [Installera Agent med kommandoraden](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-agent-install-cli.htm) för att installera och registrera agenter på Tableau-servernoder.

## Befintlig Resource Monitoring Tool\-installation

För att konfigurera en extern lagringsplats i den här versionen måste du i princip börja med en ny installation av Tableau Resource Monitoring Tool med hjälp av stegen som beskrivs i [avsnittet ovan](#New) .

## Bästa praxis för uppgradering

Här är de allmänna stegen du behöver följa om du vill uppgradera Tableau Resource Monitoring Tool och migrera till en extern lagringsplats samtidigt:

**Migrering med miljöåterskapande:**

1. [Uppgradera RMT Server och alla agenter](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-upgrade.htm) till 2022.3 eller senare.
2. Steg till 2-4 är mycket lika stegen för att göra en ny installation – se [Ny installation av Resource Monitoring Tool](#New) ovan. Dessa innefattar främst att:
    - Skapa en AWS PostgreSQL DB-instans.
    - Konfigurera RMT Server att använda en extern lagringsplats.
    - Återskapa miljöer och omregistrera alla agenter.
3. Konfigurera om eventuella anpassade konfigurationer.

**Obs!** Du kommer att förlora historiska data och måste även konfigurera om eventuella anpassade konfigurationer.

### Uppgradering när den nya versionen av RMT kräver att huvudversionen av PostgreSQL uppgraderas

När det finns en förändring i kravet på huvudversion för PostgreSQL för Resource Monitoring Tool, är det en bästa praxis att uppgradera PostgreSQL-versionen för den externa lagringsplatsen först innan Resource Monitoring Tool uppgraderas. Mer information finns nedan. Använd [tabellen över produktkompatibilitet](#product-compat) för att se om du bör uppgradera PostgreSQL-versionen för din externa lagringsplats.

Följ dessa steg för att uppgradera RMT och RDS-instansen när en uppgradering av huvudversionen för PostgreSQL krävs

1. Gör en säkerhetskopia av din RDS-instans. Du behöver denna om du behöver återställa uppgraderingen. Mer information finns i ämnet [Backing up and restoring an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) på AWS-webbplatsen.
2. Gör en kopia av konfigurationsfilen iResource Monitoring Tool\-katalogen. Konfigurationsfilen finns på:
    
    `/var/opt/tableau/tabrmt/master/config.json`
3. Uppgradera RDS-instansen till den nya versionen av PostgreSQL Mer information finns i ämnet [Upgrading the PostgreSQL DB engine for Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.html) på AWS-webbplatsen.
4. Uppgradera RMT Server. Om uppgraderingen inklusive databasmigreringen slutförs fortsätter du till nästa steg. Om uppgraderingen misslyckas går du till instruktionerna i det här avsnittet om hur du återställer uppgraderingen.
5. Uppgradera alla agenter på Tableau Server-noder till den nya RMT-versionen. Mer information finns i [Uppgradera Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-upgrade.htm).

#### Återställning efter en misslyckad uppgradering

1. Avinstallera den uppgraderade versionen av RMT Servern.
2. Återställ AWS RDS-instansen till versionen före uppgraderingen. Mer information finns i ämnet [Backup up and restoring an Amazon RDS DB instance](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_CommonTasks.BackupRestore.htm) på AWS-webbplatsen.
3. Byt ut konfigurationsfilen som du säkerhetskopierade före uppgraderingen på följande plats. Du kanske måste skapa den här mappen eftersom den kan ha tagits bort under avinstallationen:
    
    `/var/opt/tableau/tabrmt/master/config.json`
4. Installera RMT Server som installerar en lokal lagringsplats.
5. Konfigurera RMT Server att använda en extern lagringsplats:
    
    `rmtadmin master-setup --db-config=external --db-server=<aws_rds_servername> --db-database=<aws_rds_database_name> --db-port=5432 --db-admin-username=postgres --db-admin-password=<postgres_user_password>`

### Versionskompatibilitet för RMT och PostgreSQL

Den här tabellen listar endast RMT version 2022.3 och senare, eftersom den externa lagringsplatsen endast är tillgänglig från och med version 2022.3 och senare.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>RMT-version</td><td>PostgreSQL-versionen om levereras med RMT</td><td>PostgreSQL-version som stöds för extern lagringsplats</td></tr><tr><td>2022.3 - 2024.2</td><td>13,7</td><td>13,7</td></tr><tr><td>2025.0-2025.3.2</td><td>15.6</td><td>15.6</td></tr><tr><td>2025.3.3–2026.x</td><td>15.14</td><td>15.14</td></tr></tbody></table>

## Vem kan göra detta?

För att kunna installera Resource Monitoring Tool måste du ha följande:

- Användarkonto med fullständig sudo-åtkomst.
- Administratörsroll på Tableau Server.
- Resource Monitoring Tool\-administratörskonto.