---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c406880d55aa3c1fbbc0077fde5144fe694421f2e7a5b610cfee2178ea2552fd
title: Flytta Tableau Server till en annan enhet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37b39cd904b413a897b77fb71486cff78269f29a980d44f16bfd41700b5631ae
description: Move Tableau Server to another drive on Windows.
---
[Hoppa till huvudinnehåll](#main-content)

# Flytta Tableau Server till en annan enhet

Som standard installeras Tableau Server i Windows på systemenheten (vanligtvis C:\\). Det innebär att alla program- och datafiler installeras på den enheten. Om du behöver flytta Tableau Server till en annan enhet (om en ny policy till exempel kräver att du inte har programdata på din systemenhet, eller om du börjar få slut på minne på den ursprungliga enheten) så kan du göra detta genom att följa proceduren nedan. Stegen är menade som ett exempel på hur du flyttar Tableau Server från en enhet till en annan på samma dator och de kanske inte exakt motsvarar din installation och konfiguration. Anvisningar om hur du flyttar Tableau Server till en ny dator finns i [Migrera till ny maskinvara](https://help.tableau.com/current/server/sv-se/upgrade_migrate.htm).

## Innan du börjar

Innan du börjar, se till att du:

- Har en aktuell säkerhetskopia av dina data och resurser från din befintliga installation samt som en inställningsexport. Du behöver dessa för att återställa din installation av Tableau Server på den nya enheten. Informationen om hur du skapar en säkerhetskopia finns i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server/sv-se/backup_restore.htm).
    
    Du kan endast återställa från en säkerhetskopia som har samma typ av identitetsregister som servern som körs. En säkerhetskopia från en server som använder lokal autentisering kan till exempel återställas till en Tableau-server som har initierats med lokal autentisering. En säkerhetskopia från en server som använder Active Directory-autentisering kan dock inte återställas till en server som har initierats med lokal autentisering.
- Har administratörsbehörigheter till Tableau Server\-datorn. Det är där du kommer att arbeta och du behöver vara inloggad på datorn som administratör.
- Har en kopia av installationsprogrammet för den version av Tableau Server som du flyttar. Du behöver det för att installera Tableau Server på den nya enheten.
- Vet vilka autentiseringsmetoder din nuvarande installation använder sig av. Om Tableau Server till exempel konfigurerats för SSL, SAML eller Kerberos så behöver du säkerhstskopiera den relaterade certifikat- eller keytab-filen separat och därefter kopiera tillbaka dem till den nya enheten efter att du ominstallerat Tableau Server.
- Känn till och förstå alla initiala nodinställningar och konfigurationer i din nuvarande installation.

När du är redo att flytta Tableau Server till en annan enhet och har säkerhetskopierat dina data och alla tillgångar samt sparat dessa filer på en säker plats på en annan dator:

1. Öppna en kommandotolk som administratör på den ursprungliga Tableau Server\-datorn.
2. Ändra till katalogen scripts (Som standard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) och kör skriptet obliterate för att ta bort Tableau Server fullständigt från datorn:
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Starta om datorn.
4. Installera Tableau Server på den nya enheten. Det gör du genom att starta installationsprogrammet. Information finns i [Installera TSM](https://help.tableau.com/current/server/sv-se/setup.htm).
5. Aktivera och registrera Tableau Server. Se [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server/sv-se/activate.htm).
    
    I slutet av installationsprocessen öppnas ett webbläsarfönster och du ombes skapa en inledande administratörsanvändare. Stäng detta utan att skapa användaren.
6. Konfigurera initiala nodinställningar. Se [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server/sv-se/config_general.htm).
7. Kopiera din _.tsbak_\-säkerhetskopieringsfil till den mapp som anges av variabeln `basefilepath.backuprestore`. Den är som standard: `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Obs!** Du kan ändra platsen för säkerhetskopieringsfilen. Du hittar mer information i [Sökvägar för tsm](https://help.tableau.com/current/server/sv-se/cli_default_filepaths_tsm.htm).
8. Öppna en kommandotolk som administratör.
9. Stoppa Tableau Server:
    
    `tsm stop`
10. Återställ datasäkerhetskopian och tillgångarna för Tableau Server som du sparade tidigare. Detta inkluderar återställningen av din databas och alla resurser som behöver återställas manuellt samt importen av inställningarna du exporterade från den ursprungliga installationen.
    
    Information finns i [Återställer kärnfunktionaliteten i Tableau Server](https://help.tableau.com/current/server/sv-se/backup_restore.htm#Restorin).
11. Starta Tableau Server:
    
    tsm start

## Aktivering av produktnyckel för Tableau Server

Du kan aktivera samma produktnyckel för Tableau Server upp till tre gånger. Detta gör det möjligt för dig att testa Tableau Server (t.ex. i begränsat läge eller QA-miljöer), liksom att använda Tableau i produktionen. För att få ut så mycket som möjligt av dina aktiveringar bör du inaktivera din produktnyckel när du tar bort Tableau Server från en dator, såvida du inte kommer att installera om Tableau på samma dator. Genom att göra detta kan du använda aktiveringen på en annan dator. Om du exempelvis flyttar Tableau Server från en dator eller virtuell dator till en annan inaktiverar du produktnyckeln och tar sedan bort Tableau från den ursprungliga datorn. När du installerar Tableau på den nya datorn kan du aktivera nyckeln där utan att det orsakar någon konflikt. Om du använder rollbaserad licensiering ska du se till att aktivera en Creator- eller Explorer-nyckel, annars kan du förlora administratörsbehörighet till Tableau. Om du tar bort Tableau Server för att installera om den på samma dator behöver du inte inaktivera nyckeln. Tableau kommer att använda nyckeln när den installeras om. Om du till exempel skulle flytta Tableau från en enhet på en dator till en annan enhet på samma dator. Information om hur du inaktiverar en produktnyckel finns i [tsm licenses deactivate](https://help.tableau.com/current/server/sv-se/cli_licenses_tsm.htm#TSMDeactivate).

När du tar bort Tableau Server med skriptet obliterate så har du alternativet att skriptet inaktiverar och tar bort produktnyckelsinformation för Tableau genom att använda växeln `-l`. Det inaktiverar och tar bort alla licensinformation för Tableau, inklusive Tableau Desktop om du har det installerat. Om du vet att du vill inaktivera nyckeln så rekommenderar vi att du inaktiverar nyckeln _innan_ du kör skriptet. Du hittar mer information i [Ta bort Tableau Server från datorn](https://help.tableau.com/current/server/sv-se/remove_tableau.htm).