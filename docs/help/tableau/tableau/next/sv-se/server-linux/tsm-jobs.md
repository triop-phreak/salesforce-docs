---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 243288b0a70ea3f3f2af8a64bade9063445c4c339525ac98d2c51fccafdf3569
title: Tableau Services Manager-jobb
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e52d79277439cb5c75dadc846b7666d5c59d49c7003200f9fdf4f96953c0d318
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Services Manager-jobb

TSM-jobb är administrativa uppgifter som underlättar konfigureringen och underhållet av Tableau Server. De här jobben körs i Tableau Services Manager.

Här följer några av de huvudsakliga TSM-jobben:

- **Rensning**: Det här jobbet skapas när rensningskommandot tillämpas i Tableau Server. Med rensningskommandot tar du bort gamla loggfiler och temporära filer. Mer information om rensning av TSM-kommandoradsgränssnittet finns i [tsm maintenance](https://help.tableau.com/v0.0/server-linux/sv-se/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Driftsättningar**: Det här jobbet skapas för att kunna tillämpa valfri konfigurationsuppdatering som utförs i Tableau Server. Det kan initieras antingen via TSM-webbgränssnittet eller TSM CLI. Mer information om TSM-kommandoradsgränssnittet finns i [tsm pending-changes](https://help.tableau.com/v0.0/server-linux/sv-se/cli_pending-changes.htm). Här följer några exempel på konfigurationsuppdateringar: aktivera SSL, aktivera Kör som användare och ändringar i servertopologi.
    
    Jobbet kan ta längre tid än det tidigare om det innehåller fler topologiändringar och hur pass komplexa de är. Om den tidigare ändringen till exempel var relaterad till het topologi och den nuvarande inte är det, kan jobbet ta längre tid än det tidigare.
- **Skapa säkerhetskopia**: Det här jobbet skapas när säkerhetskopieringskommandot tillämpas i Tableau Server. Med säkerhetskopieringskommandot skapas en säkerhetskopieringsfil av Tableau-data (data i Fillagring och på lagringsplatsen). Mer information om säkerhetskopiering av TSM-kommandoradsgränssnittet finns i [tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/sv-se/cli_maintenance_tsm.htm#tsm).
    
    Hur lång tid säkerhetskopieringen tar beroende på hur mycket data som ska säkerhetskopieras. Om antalet data är större än tidigare säkerhetskopiering tar det därmed längre tid att slutföra.
- **Initiera Tableau Server**: Med det här jobbet initieras Tableau Server under installationsprocessen. Mer information om TSM-kommandoradsgränssnittet finns i [tsm initialize](https://help.tableau.com/v0.0/server-linux/sv-se/cli_initialize_tsm.htm)
- **Återställa**: Det här jobbet skapas när återställningskommandot tillämpas i Tableau Server. Med återställningskommandot återställs Tableau Server-data från säkerhetskopian. Mer information om återställning av TSM-kommandoradsgränssnittet finns i [tsm maintenance](https://help.tableau.com/v0.0/server-linux/sv-se/cli_maintenance_tsm.htm#tsm-maintenance-restore). Hur lång tid det tar för att slutföra återställningsjobbet beror på storleken på säkerhetskopian. Om den är större än de tidigare kommer återställningsjobbet alltså att ta längre tid att slutföra.
- **Starta server**: Jobbet skapas och startar alla stoppade Tableau Server-processer. Det kan initieras antingen via TSM-webbgränssnittet eller TSM CLI. Mer information om TSM-kommandoradsgränssnittet finns i [tsm start](https://help.tableau.com/v0.0/server-linux/sv-se/cli_start_tsm.htm).
- **Stoppa server**: Jobbet skapas och stoppar alla Tableau Server-processer som körs. Det kan initieras antingen via TSM-webbgränssnittet eller TSM CLI. Mer information om TSM-kommandoradsgränssnittet finns i [tsm stop](https://help.tableau.com/v0.0/server-linux/sv-se/cli_stop_tsm.htm).

## Avsluta tsm-jobb

Jobben går att avsluta antingen via TSM-webbgränssnittet eller TSM kommandoradsgränssnittet. Mer information om TSM-kommandoradsgränssnittet finns i [Avbryta TSM-jobb](https://help.tableau.com/v0.0/server-linux/sv-se/tsm-jobs-cancel.htm).

## Andra artiklar i det här avsnittet