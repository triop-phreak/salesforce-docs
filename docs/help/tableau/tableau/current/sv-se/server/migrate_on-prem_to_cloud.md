---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 055f0187589d599bc0fa50d571c7276ea7707970d0e3ed864a0cc206bf9a51b9
title: Migrera Tableau Server från en lokal dator till en virtuell dator i molnet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/migrate_on-prem_to_cloud.md
canonical_url: https://help.tableau.com/current/server/sv-se/migrate_on-prem_to_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53967577b889dbb64cecfbf82bfbe8db07d6a680b83cc79a40e02961c6014e7c
description: Migrate Tableau Server from an on-premises computer to a VM in the cloud.
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera Tableau Server från en lokal dator till en virtuell dator i molnet

Du kan migrera Tableau Server från en dator i ditt datacenter till en virtuell dator (VM) i molnet. Som en del av denna migrering måste du flytta olika Tableau Server\-data- och konfigurationsinställningar från din lokala dator till en virtuell dator i molnet där Tableau Server är installerat.

**Obs!** Den här åtgärden inkluderar steg som du kan behöva utföra med TSM-kommandoraden. För att använda TSM CLI behöver du administratörsåtkomst till kommandoraden på en av noderna i installationen och inloggningsuppgifter som administratör för TSM för att köra TSM-kommandon.

### Förutsättningar

Innan du migrerar Tableau Server från en lokal dator till en virtuell dator i molnet, se till att gå igenom följande förutsättningar:

