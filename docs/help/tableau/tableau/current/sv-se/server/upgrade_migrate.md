---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa892acbe7e413c79ab60788f7c0d686edbcdd06413228cb5e77c34ba5a20d13
title: Migrera till ny maskinvara
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/sv-se/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a01c18bd19028fbd06582ce495b85f88b853a2c8d1bb49edef850ac92335b0f3
description: Migrate Tableau Server to new hardware.
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera till ny maskinvara

Använd följande procedur för att migrera Tableau Server från en dator till en annan. Du kan behöva göra detta när du uppgraderar datormaskinvaran som Tableau körs på.

I dessa steg beskrivs hur du flyttar Tableau Server-data från din produktionsdator till en ny dator där Tableau Server är installerat. Innan du börjar måste du kontrollera att du har följt stegen i [Förbereda för uppgradering](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare.htm), inklusive att skapa en säkerhetskopia och samla in resurser som kräver manuella åtgärder. Du hittar mer information i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server/sv-se/backup_restore.htm). Du behöver dessa för att återställa data och konfiguration för Tableau Server.

Du kan endast återställa från en säkerhetskopia som har samma typ av identitetsregister som servern som körs. En säkerhetskopia från en server som använder lokal autentisering kan till exempel återställas till en Tableau-server som har initierats med lokal autentisering. En säkerhetskopia från en server som använder Active Directory-autentisering kan dock inte återställas till en server som har initierats med lokal autentisering.

**Obs!** Den här åtgärden inkluderar steg som du kan behöva utföra med TSM-kommandoraden. För att använda TSM CLI behöver du administratörsåtkomst till kommandoraden på en av noderna i installationen och inloggningsuppgifter som administratör för TSM för att köra TSM-kommandon.

1. Inaktivera produktnyckeln på din ursprungliga installation av Tableau Server. Detta är nödvändigt för aktivera produktnyckeln på den nya datorn. Mer information finns i ”Aktivera produktnyckeln för Tableau Server” nedan.
2. Installera Tableau Server på den nya datorn, aktivera din licens, konfigurera startinställningarna och skapa din administratörsanvändare. Mer information finns i [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server/sv-se/install_config_top.htm).
3. Kopiera din _.tsbak_\-säkerhetskopieringsfil till den mapp som anges av variabeln `basefilepath.backuprestore`. Som standard är detta: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Obs!** Du kan ändra platsen för säkerhetskopieringsfilen. Du hittar mer information i [Sökvägar för tsm](https://help.tableau.com/current/server/sv-se/cli_default_filepaths_tsm.htm).
4. Stoppa sedan Tableau Server:
    
    `tsm stop`
5. Återställ dina produktionsdata i din nya Tableau Server-installation med `[tsm maintenance restore](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#tsm3)`\-kommandot:
    
    `tsm maintenance restore -f <filename>`
    
    Där `<filename>` är namnet på den _.tsbak_\-fil som du kopierade i steg 3.
    
    Mer information om hur du återställer Tableau Server-data finns i [Återställa från en säkerhetskopia](https://help.tableau.com/current/server/sv-se/db_restore.htm).
6. Starta servern:
    
    `tsm start`
7. **Endast distribuerade installationer**: Installera Tableau Server på de nya datorer som du vill lägga till i ditt nya Tableau Server-kluster. Läs mer i [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server/sv-se/install_additional_nodes.htm) och följ stegen.
8. Om du inte har inaktiverat produktnyckeln på den gamla datorn gör du det när har testat den nya Tableau Server-installationen och bekräftat att den är klar för produktion. Mer information finns i ”Aktivera produktnyckeln för Tableau Server” nedan.
    
    **Obs!** Om du inte har någon Internetanslutning uppmanas du att skapa en offline-aktiveringsfil så att du kan slutföra inaktiveringsprocessen. Steg finns i [Aktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/activate_off.htm).

## Aktivering av produktnyckel för Tableau Server

Du kan aktivera samma produktnyckel för Tableau Server upp till tre gånger. Detta gör det möjligt för dig att testa Tableau Server (t.ex. i begränsat läge eller QA-miljöer), liksom att använda Tableau i produktionen. För att få ut så mycket som möjligt av dina aktiveringar bör du inaktivera din produktnyckel när du tar bort Tableau Server från en dator, såvida du inte kommer att installera om Tableau på samma dator. Genom att göra detta kan du använda aktiveringen på en annan dator. Om du exempelvis flyttar Tableau Server från en dator eller virtuell dator till en annan inaktiverar du produktnyckeln och tar sedan bort Tableau från den ursprungliga datorn. När du installerar Tableau på den nya datorn kan du aktivera nyckeln där utan att det orsakar någon konflikt. Om du använder rollbaserad licensiering ska du se till att aktivera en Creator- eller Explorer-nyckel, annars kan du förlora administratörsbehörighet till Tableau. Om du tar bort Tableau Server för att installera om den på samma dator behöver du inte inaktivera nyckeln. Tableau kommer att använda nyckeln när den installeras om. Om du till exempel skulle flytta Tableau från en enhet på en dator till en annan enhet på samma dator. Information om hur du inaktiverar en produktnyckel finns i [tsm licenses deactivate](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMDeactivate).