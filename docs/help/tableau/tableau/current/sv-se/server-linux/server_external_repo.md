---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90cf0997e4b5f23783a2519984908bab5f0cc64612f1094cc32c78d5ddf79b78
title: Extern Tableau Server-lagringsplats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_external_repo.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_external_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4909af6130f7a3d3dff54d6e19bfa5bda74fd8cbe14abc82f2114b90fc2efe70
description: Overview of the Tableau Server External Repository on a PostgreSQL database.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Extern Tableau Server-lagringsplats

Tableau Server-lagringsplatsen är en PostgreSQL-databas som lagar data om alla användarinteraktioner, extraktuppdateringar och annat.

Lagringsplatsen kan installeras lokalt på samma noder som Tableau Server eller installeras externt:

- **Lokal lagringsplats:** PostgreSQL-databasen är installerad och driftsatt lokalt, vilket innebär att den driftsätts tillsammans med Tableau Server.
- **Extern lagringsplats:** PostgreSQL-databasen är driftsatt externt. Den externa lagringsplatsen kan installeras på Amazon RDS, Azure Database, Google Cloud eller som en fristående installation.

Mer information om vad Tableau Server-lagringsplatsen är i allmänhet finns i:

- [Om Tableau Server-dataordboken](https://help.tableau.com/current/server-linux/sv-se/data_dictionary.htm)
- [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm)

De värdar som stöds för den externa lagringsplatsen är:

- Amazon RDS – från och med version 2019.3
- Azure Database – från och med version 2020.4
- Fristående PostgreSQL-instans – från och med version 2021.2
- Google Cloud PostgreSQL-instans – från och med version 2021.4

Det här ämnet är en översikt över den externa Tableau Server-lagringsplatsen.

## Överväganden om externa lagringsplatser

Både Amazon RDS och Azure Database erbjuder bättre skalbarhet, tillförlitlighet, hög tillgänglighet och inbyggd säkerhet för PostgreSQL. Genom att integrera närmare med de här molnerbjudandena kan du dra nytta av de här ytterligare fördelarna.

Om du ställer in en fristående PostgreSQL-instans måste du ställa in och hantera hög tillgänglighet och skala efter behov.

**Viktigt:** Ändra inte lagringsplatsen direkt. Om du gör det kan Tableau Server sluta fungera. Alla kundändringar av lagringsplatsen gör att installationen inte kan stödjas av Tableau.

### Molnplattform

När du använder en molnplattform som värd för din externa lagringsplats har du möjlighet att köra PostgreSQL-instanser på värdinfrastrukturen och hantera dem själv eller välja det fullt hanterade tjänstalternativet.

- **Självhantering:** Konfigurera och hantera PostgreSQL-instanser på värdinfrastrukturen själv. Om du till exempel använder AWS som molnplattform kan du använda EC2-instanser för att köra, hantera och underhålla PostgreSQL-instanser.
- **Fullt hanterad:** Välj en fullt hanterad tjänst. Om du till exempel använder AWS som molnplattform kan du använda RDS-alternativet som värd för din externa lagringsplats.

Ett av de viktigaste övervägandena man behöver göra när man väljer mellan självhanterad och helt hanterad är att i ett självhanterat alternativ har man mest kontroll, men med det följer ansvaret att underhålla virtuella datorer och flera databasadministrativa uppgifter. Ett helt hanterat alternativ erbjuder enkel installation, konfigurationshantering och underhåll.

Här är en mer omfattande lista över saker att tänka på när du väljer mellan de två alternativen:

- Krav på konfiguration och underhåll.
- Hög tillgänglighet och alternativ för katastrofåterställning
- Prestanda, skalbarhet och övervakningsmöjligheter
- Säkerhetsunderhåll
- Driftskostnader, servicekostnader, personalkostnader.

Här är ett exempel på hur de två alternativen kan jämföras för Azure på Microsofts webbplats: [Välj rätt PostgreSQL-serveralternativ i Azure](https://docs.microsoft.com/sv-se/azure/postgresql/overview-postgres-choose-server-options),

## Krav

- Din Tableau Server måste använda följande versioner:
    
    - 2019.3 eller senare för användning med AWS
    - 2020.4 eller senare för användning med Azure.
        
        Vilken version av PostgreSQL du ska använda hittar du i [Azure Database för flexibel PostgreSQL-server.](https://azure.microsoft.com/sv-se/updates/azure-database-for-postgresql-flexible-server-now-in-preview/)
    - 2021.2 eller senare för användning med fristående PostgreSQL-instans. (Kan användas för lokala installationer, Azure VM-installationer eller AWS EC2-installationer).
    - 2021.4 eller senare för användning med Google Cloud för både PostgreSQL-instans eller en fristående PostgreSQL på Google Cloud VM.
- Din Tableau Server måste ha Advanced Management\-nycklarna aktiverade.
- Beroende på var du planerar att ha värden för den externa lagringsplatsen måste du vara bekant med ett av följande alternativ:
    
    - Konfiguration och hantering av Amazon RDS Database.
    - Konfiguration och hantering av Azure Database.
    - Konfiguration och hantering av PostgreSQL-databas som en fristående installation.
    - Konfiguration och hantering av Google Cloud PostgreSQL-instanser

## Granskningshistorik

Du måste köra rätt version av PostgreSQL för fristående Tableau Server-lagringsplats. Följande tabell visar versionskompatibilitet för Tableau Server.

**Obs!** Den högsta kompatibilitetsversionen för en Tableau Server-version är den lägsta huvudversionen eller en mindre uppdatering av den.Om den lägsta PostgreSQL-kompatibla versionen till exempel är 17.7 så är den högsta kompatibla versionen 17.x, där <x> är lika med eller större än 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versioner</th><th>PostgreSQL-versioner som är kompatibla</th></tr><tr><td><p>2022.3.0 – 2022.3.7</p><p>2023.1.0 – 2023.1.4</p></td><td>13,7</td></tr><tr><td>2022.1.17–2022.1.19<p>2022.3.8 – 2022.3.19</p><p>2023.1.5 – 2023.1.15</p><p>2023.3.0 – 2023.3.8</p></td><td>13,11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13,14</td></tr><tr><td>2024.0–2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9–2024.2.13<p>2025.1.0–2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3–2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x–2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## Topologi

**Diagrammet nedan är en sammanfattad version av Tableau Server-topologin med extern lagringsplats.**

![Ett diagram som visar arkitekturen för en Tableau-serverdriftsättning.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau-server-external-repository-topology-summary.png)

**Diagrammet nedan är en detaljerad version av Tableau Server-topologin med extern lagringsplats och visar alla processer som är installerade på varje nod.**

![Ett diagram som visar arkitekturen för en Tableau-serverdriftsättning.](/tableau/current/sv-se/server-linux/sv-se/Img/tableau-server-external-repository-topology-detailed.png)

## Hantera den externa lagringsplatsen

### Licenshantering

Du måste aktivera Advanced Management på Tableau Server innan du kan aktivera den här funktionen. Läs mer i [Om Tableau Advanced Management på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/itm_intro.htm). Om du inte har Advanced Management eller om licenserna har upphört att gälla uppstår följande beteende:

- Om du försöker konfigurera Tableau Server till att använda en extern lagringsplats under installationen kommer du att se ett felmeddelande, men du kommer att kunna fortsätta installationen och Tableau Server-lagringsplatsen kommer att installeras lokalt. För enkla serverinstallationer är lagringsplatsen installerad på samma dator som Tableau Server. För installationer med flera noder är lagringsplatsen installerad på en av noderna i ditt Tableau Server-kluster.
- Om du redan använder en extern Tableau Server-lagringsplats på din Tableau Server-installation och Advanced Management\-licensen löper ut kommer servern att misslyckas vid omstart. Om du inte längre har Advanced Management\-funktioner men har en giltig licens för Tableau Server kommer du fortfarande att kunna skapa en säkerhetskopia. Du kan även migrera den externa lagringsplatsen till en lokal lagringsplats som inte kräver Advanced Management för att få igång servern igen. Mer information om hur du migrerar från en extern lagringsplats till en lokal lagringsplats finns i [Konfigurera om Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_reconfigure.htm).

### Migreringsscenarion som stöds

- Flytta din lagringsplats från lokalt till externt.
- Flytta din lagringsplats från externt till lokalt.

### Säkerhetskopiering och återställning

Om du bara har en extern lagringsplats konfigurerad:

Säkerhetskopierings- och återställningsprocessen förblir densamma för både lokala och externa lagringsplatser enligt beskrivningen i ämnet [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/current/server-linux/sv-se/db_backup.htm).

- Säkerhetskopierings- och återställningskommandona fungerar på samma sätt för både lokala och externa lagringsplatser. Säkerhetskopiering i de fall Tableau Server använder en extern lagringsplats kräver mer diskutrymme för säkerhetskopiering, så du bör ha det i åtanke när du konfigurerar ditt diskutrymme.
- Standardplatsen och andra platser som stöds för lagring av säkerhetskopian är desamma oavsett om det är en lokal eller en extern lagringsplats.

Följande undantag gäller för Tableau-servrar som använder en extern lagringsplats:

- Eventuella anpassade användarkonton som skapas i den externa Tableau Server-lagringsplatsen inkluderas i återställningen, men lösenorden för de anpassade användarkontona inkluderas inte. Lösenorden måste konfigureras om när återställningen är klar. Anpassade användarkonton är användarkonton för PostgreSQL-databaser som används av SQL eller annan klientprogramvara för databaser för att ansluta till PostgreSQL-databasen.
    
    **Obs!** De här anpassade kontona inaktiveras som en säkerhetsåtgärd, men detta kan konfigureras om.
- Konfiguration och topologi ska inte ingå i säkerhetskopian. Mer information om hur du exporterar konfigurations- och topologiinställningar finns i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server-linux/sv-se/backup_restore.htm).

**Om du har både en extern lagringsplats och en extern fillagring konfigurerad:**

Du har ett par alternativ om du har både en extern lagringsplats och en extern fillagring konfigurerad för din Tableau Server. De här alternativen gör att du kan dra nytta av säkerhetskopieringsfunktionerna för ögonblicksbilder på molnplattformarna som du kanske använder som värd för den externa lagringsplatsen och fillagringen. Mer information och detaljerade steg-för-steg-instruktioner finns i [Säkerhetskopiera och återställa med extern fillagring](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage_backup_restore.htm).

### SSL-anslutningar

Du har möjlighet att kräva eller inte kräva TLS/SSL-anslutningar från Tableau Server till den externa lagringsplatsen.

Om du inte behöver använda krypterade anslutningar måste du konfigurera den externa lagringsplatsen till att tillåta okrypterade anslutningar och använda alternativet `-no-ssl` när du konfigurerar den externa lagringsplatsen för Tableau Server. Mer information finns i [tsm topology external-services repository enable](https://help.tableau.com/current/server-linux/sv-se/cli_topology_tsm.htm#TSMExternalRepoEnable).

Om du vill aktivera eller inaktivera SSL vid en senare tidpunkt efter installation använder du [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/sv-se/cli_security_tsm.htm#postres-ssl-enable) eller [tsm security repository-ssl disable](https://help.tableau.com/current/server-linux/sv-se/cli_security_tsm.htm#sm%20security%20repository-ssl%20disable). Det här alternativet är tillgängligt från och med 2021.4.

#### Uppdatera SSL-certifikatet

Om du behöver uppdatera instansen med en ny certifikatfil som en del av en planerad utgång av SSL-certifikatet för RDS eller Azure Database, Google Cloud PostgreSQL-instansen eller en fristående PostgreSQL-instans måste du också uppdatera Tableau Server-inställningarna för att använda den nya certifikatfilen. Du kan göra detta genom att ladda ned den senaste filen, köra kommandot _tsm topology external-services repository replace-host_ och ange den nya certifikatfilen.

## Överväganden om hög tillgänglighet

Tableau Server hanterar eller konfigurerar inte hög tillgänglighet för den externa lagringsplatsen.

- **AWS:** Amazon RDS erbjuder funktioner som kan användas för att ge hög tillgänglighet och hantera reservomkoppling. Mer information finns i [Hög tillgänglighet för Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html).
- **Azure:** Azure erbjuder funktioner som kan användas för att ge hög tillgänglighet och hantera reservomkoppling. Mer information finns i [Hög tillgänglighet för Azure Database](https://docs.microsoft.com/en-us/azure/postgresql/concepts-hyperscale-high-availability).
- **Google Cloud:** Google Cloud erbjuder funktioner som kan användas för att ge hög tillgänglighet och hantera reservomkoppling. Mer information finns i [Hög tillgänglighet för Google Cloud](https://cloud.google.com/sql/docs/postgres/high-availability).
- **Fristående PostgreSQL-instans:** PostgreSQL erbjuder flera funktioner som kan användas för att ge hög tillgänglighet och hantera reservomkoppling. Mer information finns i [Hög tillgänglighet för PostgreSQL](https://www.postgresql.org/docs/current/high-availability.html).

## Överväganden om uppgradering

Detta gäller endast om du använder konfigurationen för extern lagringsplats med Tableau Server.

Om du använder en extern lagringsplats kan du behöva vidta ytterligare steg vid uppgradering:

- **Ingen versionsförändring** – om det inte finns någon versionsförändring i PostgreSQL krävs inga speciella åtgärder.
- **Mindre versionsförändring** – om det finns en mindre versionsförändring i PostgreSQL måste den externa lagringsplatsen uppgraderas innan du uppgraderar Tableau Server. I de flesta fall finns det metoder på plats för att göra det. Metoden som används beror på platsen där lagringsplatsen finns och ligger utanför omfattningen av den här dokumentationen.
- **Stor versionsförändring** – om det finns en större versionsförändring i PostgreSQL måste du följa stegen som beskrivs i [Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm).
    
    Stegen inkluderar:
    
    1. Skapa en ny instans av PostgreSQL-databasen. Mer information finns i:
        - [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm)
        - [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm)
        - [Skapa en Cloud SQL för PostgreSQL-instansen på Google Cloud](https://cloud.google.com/sql/docs/postgres/create-instance)
        - [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
    2. Skapa en konfigurationsfil och ladda ner SSl-certifikatfilen för den nya instans som du har skapat i steg 1.
    
    Under uppgraderingen måste du peka till Tableau Server för den nya instansen med konfigurationsfilen. Uppgraderingen migrerar innehållet från den nuvarande externa lagringsplatsen till den nya instansen. Mer information finns i [Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm).

## Övervaka lagringsplatsens status

TSM-statussidan visar den externa Tableau Server-tjänsten som en ytterligare nod för din installation av Tableau Server.

![Tableau Server-processer och deras statusar.](/tableau/current/sv-se/server-linux/sv-se/Img/server_external_repo_tsm_status.png)

Fliken Topologi anger om det finns konfigurerade externa Tableau Server-tjänster:

![En konfigurationssida i Tableau Server med en lista över externa tjänster.](/tableau/current/sv-se/server-linux/sv-se/Img/server_external_repo_topology.png)

## Hämta loggar

Tableau Server-loggar inkluderar inte loggar från den externa lagringsplatsen. Använd följande sätt för att få de loggar som är specifika för din instans:

- **AWS:** Mer information om hur du konfigurerar loggning för din Amazon RDS PostgreSQL-instans finns i [Loggfiler för PostgreSQL-databas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.html).
- **Azure:** Mer information om hur du konfigurerar loggning för din Azure Database for PostgreSQL-instans finns i [Loggar i Azure Database for PostgreSQL.](https://docs.microsoft.com/sv-se/azure/postgresql/concepts-server-logs)
- **Google Cloud:** Mer information om hur du visar och frågar loggar för din PostgreSQL-instans finns i [Cloud SQL-loggning](https://cloud.google.com/sql/docs/postgres/logging).
- **Fristående PostgreSQL-instans:** Mer information om hur du konfigurerar loggning för din fristående PostgreSQL-instans finns i [Felrapportering och loggning](https://www.postgresql.org/docs/12/runtime-config-logging.html).

## Nästa steg

- Du kan använda något av följande för att skapa en PostgreSQL-databasinstans:
    
    - [Skapa en PostgreSQL-databasinstans på AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_RDS.htm)
    - [Skapa en Azure Database PostgreSQL-instans på Azure](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_Azure.htm)
    - [Skapa en PostgreSQL-instans på Google Cloud](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_gcp.htm)
    - [Skapa en PostgreSQL-databas som en fristående installation](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_configure_standalone.htm)
- [Installera Tableau Server med extern PostgreSQL-lagringsplats](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_new_install.htm)
- [Konfigurera om Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_reconfigure.htm)
    
    - Migrera från lokalt till externt
    - Migrera från externt till lokalt

## Andra artiklar i det här avsnittet