- Ha ett konto och en miljö inställd på din molnleverantör. Mer information finns i:
    - [Installera Tableau Server på Amazon Web Services](https://help.tableau.com/current/server/sv-se/ts_aws_welcome.htm)
    - [Installera Tableau Server på Google Cloud Platform](https://help.tableau.com/current/server/sv-se/ts_gcp_welcome.htm)
    - [Installera Tableau Server på Microsoft Azure](https://help.tableau.com/current/server/sv-se/ts_azure_welcome.htm)
    - [Installera Tableau Server på Alibaba Cloud](https://help.tableau.com/current/server/sv-se/ts_alibaba_welcome.htm)
- Läs [Förbereda för uppgradering](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare.htm) och [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/current/server/sv-se/db_backup.htm) för att förbereda migreringen.

### För att migrera Tableau Server till en virtuell dator i molnet

1. Se till att det inte finns några bakgrundsuppgifter som körs, som extraktion av uppdateringar, arbetsbokspublicering, osv. När Tableau Server är inaktivt, notera alla datakällans anslutningstyper som används så att du kan installera lämpliga drivrutiner på det nya Tableau Server i den virtuella datorn i molnet.
2. Stoppa Tableau Server. Skriv följande i en kommandotolk:
    
    [`tsm stop`](https://help.tableau.com/current/server/sv-se/cli_stop_tsm.htm)
3. Efter att Tableau Server har stoppats, gör en fullständig säkerhetskopiering, genom att följa stegen i [Förbereda för uppgradering](https://help.tableau.com/current/server/sv-se/server-upgrade-prepare.htm) och [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/current/server/sv-se/db_backup.htm). Säkerhetskopieringen är vad du kommer att använda för att återställa dina Tableau Server\-data. Du använder denna säkerhetskopia för att återställa dina Tableau Server\-data på den virtuella datorn i molnet.
4. Flytta bort säkerhetskopian från servern och förvara säkerhetskopian på ett säkert sätt. Du kan till exempel lagra din säkerhetskopia i molnlagring som Amazon S3, Google Drive, osv.
5. Om du använder SSL på den lokala servern ska du göra en kopia av SSL-mappen. Var noga med att observera eventuella säkerhetsregler, till exempel brandväggsregler, portar, osv. för att undvika kommunikationsproblem mellan olika delar av din infrastruktur och din nya Tableau Server på den virtuella datorn i molnet.
6. Ta bort alla DNS-poster med hjälp av den lokala IP-adressen Tableau Server, så att du kan tilldela dem till Tableau Server på den virtuella datorn i molnet.
7. Starta en virtuell dator i molnet som uppfyller Tableau Server\-rekommendationerna.
8. Installera Tableau Server på den virtuella datorn i molnet. Mer information finns i:
    - [Installera Tableau Server på Amazon Web Services](https://help.tableau.com/current/server/sv-se/ts_aws_welcome.htm)
    - [Installera Tableau Server på Google Cloud Platform](https://help.tableau.com/current/server/sv-se/ts_gcp_welcome.htm)
    - [Installera Tableau Server på Microsoft Azure](https://help.tableau.com/current/server/sv-se/ts_azure_welcome.htm)
    - [Installera Tableau Server på Alibaba Cloud](https://help.tableau.com/current/server/sv-se/ts_alibaba_welcome.htm)
9. När installationen är klar, kopiera alla SSL-filer till Tableau Server på den virtuella datorn i molnet, och återställ säkerhetskopieringen på din nya server.
10. Konfigurera Tableau Server på den virtuella datorn i molnet och installera alla SSH och portrelaterade saker.
    
    **Obs!** Om du ändrar databasens IP-adress/port kan du behöva uppdatera all anslutningsinformation.
11. Kopiera din _.tsbak_\-säkerhetskopieringsfil till den mapp som anges av variabeln `basefilepath.backuprestore`. Som standard är detta: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Obs!** Du kan ändra platsen för säkerhetskopieringsfilen. Du hittar mer information i [Sökvägar för tsm](https://help.tableau.com/current/server/sv-se/cli_default_filepaths_tsm.htm).
12. Därefter stoppar du Tableau Server. Skriv följande i en kommandotolk:
    
    [`tsm stop`](https://help.tableau.com/current/server/sv-se/cli_stop_tsm.htm)
13. Återställ dina produktionsdata utan konfigurationsinformation till din nya Tableau Server\-installation. Skriv följande i en kommandotolk:
    
    `[tsm maintenance restore](https://help.tableau.com/current/server/sv-se/cli_maintenance_tsm.htm#tsm3) -f <filename>`
    
    Där `<filename>` är namnet på den _.tsbak_\-fil som du kopierade i steg 11.
    
    Mer information om hur du återställer Tableau Server\-data finns i [Återställa från en säkerhetskopia](https://help.tableau.com/current/server/sv-se/db_restore.htm).
14. Starta servern. Skriv följande i en kommandotolk:
    
    [`tsm start`](https://help.tableau.com/current/server/sv-se/cli_start_tsm.htm)
15. **Endast distribuerade installationer**: Installera Tableau Server på de nya virtuella datorerna som du vill lägga till i ditt nya Tableau Server-kluster i molnet. Mer information finns i:
    - [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server/sv-se/install_additional_nodes.htm)
    - [Självdriftsätta Tableau Server på AWS i en distribuerad miljö](https://help.tableau.com/current/server/sv-se/ts_aws_multiple_server.htm)
    - [Självdriftsätt Tableau Server på Google Cloud-plattformen i en distribuerad miljö](https://help.tableau.com/current/server/sv-se/ts_gcp_multiple_server.htm)
    - [Självdriftsätt Tableau Server i Microsoft Azure i en distribuerad miljö](https://help.tableau.com/current/server/sv-se/ts_azure_multiple_server.htm)
    - [Självdriftsätt Tableau Server i Alibaba-molnet i en distribuerad miljö](https://help.tableau.com/current/server/sv-se/ts_alibaba_multiple_server.htm)
16. Testa ditt Tableau Server på din virtuella dator i molnet för att säkerställa att det fungerar som förväntat. Om ditt Tableau Server fungerar bra i molnet kan du inaktivera din lokala Tableau Server\-produktnyckel och använda samma produktnyckel för att aktivera ditt Tableau Server på den virtuella datorn i molnet.
    
    **Obs!** Om du inte har någon Internetanslutning uppmanas du att skapa en offline-aktiveringsfil så att du kan slutföra inaktiveringsprocessen. Mer information finns i [Inaktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/deactivate_off.htm).
17. Samma Tableau Server\-produktnyckel kan aktiveras tre gånger: en gång för en produktionsmiljö, en gång för en testmiljö och en gång för en QA-miljö. När du har testat din nya Tableau Server\-installation och bekräftat att den är klar för produktion måste du inaktivera din tidigare produktionsversion av Tableau Server, och sedan avinstallera den. För att inaktivera den tidigare versionen, se [tsm licenses deactivate](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMDeactivate).
    
    **Obs!** Om du inte har någon Internetanslutning uppmanas du att skapa en offline-aktiveringsfil så att du kan slutföra inaktiveringsprocessen. Se stegen i [Inaktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/deactivate_off.htm).