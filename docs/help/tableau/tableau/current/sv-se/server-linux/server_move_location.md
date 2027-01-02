---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9977c6638e0393867c26cb6386c29f024428399d7cd2840f0466d3bf26672771
title: Flytta Tableau Server till en annan enhet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70238099aed888b7d7052cf099914e8b46a7602532cb39170f82d5167fb3d0f3
description: Move Tableau Server to another drive on Windows.
---
[Hoppa till huvudinnehåll](#main-content)

# Flytta Tableau Server till en annan enhet

Om du behöver flytta Tableau Server till en annan enhet (om en ny policy till exempel kräver att du inte har programdata på din systemenhet, eller om du börjar få slut på minne på den ursprungliga enheten) så kan du göra detta genom att följa proceduren nedan. Stegen är menade som ett exempel på hur du flyttar Tableau Server från en enhet till en annan på samma dator och de kanske inte exakt motsvarar din installation och konfiguration. Anvisningar om hur du flyttar Tableau Server till en ny dator finns i [Migrera till ny maskinvara](https://help.tableau.com/current/server-linux/sv-se/upgrade_migrate.htm).

## Innan du börjar

Innan du börjar, se till att du:

- Har en aktuell säkerhetskopia av dina data och resurser från din befintliga installation samt som en inställningsexport. Du behöver dessa för att återställa din installation av Tableau Server på den nya enheten. Informationen om hur du skapar en säkerhetskopia finns i [Utför en fullständig säkerhetskopiering och återställning av Tableau Server.](https://help.tableau.com/current/server-linux/sv-se/backup_restore.htm).
    
    Du kan endast återställa från en säkerhetskopia som har samma typ av identitetsregister som servern som körs. En säkerhetskopia från en server som använder lokal autentisering kan till exempel återställas till en Tableau-server som har initierats med lokal autentisering. En säkerhetskopia från en server som använder Active Directory-autentisering kan dock inte återställas till en server som har initierats med lokal autentisering.
- Logga in på Tableau Server\-datorn med ett konto som är medlem i den lokala `tsmadmin` \-gruppen. Det är där du kommer att arbeta och du behöver vara inloggad på datorn med ett konto som är medlem i `tsmadmin` \-gruppen.
- Har en kopia av installationsprogrammet för den version av Tableau Server som du flyttar. Du behöver det för att installera Tableau Server på den nya enheten.
- Vet vilka autentiseringsmetoder din nuvarande installation använder sig av. Om Tableau Server till exempel konfigurerats för SSL, SAML eller Kerberos så behöver du säkerhstskopiera den relaterade certifikat- eller keytab-filen separat och därefter kopiera tillbaka dem till den nya enheten efter att du ominstallerat Tableau Server.
- Känn till och förstå alla initiala nodinställningar och konfigurationer i din nuvarande installation.

När du är redo att flytta Tableau Server till en annan enhet och har säkerhetskopierat dina data och alla tillgångar samt sparat dessa filer på en säker plats på en annan dator:

1. Öppna en terminalsession på den ursprungliga noden med ett konto som är medlem i `tsmadmin`\-gruppen.
2. Kör skriptet `tableau-server-obliterate`:
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Om du har en distribuerad installation (med flera noder) av Tableau Server kör du skriptet tableau-server-obliterate på varje nod i klustret.
3. Starta om varje dator som du körde skriptet `tableau-server-obliterate` på.
4. Installera och initiera Tableau Server i den nya katalogen. Information finns i [Installera och initiera TSM](https://help.tableau.com/current/server-linux/sv-se/setup.htm).
5. [Aktivera och registrera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/activate.htm).
6. (Valfritt.) [Konfigurera en lokal brandvägg](https://help.tableau.com/current/server-linux/sv-se/config_firewall_linux.htm).
7. (Valfritt.) Verifiera LDAP.
8. Initiera Tableau Server. Läs mer i [Konfigurera initiala nodinställningar](https://help.tableau.com/current/server-linux/sv-se/config_general.htm).
9. Kopiera din _.tsbak_\-säkerhetskopieringsfil till den mapp som anges av variabeln `basefilepath.backuprestore`. Den är som standard: `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **Obs!** Du kan ändra platsen för säkerhetskopieringsfilen. Du hittar mer information i [Sökvägar för tsm](https://help.tableau.com/current/server-linux/sv-se/cli_default_filepaths_tsm.htm).
10. Stoppa Tableau Server:
    
    `tsm stop`
11. Återställ datasäkerhetskopian och tillgångarna för Tableau Server som du sparade tidigare. Det inkluderar återställning av dina databaser och tillgångar som behöver återställas manuellt.
    
    Information finns i [Återställer kärnfunktionaliteten i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/backup_restore.htm#Restorin).
12. Starta Tableau Server:
    
    tsm start

## Aktivering av produktnyckel för Tableau Server

Du kan aktivera samma produktnyckel för Tableau Server upp till tre gånger. Detta gör det möjligt för dig att testa Tableau Server (t.ex. i begränsat läge eller QA-miljöer), liksom att använda Tableau i produktionen. För att få ut så mycket som möjligt av dina aktiveringar bör du inaktivera din produktnyckel när du tar bort Tableau Server från en dator, såvida du inte kommer att installera om Tableau på samma dator. Genom att göra detta kan du använda aktiveringen på en annan dator. Om du exempelvis flyttar Tableau Server från en dator eller virtuell dator till en annan inaktiverar du produktnyckeln och tar sedan bort Tableau från den ursprungliga datorn. När du installerar Tableau på den nya datorn kan du aktivera nyckeln där utan att det orsakar någon konflikt. Om du använder rollbaserad licensiering ska du se till att aktivera en Creator- eller Explorer-nyckel, annars kan du förlora administratörsbehörighet till Tableau. Om du tar bort Tableau Server för att installera om den på samma dator behöver du inte inaktivera nyckeln. Tableau kommer att använda nyckeln när den installeras om. Om du till exempel skulle flytta Tableau från en enhet på en dator till en annan enhet på samma dator. Information om hur du inaktiverar en produktnyckel finns i [tsm licenses deactivate](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMDeactivate).

När du tar bort Tableau Server med skriptet obliterate så har du alternativet att skriptet inaktiverar och tar bort produktnyckelsinformation för Tableau genom att använda växeln `-l`. Det inaktiverar och tar bort alla licensinformation för Tableau, inklusive Tableau Desktop om du har det installerat. Om du vet att du vill inaktivera nyckeln så rekommenderar vi att du inaktiverar nyckeln _innan_ du kör skriptet. Du hittar mer information i [Ta bort Tableau Server från datorn](https://help.tableau.com/current/server-linux/sv-se/remove_tableau.htm).