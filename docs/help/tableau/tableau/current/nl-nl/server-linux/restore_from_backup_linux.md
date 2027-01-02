---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d500aebe7d875d86fe40dc26ed03ccda83646fea264403c72864d2fb944c5058
title: Tableau Server migreren van Windows naar Linux
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/restore_from_backup_linux.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/restore_from_backup_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb67b3dc4bb72fa0b6c29f5ec7c3e1ea1ee40b7ea9ba1b553ae5579f5dcaadb5
description: Migrate Tableau Server from Windows to Linux by restoring a backup.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server migreren van Windows naar Linux

Klanten met Tableau Server op Windows kunnen naar Linux migreren door een back-up te maken van hun bestaande Tableau-installatie, Tableau Server op Linux te installeren en vervolgens de back-up op Linux te herstellen. In dit onderwerp leest u welke stappen nodig zijn om deze migratie uit te voeren. U kunt een bètaversie van Tableau Server niet migreren of upgraden naar een officieel uitgebrachte versie.  

Voer de volgende stappen uit voor de migratie van Tableau Server op Windows naar Tableau Server op Linux:

1. [Stap 1: de migratie plannen](#PlanMigration) Plan uw migratie en verzamel hiervoor alle informatie die u nodig hebt om de migratie succesvol uit te voeren. We raden u aan tijdens deze stap vertrouwd te raken met de mogelijke verschillen tussen Tableau Server op Windows en Tableau Server op Linux.
2. [Stap 2: een back-up maken](#CreateWinBackup) Maak een back-up van Tableau Server op Windows.
3. [Stap 3: Tableau Server op Linux installeren en de Windows-back-up herstellen](#InstallandRestore) Installeer een nieuw exemplaar van Tableau Server op Linux in een testomgeving, zodat u de migratie kunt testen en herstel vervolgens uw back-up van Windows. Uw Windows-back-up bevat Tableau-inhoud (gebruikers, projecten, sites, werkmappen en gegevensbronnen) en laad deze naar Tableau op Linux. De aanpassingen worden echter niet hersteld. U zult dus wat tijd moeten besteden aan het configureren van Tableau Server op Linux, zodat deze voldoet aan de behoeften van uw organisatie. Als u een installatie met meerdere knooppunten hebt, moet u knooppunten toevoegen en deze een voor een configureren.
4. [Stap 4: Tableau Server op Linux testen](#TestTSLinux). Probeer Tableau Server op Linux uit om te controleren of alle inhoud aanwezig is en of gebruikers alle acties kunnen uitvoeren die ze op Windows ook doen. Kijk specifiek naar eventuele wijzigingen die mogelijk verschillen tussen Tableau Server op Windows en Tableau Server op Linux kunnen opleveren. Betrek belangrijke belanghebbenden bij de tests, zodat ze hun kennis kunnen benutten en de komende veranderingen beter kunnen communiceren.
5. [Stap 5: Tableau Server op Linux in uw productieomgeving installeren en de back-up van Windows herstellen](#InstallProd). Zodra u tevreden bent dat Tableau Server op Linux de functionaliteit biedt die u nodig hebt, installeert u Tableau op Linux in uw productieomgeving en herstelt u de Windows-back-up.

## Stap 1: de migratie plannen

Voor een succesvolle migratie van Windows naar Linux is enige voorbereiding nodig. U moet aan de volgende voorwaarden voldoen:

- **Identiteitenarchief**: U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie. zie [Het identiteitenarchief wijzigen](https://help.tableau.com/current/server-linux/nl-nl/reconfig_change_auth.htm) om een lokaal identiteitenarchief in een extern identiteitenarchief te wijzigen.
- **Serverbeheerder**: u moet een wachtwoord hebben voor ten minste een van de gebruikersaccounts met serverbeheerderrechten van de Tableau Server-bronimplementatie (Windows). U moet dezelfde gebruiker gebruiken als de serverbeheerder in de implementatie die naar Linux wordt gemigreerd.
- **Nieuwe installatie van Tableau Server op Linux**: wanneer u Tableau Server later in dit onderwerp op Linux installeert, moet u ervoor zorgen dat u hetzelfde type identiteitenarchief gebruikt als op Windows, en dat u geen gebruikers of inhoud maakt. Wanneer u het back-upbestand van Windows herstelt naar de Linux-implementatie van Tableau Server, worden alle gebruikersdata en -inhoud vervangen met de data in het Windows-back-upbestand.
- **Verschillen tussen Windows en Linux**: bekijk de verschillen tussen Tableau Server op Windows en op Linux, zodat u ze kent en in uw testomgeving kunt onderzoeken.
    
    - Eventuele aangepaste lettertypen die u gebruikt, moeten mogelijk op uw Linux-computer worden geïnstalleerd. Ze worden daar mogelijk anders weergegeven dan op Windows.
    - De verbindingsmethoden voor Linux zijn slechts een deel van de opties die beschikbaar zijn voor Tableau Server op Windows. Controleer welke verbindingstypen beschikbaar zijn en zorg ervoor dat de verbindingen die u nodig hebt, worden ondersteund.

## Stap 2: een back-up maken

Gebruik TSM om de back-up te maken.

Als u vanuit Tableau Server op Windows migreert:

1. Meld u aan op de computer waarop Tableau Server op Windows is geïnstalleerd.
2. Open een opdrachtprompt als beheerder.
3. Voer de volgende opdracht uit:
    
    tsm maintenance backup -f <filename> -d
    
    Gebruik de `-d`\-vlag om de datum op te nemen in de naam van het back-upbestand.

Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server/nl-nl/db_backup.htm) in Help bij Tableau Server op Windows voor meer informatie.

## Stap 3: Tableau Server op Linux installeren en de Windows-back-up herstellen

Installeer Tableau Server op Linux in een testomgeving:

- Installeer Tableau Server op Linux volgens de aanwijzingen in [Tableau Server installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_config_top.htm). Gebruik hetzelfde identiteitenarchief als in uw Windows-implementatie en maak geen gebruikers of inhoud aan.

Herstel de back-up van Tableau Server op Windows:

1. Kopieer het Windows-back-upbestand naar de computer waarop Tableau Server op Linux is geïnstalleerd. Tijdens het herstellen van de back-up wordt automatisch naar het bestand op deze locatie gezocht:
    
    `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
    
    U kunt deze locatie wijzigen. Zie [tsm-bestandspaden](https://help.tableau.com/current/server-linux/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie.
2. Voer de volgende opdracht uit om Tableau Server te stoppen:
    
    `tsm stop`
3. Voer de volgende opdracht uit om het back-upbestand te gebruiken:
    
    `tsm maintenance restore -f <filename.tsbak>`
    
    `<filename.tsbak>` is de naam van uw back-upbestand, bijvoorbeeld `tabserver-2017-10-20.tsbak`.
    
    Zie [tsm maintenance herstellen](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm3) voor meer informatie
4. Voer de volgende opdracht uit om Tableau Server te starten:
    
    `tsm start`

Nadat u uw Tableau-inhoud hebt hersteld, moet u Tableau Server mogelijk configureren. Als u de migratie bijvoorbeeld vanuit een installatie met meerdere knooppunten uitvoert, moet u de extra knooppunten toevoegen en configureren. U moet ook eventuele aanpassingen configureren die u in Windows hebt gemaakt, inclusief het eventueel kopiëren van afbeeldings- of logobestanden.

## Stap 4: Tableau Server op Linux testen

Nadat u Tableau Server op Linux hebt geïnstalleerd en uw Windows-back-up hebt teruggezet, kunt u de nieuwe versie van Tableau Server testen. Omdat bij het herstelproces alleen inhoud naar Tableau wordt hersteld, moet u mogelijk de configuratie, topologie (bijvoorbeeld door extra knooppunten toe te voegen) en eventuele aanpassingen in uw Windows-installatie bijwerken.

Zorg dat u op de hoogte bent van de bekende verschillen tussen Windows en Linux, en van eventuele probleemgebieden. Test de functionaliteit en eventuele speciale aspecten van de server waar uw organisatie afhankelijk van is. Het kan bijvoorbeeld zo zijn dat uw organisatie bepaalde belangrijke databronnen met Tableau gebruikt. Test dit om er zeker van te zijn dat u ziet wat u verwacht.

Dit zijn enkele testgebieden waar u rekening mee moet houden:

- **Gebruikerstoegang**. Controleer of Tableau Server-gebruikers, inclusief beheerders, zich kunnen aanmelden. Test uw normale aanmeldingsproces voor gebruikers. Laat een aantal gebruikers deelnemen aan de tests om er zeker van te zijn dat ze zich op de verwachte manier kunnen aanmelden en dat ze toegang hebben tot dezelfde inhoud als in uw productieomgeving.
- **Ingebouwde administratieve weergaven bekijken**. Met deze versie van Tableau Server op Linux moet u PostgreSQL-stuurprogramma's handmatig installeren. De beheerdersweergaven zijn hiervan afhankelijk. Controleer of u de benodigde stuurpgrogramma's hebt geïnstalleerd door de ingebouwde beheerweergaven te openen. Zie [Beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) voor meer informatie.
- **Beschikbaarheid van databronnen**. Tableau Server op Linux ondersteunt een subset van de databronnen van Tableau Server op Windows. Controleer of de databronnen die uw organisatie gebruikt, op Linux worden ondersteund en installeer alle vereiste stuurprogramma's. Zie de [Technische specificaties van Tableau Server](https://www.tableau.com/nl-nl/products/techspecs#server) voor meer informatie over welke databronnen worden ondersteund. Zie [Databasestuurprogramma's](https://help.tableau.com/current/server-linux/nl-nl/dbdriver.htm) voor informatie over het installeren van stuurprogramma's.
- **Toegang tot op bestanden gebaseerde databronnen op gedeelde stuurprogramma's**. Databronnen zoals Excel-bestanden op netwerkstations vereisen speciale handelingen om toegankelijk te zijn vanuit Linux. U of uw IT-afdeling moet de stuurprogramma's koppelen en alle werkmappen bijwerken die deze databronnen gebruiken. Zie [Tableau Community](https://community.tableau.com/s/question/0D54T00000G54qOSAR/tableau-server-on-linux-connecting-to-a-windows-shared-directory) voor meer informatie over het verbinden met netwerkstations.
- **Gepubliceerde werkmappen weergeven**. Laat gebruikers die bekend zijn met de inhoud de gepubliceerde werkmappen bekijken om te controleren of ze eruitzien zoals verwacht. Testweergaven die in webpagina's (bijvoorbeeld in SharePoint-pagina's) zijn ingesloten. Let erop dat lettertypen op Windows en Linux kunnen verschillen. Sommige aangepaste lettertypen moeten mogelijk aan uw Linux-computer worden toegevoegd of door andere lettertypen worden vervangen als ze op Linux niet beschikbaar zijn. De lay-out van het dashboard kan er ook anders uitzien vanwege verschillen in lettertypen.
- **Serverprocessen**. Meld u aan bij Tableau Server als serverbeheerder en open de pagina Serverstatus. Controleer vervolgens of alle services en processen zoals verwacht worden uitgevoerd. Houd rekening met wijzigingen in versie 10.5. Zie de [Tableau Server-data-engine](https://help.tableau.com/current/server-linux/nl-nl/data_engine2_intro.htm) voor meer informatie.
- **Werkmappen en databronnen publiceren**. Laat gebruikers werkmappen en databronnen publiceren vanuit Tableau Desktop om te controleren of alles verloopt zoals gewenst. Mogelijk moet u stuurprogramma's installeren ter ondersteuning van de databronverbindingen die u gebruikt. Zie [Databasestuurprogramma's](https://help.tableau.com/current/server-linux/nl-nl/dbdriver.htm).
- **Abonnementen en extractvernieuwingen**. Voer handmatig enkele extractvernieuwingen uit om te bevestigen dat ze goed werken. Voer enkele geplande belangrijke extractvernieuwingen uit om te controleren of ze naar behoren werken.
- **Machtigingen**. Controleer of de machtigingen voor gebruikers en inhoud nog steeds juist zijn ingesteld.
- **Opdrachtregelprogramma's en API's**. Test indien van toepassing de opdrachtregelprogramma's (tsm en tabcmd) en de programmatische toegang via API's.

## Stap 5: Tableau Server op Linux in uw productieomgeving installeren en de back-up van Windows herstellen

Zodra u klaar bent met testen en de gebieden hebt geïdentificeerd die u wilt wijzigen of waarover u met uw gebruikers moet communiceren, bent u klaar om Tableau Server op Linux in uw productieomgeving te installeren en de Windows-back-up te herstellen. Volg hiervoor dezelfde stappen als hierboven beschreven.