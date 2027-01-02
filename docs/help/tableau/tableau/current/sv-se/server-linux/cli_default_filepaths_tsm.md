---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e6403c1dc14ff0a31d31fe95ce1595ad422bcbf206ccedfca36e7fbdde87b1a
title: Sökvägar för tsm
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/cli_default_filepaths_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/cli_default_filepaths_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 915b627824c92a7e2a46e3859d7fdd0309cc15566db8db6e04955acb29b0743c
description: View and change the default file path locations tsm commands use for backups and other files.
---
[Hoppa till huvudinnehåll](#main-content)

# Sökvägar för tsm

Vissa tsm-kommandon läser filer från eller skriver filer till standardplatser. Dessa standardplatser bestäms av `basefilepath`\-konfigurationsnycklar som definieras för varje kommando. Du kan använda tsm för att visa nycklarnas aktuella värde och för att ändra platserna.

## Standardplatser för filer

Under processerna `tsm maintenance backup`, `restore`, och `ziplogs` samt processerna `tsm sites export` och `sites import` använder Tableau Server standardplatser för de filer som skapas eller används av dessa kommandon.

Se [Användning av diskutrymme för säkerhetskopiering](https://help.tableau.com/current/server-linux/sv-se/db_backup.htm#BackupDiskSpaceReqs) för mer information om krav på diskutrymme för säkerhetskopiering av Tableau Server.

Som standard:

- kommandon för tsm-underhåll:
    
    - **backup** – `.tsbak`\-filen för säkerhetskopiering skapas på en tillfällig plats i datakatalogen på den första noden och sparas sedan i:
        
        `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
        
        - **backup** – tillfällig mellanlagringsplats. `.tsbak`\-filen för säkerhetskopiering skapas på en tillfällig plats i datakatalogen på den första noden.
            
            Från och med version 2026.2.0 kan du ange en alternativ tillfällig plats där säkerhetskopian skapas. Detta kan vara användbart om säkerhetskopian är stor eller om du har begränsat utrymme på den första noden. Mer information finns i [backuprestore.use\_custom\_staging\_dir.enabled](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#backuprestore_staging).
    - **återställ** – Återställningsprocessen återställer en säkerhetskopiad fil från:
        
        `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
    - **ziplogs** – Ziplogs-filen genereras i:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/log-archives`
- tsm sites
    
    - **export** – Export-.zip-filen genereras till följande katalog:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`
    - **import** – Under importprocessen letar Tableau Server efter filer i:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`

## Hämta befintlig filsökväg

Du kan se den aktuella filsökvägen för ett specifikt kommando med hjälp av `tsm configuration get`:

- För tsm maintenance-kommandon:
    
    - backup och restore:
        
        `tsm configuration get -k basefilepath.backuprestore`
    - ziplogs:
        
        `tsm configuration get -k basefilepath.log_archive`
- För tsm sites-kommandon:
    
    - export
        
        `tsm configuration get -k basefilepath.site_export.exports`
    - import
        
        `tsm configuration get -k basefilepath.site_import.exports`

## Ändra aktuella basefilepath-platser

Du kan ändra vissa platser som används av TSM för filåtgärder med kommandot `tsm configuration set` för att uppdatera `basefilepath`\-variablerna. Mer information om specifika grundsökvägar för filer finns i [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm).

När en `basefilepath`\-variabel ändras innebär det inte att befintliga filer flyttas från den ursprungliga katalogen till den nya katalogen. Om du vill att befintliga säkerhetskopierings-, återställnings- eller loggfiler, eller webbplatsexport- eller importfiler ska finnas i den nya katalogen du anger måste du flytta dem manuellt. Du är ansvarig för att skapa den nya platsen och för att konfigurera rätt behörigheter för att tillåta tsm åtkomst till de filer som kommer att placeras där, och till katalogstrukturen som innehåller dessa filer. Du hittar mer information om behörigheter och tsm i [Filer och behörigheter i TSM](https://help.tableau.com/current/server-linux/sv-se/file_permissions_tsm.htm). Om du ändrar den grundläggande filsökvägen för säkerhetskopiering/återställning av bör du köra kommandot [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath) (tillgängligt i version 2022.1 och senare) för att verifiera att behörigheterna har konfigurerats korrekt.

Kommandot `tsm maintenance backup` använder en tillfällig mellanlagringsplats i datakatalogen för filåtgärder (sammanställning, extrahering) innan säkerhetskopian sparas på den plats som anges av variabeln `basefilepath.backuprestore` . Från och med version 2026.2.0 gäller att om du konfigurerar TSM att använda den plats som anges i `basefilepath.backuprestore` så sammanställs säkerhetskopian i tillfälliga underkataloger på den plats som anges i `basefilepath.backuprestore`. Om du ändrar den grundläggande filsökvägen (basefilepath) i versioner som är äldre än 2026.2.0 påverkar det inte var kommandot `tsm maintenance backup` sammanställer säkerhetskopieringsfilen.

- För tsm maintenance-kommandon:
    
    - `backup` och `restore`
        
        Om du vill ändra den katalog som används av kommandona `backup` och `restore` kör du följande kommando:
        
        `tsm configuration set -k basefilepath.backuprestore -v "/new/directory/path"`
    - mellanlagringsplats för `backup`
        
        **Obs!** Möjligheten att ändra mellanlagringsplats finns från och med version 2026.2.0.
        
        Om du vill ändra den tillfälliga mellanlagringsplats som används av `backup` till underkataloger på platsen `basefilepath.backuprestore` kör du följande kommando:
        
        `tsm configuration set -k backuprestore.use_custom_staging_dir.enabled -v true`
        
        När det är inställt på `true` använder kommandot `backup` tillfälliga kataloger på den plats som anges av värdet `basefilepath.backuprestore`.
    - Så här ändrar du ziplogs-katalogen:
        
        `tsm configuration set -k basefilepath.log_archive -v "/new/directory/path"`
- För tsm sites-kommandon:
    
    - Så här ändrar du exportkatalogen för webbplatser:
        
        `tsm configuration set -k basefilepath.site_export.exports -v "/new/directory/path"`
    - Så här ändrar du importkatalogen för webbplatser:
        
        `tsm configuration set -k basefilepath.site_import.exports -v "/new/directory/path"`

När du har ändrat en standardfilsökväg måste du göra följande:

1. Använd väntande ändringar:
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).
2. Stoppa Tableau Server:
    
    `tsm stop`
3. Starta om TSM-styrenheten (som _tableau_\-systemkonto):
    
    `sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`
4. Vänta till styrenheten har startat om. Det kan ta flera minuter. Du kan bekräfta att styrenheten har startat om med det här kommandot:
    
    `tsm status -v`
    
    När du kan köra det kommandot och Tableau Server Administration Controller visas som ”igång” har styrenheten startat om.
5. Starta Tableau Server:
    
    `tsm start`