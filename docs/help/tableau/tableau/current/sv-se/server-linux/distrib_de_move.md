---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d23b9ffb690878e0acd2932f82d631033e0fbccef1a4f12818234257de97a6e
title: Flytta fillagringsprocessen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/distrib_de_move.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/distrib_de_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5855a98d7b9624f574d91ef108d3a0880d59aa58a7ef0a1975c5248cc8cde2c3
description: Add, decommission, or move the File Store process across Tableau Server nodes.
---
[Hoppa till huvudinnehåll](#main-content)

# Flytta fillagringsprocessen

I det här avsnittet beskrivs processen Fillagring när den har konfigurerats att köras lokalt i Tableau Server. Observera dock att Fillagring kan köras både lokalt och externt med Tableau Server. Mer information om extern fillagring med Tableau Server finns i [Extern fillagring på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_external_filestore_storage.htm).

Du kan inte ta bort en instans av Fillagring om det är den enda instansen på servern. Du kan inte köra Tableau Server utan minst en instans av Fillagring. Det här innebär att om du behöver flytta Fillagring, eller om du tar bort en servernod som är värd för den enda instansen av Fillagring, måste du först flytta Fillagring till en annan nod.

Att flytta Fillagring är en tvåstegsprocess:

- Lägga till en andra instans av Fillagring (om det inte finns en andra instans).
- Inaktivera och ta bort den ursprungliga instansen av Fillagring.

I den här artikeln förutsätter vi att Tableau Server är installerat på en ursprunglig nod och att det finns minst en ytterligare nod. Mer information om hur du lägger till noder i Tableau Server finns i [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm).

### Lägga till en andra instans av Fillagring

Den här proceduren förutsätter att du har lagt till en ytterligare nod. Mer information om hur du lägger till noder i Tableau Server finns i [Installera och konfigurera ytterligare noder](https://help.tableau.com/current/server-linux/sv-se/install_additional_nodes.htm).

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
    
    Du hittar mer information i [Logga in på webbgränssnittet för Tableau Services Manager](https://help.tableau.com/current/server-linux/sv-se/sign_in_tsm.htm).
2. Klicka på fliken Konfiguration.
3. Välj Fillagring för noden du vill lägga till en instans av Fillagring på.
    
    Om du lägger till Fillagring på en nod läggs även en instans av datamotorn till, om det inte redan finns en på noden.
4. Klicka på Väntande ändringar längst upp på sidan:
    
    ![Ett Tableau Server Manager-verktygsfält som indikerar att det finns väntande ändringar.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-ui-pending-changes-btn.png)
    
    Listan Väntande ändringar visas.
    
    En varning för samordningstjänstensemble visas eftersom du konfigurerar ett kluster med tre noder. Du kan fortsätta. Du driftsätter en samordningstjänstensemble i ett senare steg.
5. Klicka på Tillämpa ändringarna och starta om och sedan på Bekräfta för att bekräfta omstarten av Tableau Server.

### Inaktivera och ta bort en instans av Fillagring

1. Kontrollera att alla processer är aktiva på fliken Status i TSM.
2. Klicka på fliken Konfiguration.
3. Avmarkera rutan Fillagring för noden som du tar bort Fillagring från.
    
    Då genereras en varning om att inaktivera Fillagring innan du tar bort den. Du kan inte ta bort en instans av Fillagring om den inte har inaktiverats först. Klicka på OK för att inaktivera och ta bort Fillagring. Datamotorn tas också bort om inte en instans av en av dessa processer är installerad på noden: VizQL Server, Programserver (Vizportal), Dataserver eller Bakgrundsprocessor.
4. Om du tar bort Fillagring från en nod som också har TSM-administrationsstyrenheten (vanligtvis den initiala noden) visas en varning om att serverns säkerhetskopieringsprestanda kommer att påverkas.
    
    Klicka på Fortsätt för att inaktivera Fillagring.
5. Klicka på fliken Status för att se status för inaktiveringen. När instans av Fillagring är märkt som ”Redo för borttagning” kan du fortsätta.
    
    ![Ett meddelande om att fillagringen är redo för borttagning.](/tableau/current/sv-se/server-linux/sv-se/Img/tsm-file-store-ready-for-removal.png)
6. Klicka på Väntande ändringar längst upp på sidan.
    
    Obs! En varning om samordningstjänstensemble visas om du konfigurerar ett kluster med tre eller fem noder. Du kan fortsätta att tillämpa väntande ändringar och driftsätta en samordningstjänstensemble i ett separat steg. Mer information om hur du driftsätter en samordningstjänstensemble finns i [Driftsätta en ensemble för samordningstjänst](https://help.tableau.com/current/server-linux/sv-se/distrib_ha_zk.htm).
7. Klicka på Tillämpa ändringarna och starta om och sedan på Bekräfta för att bekräfta omstarten av Tableau Server.

### Lägga till en andra instans av Fillagring

1. Skapa en komplett säkerhetskopia av Tableau Server. Mer information finns i [Säkerhetskopiera Tableau Server-data](https://help.tableau.com/current/server-linux/sv-se/db_backup.htm).
2. Lägg till Fillagring på en andra nod.
    
    `tsm topology set-process -n <nodeID> -pr filestore -c 1`
    
    Fillagring läggs till automatiskt. Datamotor läggs också till om den inte redan finns på noden.
    
    Tillämpa konfigurationsändringarna.
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).
3. Kontrollera statusen för den nya instansen av Fillagring.
    
    `tsm status -v`
    
    Vänta tills den nya instansen av Fillagring synkroniseras med instansen av Fillagring på den första noden. När synkroniseringen är klar har den nya instansen av Fillagring statusen ”körs” istället för ”synkroniserar”.

### Inaktivera och ta bort en instans av Fillagring

När du har en andra instans av Fillagring installerad och synkroniserad kan du inaktivera och ta bort den ursprungliga instansen. Du måste inaktivera den ursprungliga instansen innan du tar bort den. Då garanteras att alla unika filer på fillagringsnoden dupliceras till en annan fillagringsnod.

1. Inaktivera den ursprungliga instansen av Fillagring:
    
    `[tsm topology filestore decommission](https://help.tableau.com/current/server-linux/sv-se/cli_topology_tsm.htm#TSMDecommission) -n <nodeID> --override`
2. När inaktiveringskommandot har slutförts tar du bort Fillagring från noden genom att tillämpa de väntande konfigurationsändringarna. Fillagring tas bort automatiskt. Datamotorn tas också bort om inte en instans av en av dessa processer är installerad på noden: VizQL Server, Programserver (Vizportal), Dataserver eller Bakgrundsprocessor.
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server-linux/sv-se/cli_pending-changes.htm#pending-changes-apply).