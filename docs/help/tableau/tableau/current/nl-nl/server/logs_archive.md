---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65bc0676c6eaa9342193dd3c0ec8868720e1ca8cc49af29ba0495dfb0797b2d5
title: Momentopnamen van logboekbestanden (archieflogboeken)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/logs_archive.md
canonical_url: https://help.tableau.com/current/server/nl-nl/logs_archive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 267f17753d04e5755708209d498c8c061465e898edbf26216a3120ca1076124c
description: Generate and send log file snapshots (archive logs) for Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Momentopnamen van logboekbestanden (archieflogboeken)

Tableau Server bevat functionaliteit om een momentopname van logboekbestanden te genereren voor archiveringsdoeleinden. Als u van plan bent om oude logboekbestanden op te schonen en te verwijderen als onderdeel van het reguliere serveronderhoud, kunt u overwegen om logboekbestanden te archiveren naar een externe opslaglocatie voordat u ze verwijdert.

**Opmerking**: zie de gearchiveerde online helpsectie op de [Tableau-hulppagina](https://www.tableau.com/nl-nl/support/help) voor instructies over het verzamelen van logboeken in oudere versies van Tableau Server voor Windows.

Of, als u met de Tableau-ondersteuning aan een case werkt, kan de ondersteuningsmedewerker een momentopname van het serverlogboekbestand opvragen.

Dit onderwerp beschrijft het volgende:

- Het genereren van een momentopname van een logboekbestand
- Het rechtstreeks naar de Tableau-ondersteuning verzenden van de momentopname vanuit de Tableau Server-beheertools
- Het downloaden van de momentopname
- Het verwijderen van gearchiveerde logboeken

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op Onderhoud.
3. Genereer een momentopname van het logboekbestand.
    
    1. Klik op de pagina Serveronderhoud onder Logboekbestanden op Momentopname van logboekbestand genereren.
        
        Er verschijnt een dialoogvenster met opties:
        
        ![Een dialoogvenster met formuliervelden om een momentopname van logbestanden te genereren.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-log-snapshot-win.png)
    2. Op de pagina Opties kunt u de gewenste opties invoeren of selecteren, waaronder een beschrijving, tijdsbereik van de op te nemen logboekbestanden en de optionele typen logboeken die moeten worden opgenomen (Netstat-info opnemen, MSInfo opnemen, Postgres-data opnemen, Recente crashdumps opnemen). Klik vervolgens op Momentopname van logboekbestand genereren.
    
    De momentopname van het logboekbestand wordt opgeslagen op een vaste locatie op de computer waarop TSM en Tableau Server zijn geïnstalleerd. Als u een installatie met meerdere knooppunten hebt, wordt de momentopname opgeslagen op het eerste knooppunt van het cluster. De locatie wordt aangegeven door de variabele `basefilepath_log_archives`.
    
    Standaard wordt de momentopname opgeslagen op:
    
    `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\log-archives`
    
    U kunt de huidige locatie vinden door een query uit te voeren voor de instelling `basefilepath.log_archives` . Wijzig de locatie door een nieuwe waarde op te geven voor `basefilepath.log_archive`. Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
4. Nadat u de momentopname hebt gegenereerd, kunt u deze selecteren en uploaden naar de technische ondersteuning, downloaden naar uw lokale computer of verwijderen:
    
    ![Een tabel met gegenereerde logbestanden en opties om logbestanden te genereren, downloaden, uploaden of verwijderen.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-maint-gen-snapshot-actions.png)
5. Om een lokale kopie van de momentopname te downloaden of te verwijderen, selecteert u de momentopname onder Logboekbestanden en selecteert u vervolgens de juiste Actie.

### Momentopnamen van logboeken uploaden voor de Tableau-ondersteuning

1. Klik op het tabblad Onderhoud.
2. Selecteer de momentopname die u wilt sturen.
    
    ![Een tabel met gegenereerde logbestanden en opties om logbestanden te genereren, downloaden, uploaden of verwijderen.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-maint-gen-snapshot-actions.png)
3. Klik op Uploaden naar case van technische ondersteuning.
4. Voer in het dialoogvenster dat wordt weergegeven het Nummer van ondersteuningscase en uw E-mailadres voor contact in en klik vervolgens op Momentopname uploaden.
    
    ![Uploadvenster voor technische ondersteuningscases met velden waarin u details kunt opgeven over een momentopname van een logbestand die u naar de technische ondersteuning van Tableau kunt sturen.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-maint-snapshot-upload.png)

Zie [Grote bestanden naar Tableau verzenden](https://help.salesforce.com/s/articleView?id=001537676&type=1) in de hulpsectie van Salesforce voor aanvullende methoden om logboekarchieven naar Tableau Support te sturen.

U maakt een momentopnamearchief van Tableau Server-logboekbestanden met behulp van de opdracht [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm4ziplogs).

Standaard wordt met deze opdracht een zipbestand gemaakt met daarin alle logboekbestanden. Als u een gedistribueerde installatie van Tableau Server uitvoert, voert u deze stap uit vanaf het eerste knooppunt. De logboeken van alle knooppunten worden in het zipbestand opgenomen.

Een momentopname van een logboekbestand maken:

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Typ de volgende opdracht:
    
    `tsm maintenance ziplogs -l -f <filename>`
    
    waarbij `<filename>` de naam is van het gezipte archiefbestand dat u wilt maken. Kies een unieke naam zonder spaties. Als er al een gezipt logboek met dezelfde bestandsnaam bestaat, mislukt het aanmaken van het bestand, tenzij u de optie `-o` gebruikt om een overschrijving af te dwingen, het bestaande bestand te verwijderen of een andere naam op te geven in de opdracht.
    
    U kunt een tijdbereik voor de momentopname opgeven, en ook de logboekentypen die u wilt opnemen. Als u bijvoorbeeld weet wanneer er een fout is opgetreden, gebruikt u de opties `--startdate` en `--enddate` om logboeken vast te leggen van een paar uur voor en na de fout:
    
    `tsm maintenance ziplogs -f <filename> --startdate "<mm/dd/yyyy H:mm>" --enddate "<mm/dd/yyyy H:mm>"`
    
    Zie [tsm maintenance ziplogs](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm4ziplogs) voor meer informatie.
    
    De momentopname van het logboekbestand wordt opgeslagen op een vaste locatie op de computer waarop TSM en Tableau Server zijn geïnstalleerd. Als u een installatie met meerdere knooppunten hebt, wordt de momentopname opgeslagen op het eerste knooppunt van het cluster. De locatie wordt aangegeven door de variabele `basefilepath_log_archives`.
    
    Standaard wordt de momentopname van het logboekbestand opgeslagen op:
    
    `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\log-archives`
    
    U kunt de huidige locatie vinden door een query uit te voeren voor de instelling `basefilepath.log_archives` :
    
    tsm configuration get -k basefilepath.log\_archive
    
    . Wijzig de locatie door een nieuwe waarde op te geven voor `basefilepath.log_archive`:
    
    tsm configuration set -k basefilepath.log\_archive -v "<drive>:\\new\\directory\\path"
    
    Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.

### Logboekarchieven verzenden naar de Tableau-ondersteuning

U kunt logboekbestanden naar de Tableau-ondersteuning sturen als onderdeel van een klantondersteuningscase (een klantondersteuningscasenummer is vereist). Gebruik voordat u een logboekbestand verzendt de opdracht `tsm maintenance ziplogs` om de logboekbestanden te combineren in één zipbestandarchief.

- Bij een opdrachtprompt typt u de volgende opdracht in:
    
    `[tsm maintenance send-logs](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmSendLogs) -f <zip file name> -c <case number> -e <email address>`
    
    waarbij `<case number>` uw supportcasenummer is, `<email address>` uw contact-e-mailadres is voor deze ondersteuningscase en `<zip file name>` de bestandsnaam is van uw archief met de bestandsextensie .zip.

Zie [Grote bestanden naar Tableau verzenden](https://help.salesforce.com/s/articleView?id=001537676&type=1) in de hulpsectie van Salesforce voor aanvullende methoden om logboekarchieven naar Tableau Support te sturen.