---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b59852d975f9d702495ea49ed0a24210c6f25cb8e90f91f906da53857d6a1db1
title: Back-up maken van Tableau Server-data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/db_backup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/db_backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb8ada2a8a82d808b997a5359ab2a8b0981cab838244df36970b5e3f305c0515
description: Back up Tableau Server data using the tsm maintenance backup command, including scheduling.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Back-up maken van Tableau Server-data

Regelmatig een back-up maken van Tableau Server is een belangrijke stap in een goed beheer en onderhoud van uw server. U kunt de opdracht `tsm maintenance restore` gebruiken om back-ups van Tableau Server te herstellen die gemaakt zijn met behulp van de opdracht `tsm maintenance backup`. Databaseback-ups die op andere manieren zijn gemaakt en momentopnames van virtuele machines zijn geen geldige bronnen voor het herstellen van Tableau Server dus het is cruciaal dat u een up-to-date back-up bezit.

U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.

Zoekt u naar Tableau Server in Linux? Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm "Opent een onderwerp in een nieuw browsertabblad").

Tableau Server\-data omvatten data-extractbestanden, evenals de PostgreSQL-database van Tableau, die metadata van werkmappen en gebruikers bevat, en configuratiedata. Wanneer u TSM gebruikt om een back-up te maken, worden al deze data opgeslagen in één bestand met de extensie .tsbak. Als u een gedistribueerde installatie uitvoert van Tableau Server, wordt er een back-up gemaakt van de data van alle knooppunten.

De frequentie van uw back-ups is afhankelijk van uw omgeving, inclusief hoeveel uw server wordt gebruikt en hoe veel en vaak de inhoud en gebruikers veranderen. Alle wijzigingen of updates die na uw back-up plaatsvinden, gaan verloren als er een systeemfout optreedt en u moet herstellen Tableau Server. Hoe meer activiteit er is, hoe vaker u een back-up van de server moet maken.

Naast regelmatige geplande back-ups zou u ook _altijd_ een back-up moeten maken voordat u een upgrade uitvoert naar een nieuwe versie van Tableau Server. Tijdens het upgradeproces wordt er geen back-up gemaakt, behalve wanneer de versie van PostGRES wordt bijgewerkt. Dan wordt er tijdens het upgradeproces een back-up gemaakt die alleen voor PostGRES bestemd is en die intern kan worden gebruikt.

Ter bescherming tegen dataverlies moet u, nadat u de back-up hebt gemaakt, het .tsbak-bestand opslaan op een computer die geen deel uitmaakt van uw Tableau Server\-installatie.

## Schijfruimte gebruiken voor back-up maken

De vrije schijfruimte die nodig is om een back-up te maken, is afhankelijk van de hoeveelheid data in de opslagplaats- en bestandsarchief-services van Tableau Server, en hun collocatie met de tabadmincontroller-service. Tijdens back-ups worden de achtergrondtaken voor het opschonen van oude extracten tijdelijk gepauzeerd. Dit betekent dat als u tijdens een back-up extracten vernieuwt, extra bestanden blijven staan. Hierdoor wordt meer schijfruimte gebruikt. Als het maken van een back-up lang duurt of als uw organisatie veel extracten gebruikt die regelmatig worden bijgewerkt, kan dit ertoe leiden dat een aanzienlijke hoeveelheid tijdelijke schijfruimte wordt gebruikt. Deze tijdelijke bestanden worden verwijderd nadat de back-up is voltooid.

In de volgende tabel ziet u de schijfruimtevereisten voor back-ups, afhankelijk van wat door het knooppunt wordt gehost: de opslagplaats, het bestandsarchief, de controller of een combinatie hiervan. In Tableau Server-omgevingen met meerdere knooppunten moet u de vereiste schijfruimte op elk knooppunt schatten.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Opslagplaats</th><th>Bestandsarchief</th><th>Controller</th><th>Vereiste schijfruimte</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x opslagplaatsdata 250 MB</p><p>Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Om de exacte grootte van de data in de opslagplaats te achterhalen, opent u het back-upbestand en gebruikt u de grootte van het bestand workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td><p>1,5x bestandsarchiefdata</p><p>Om een schatting te krijgen van de hoeveelheid bestandsarchiefdata (extracten, flows enz.), controleert u de grootte van de directory <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr></tbody></table>

## Back-up van Tableau Server optimaliseren

Er zijn verschillende manieren om de back-upefficiëntie te maximaliseren. Uw omgeving kan van invloed zijn op de effectiviteit van deze methoden. Test ze daarom met uw data om te zien wat het beste werkt.

**Optimaliseren met topologieconfiguraties:**

- Wanneer Bestandsarchief en de Beheercontroller op hetzelfde knooppunt worden geplaatst, kan dit de tijd verkorten die nodig is om een back-up te maken van Tableau Server, doordat de noodzaak om data over te dragen tussen knooppunten tijdens het back-upproces wordt verminderd of geëlimineerd. Dit geldt vooral als uw organisatie veel extracten gebruikt.
- Het plaatsen van de opslagplaats (pgsql) op het Beheercontroller-knooppunt kan ook helpen de back-uptijd te verkorten, maar de tijdsbesparing is minder groot dan bij het Bestandsarchief.

De Beheercontroller bevindt zich doorgaans op het eerste knooppunt, tenzij er een uitval van het eerste knooppunt heeft plaatsgevonden en u de controller naar een ander knooppunt hebt verplaatst.

Optimaliseren met back-upstrategieën:

Het maken van een back-up is een proces dat veel resources vergt. Het is doorgaans een goede strategie om back-ups waar mogelijk buiten de piekuren te maken. Dit hangt echter af van uw vereisten, hoe vaak Tableau Server-data worden bijgewerkt en wat uw herstelvereisten zijn. Zie [Noodherstel voor Tableau Server](https://www.tableau.com/sites/default/files/whitepapers/disaster_recovery_whitepaper_0.pdf) (in het Engels) voor gedetailleerde uitleg over back-up en noodherstel. Hier zijn enkele back-upstrategieën, die u naar wens kunt aanpassen:

- **Soort opslag:** voor back-ups worden over het algemeen SSD-schijven aanbevolen. Met SSD kunt u sneller back-ups maken dan met traditionele roterende schijven.
- **Back-upcompressie:** u kunt ervoor kiezen om uw back-ups met of zonder compressie uit te voeren. Wanneer u een back-up maakt met compressie, is de grootte van de back-up relatief kleiner maar kunnen de prestaties lager zijn. Dus als u prioriteit wilt geven aan snelheid, kies dan voor de optie `--skip-compression`:
    
    Gebruik de optie `--skip-compression` bij het maken van een back-up van Tableau Server. Hiermee wordt de back-up gemaakt zonder compressie. Het back-upbestand wordt dan wel groter, maar het back-upproces kost waarschijnlijk minder tijd. Zie [tsm maintenance backup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm) voor meer informatie.
- **Back-up van momentopname:** deze optie is alleen beschikbaar als u uw Tableau Server hebt geconfigureerd met een extern bestandsarchief. Hoewel de prestaties van momentopname-back-ups afhankelijk zijn van het type netwerkopslag, kosten dit soort back-ups over het algemeen minder tijd dan de traditionele Tableau Server-back-ups. Zie [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage.htm) voor meer informatie.

## Een back-up maken met behulp van de TSM-opdrachtregelinterface (CLI)

Gebruik de opdracht `tsm maintenance backup` om een back-up te maken van de data die worden beheerd door Tableau Server. Deze data omvatten data-extractbestanden en de Tableau PostgreSQL-database, die werkmap- en gebruikersmetadata bevat.

**Belangrijk:** gebruik niet de optie `pg-only` bij het genereren van een back-up, tenzij u hiertoe opdracht krijgt van Tableau Support. Met deze optie wordt alleen een back-up van de opslagplaats gemaakt. Deze optie _kan niet_ worden gebruikt om uw server te herstellen. De optie wordt voornamelijk gebruikt om problemen op te lossen en Tableau Support zal u vragen om een back-up te maken van `--pg-only` als dit nodig is.

Controleer vóórdat u een back-up van Tableau Server maakt of de machtigingen correct zijn geconfigureerd voor de volgende scenario's:

- Tableau Server geïnstalleerd op een niet-standaardstation: als u Tableau Server op een niet-standaardstation of -map hebt geïnstalleerd, moet u handmatig machtigingen configureren voor het netwerkserviceaccount. Mogelijk moet u ook aanvullende machtigingen configureren voor het Uitvoeren als service-account. Zie [Installeren op een niet-standaardlocatie](https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm#Installi).
- Bij het maken van een back-up van Tableau Server in Windows naar een netwerkstation moet het computeraccount schrijftoegang hebben tot de netwerkshare waar de back-upbestanden naartoe worden geschreven (dit is normaal gesproken niet het geval en u bent verantwoordelijk voor de configuratie hiervan als u een back-up wilt maken van de server naar een netwerkshare).

Om een back-up te maken van serverconfiguratiedata, gebruikt u de opdracht [tsm settings](https://help.tableau.com/current/server/nl-nl/cli_settings_tsm.htm). Wanneer u gebruikmaakt van de opdracht `tsm maintenance backup`, wordt de huidige datum toegevoegd aan het back-upbestand:

`tsm maintenance backup -f <backup_file> -d`

Zie [tsm maintenance backup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm) voor meer informatie.

## Een back-up maken vóór een upgrade

Maak altijd een back-up voordat u Tableau Server upgradet. U kunt een back-up maken terwijl Tableau Server actief is en zo de tijd dat de server niet beschikbaar is tijdens de upgrade tot een minimum beperken. Het proces voor het maken van een back-up vóór een upgrade is hetzelfde als voor het maken van reguliere back-ups, met één extra overweging voor gedistribueerde installaties.

**Opmerking:** Verwijder Tableau Server van alle knooppunten die u niet in uw nieuwe installatie opneemt om conflicten tussen de oudere knooppunten en de nieuwe installatie te voorkomen.

## Back-ups maken tijdens upgrades

Tijdens een Tableau Server-upgrade kan, indien nodig, een tijdelijke back-up van de database worden gemaakt om migraties mogelijk te maken die plaatsvinden als onderdeel van upgrades. Dit gebeurt tijdens de upgrade en heeft in de meeste gevallen geen merkbare invloed op het upgradeproces. In bepaalde speciale gevallen kunnen er extra gevolgen zijn:

- Upgrades naar Tableau Server 2022.1 (of later) vanaf versie 2021.4 (of eerder): Als u Blauwe/groene upgrades uitvoert of Tableau Server 2021.4 (of eerder) handmatig upgradet met behulp van de [tsm maintenance (backup and restore)](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm)\-methode, moet u `legacy-identity-mode` inschakelen voordat u terug kunt keren naar Tableau Server 2022.1 (of later). Zie [Problemen met de identiteitsmigratie oplossen](https://help.tableau.com/current/server/nl-nl/identity_migration_troubleshoot.htm) voor meer informatie.
- Belangrijke versies van pgsql-updates: Als een upgrade een belangrijke versie-update omvat voor de database die wordt gebruikt voor de Tableau-repository, wordt de interne upgradeback-up uitgevoerd zonder compressie om tijd te besparen. Dit vereist extra tijdelijke schijfruimte tijdens het upgradeproces.
    
    Tableau Server-versies die een grote versiedatabase-update omvatten; 2020.4.

## Back-ups plannen en beheren

Vanaf 2020.4.0 kunt u tsm-opdrachten gebruiken om een back-up te plannen. U moet dit doen in de opdrachtregel (er is geen TSM-UI om back-ups te plannen). Met de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm)` kunt u back-upplanningen maken en bijwerken. Met de opdracht `[tsm schedules](https://help.tableau.com/current/server/nl-nl/cli_schedules_tsm.htm)` kunt u planningen bekijken, verwijderen, pauzeren, hervatten en bijwerken.

### Een back-up plannen:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    tsm maintenance backup -f <backup-file> -sr <recurrence> -st <time-to-run> -sd <days-to-run> -sn <schedule-name>
    
    Om bijvoorbeeld een back-upplanning te maken met de naam 'maandelijkse back-up' die op de 15e van elke maand om 2 uur 's nachts wordt uitgevoerd en een bestand genereert met de naam `<yyyy.mm.dd.hh.mm>-ts-mid_month_backup.tsbak`:
    
    tsm maintenance backup -f ts-mid\_month\_backup -sr monthly -st 02:00 -sd 15 -sn monthly-backup

### Een geplande back-up weergeven:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    tsm schedules list 
    
    U kunt de planningen sorteren op geplande looptijd, vroegst tot laatst, of op naam met behulp van de opties `--next-run` of `--schedule-name`. U kunt afwisselend details voor één planning weergeven met behulp van de optie `--schedule-id`. Wanneer u een enkele planning bekijkt, ziet u aanvullende details erover, inclusief wanneer hij is gemaakt, hoe vaak hij is uitgevoerd en de specifieke opties die zijn gebruikt wanneer hij wordt uitgevoerd. Taakopties worden in JSON-indeling weergegeven als 'Job args'.

### Een geplande back-up bijwerken:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdracht uit:
    
    tsm schedules update --schedule-id <ID> --schedule-time <time-to-run> --schedule-recurrence <frequency> --schedule-days <day-to-run>
    
    **Opmerking:** Om een naam toe te voegen of te wijzigen, gebruikt u de opdracht `tsm-maintenance-backup`.

### Een back-upplanning onderbreken of hervatten:

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer een van de volgende opdracht uit:
    
    - Een planning opschorten:
        
        tsm schedules suspend --schedule-id <scheduleID>
    - Een opgeschorte planning hervatten:
        
        tsm schedules resume --schedule-id <scheduleID>

## Script voor het back-upproces

Als u vaak een back-up maakt, wilt u wellicht een script maken dat de back-up maakt en gerelateerde taken voor u uitvoert. Deze taken omvatten:

- bestanden en mappen opruimen voordat u de back-up maakt;
- het maken van de back-up zelf;
- het back-upbestand naar een aparte computer kopiëren voor bewaring.

In deze sectie worden `tsm`\-opdrachten besproken die u samen kunt gebruiken om een back-up te maken en gerelateerde taken uit te voeren.

**Opmerking:** TSM is een batchbestand. Om tsm-opdrachten in een ander batchbestand uit te voeren, gebruikt u de opdracht `call` . Bijvoorbeeld `call tsm maintenance ziplogs`. Als u dit doet, krijgt het batchbestand weer de controle. U moet zich ook bij TSM verifiëren voordat u opdrachten geeft. Zie [Verifiëren met de tsm-CLI](https://help.tableau.com/current/server/nl-nl/tsm.htm#Authenti) voor meer informatie.

### Logboekbestanden verwijderen en tijdelijke mappen wissen

U kunt het oude Tableau Server-logboekbestand en tijdelijke bestanden opschonen om de tijd die nodig is om een back-up te maken te verkorten en om ervoor te zorgen dat het back-upbestand zo klein mogelijk is.

Voer de volgende opdracht uit om logboekbestanden die ouder zijn dan een paar dagen op te schonen:

`[tsm maintenance cleanup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#cleanup)`

### De back-up uitvoeren

**Opmerking:** Bij het maken van een back-up van Tableau Server in Windows naar een netwerkstation moet het computeraccount schrijftoegang hebben tot de netwerkshare waar de back-upbestanden naartoe worden geschreven (dit is normaal gesproken niet het geval en u bent verantwoordelijk voor de configuratie hiervan als u een back-up wilt maken van de server naar een netwerkshare).

Om de back-up te maken, gebruikt u de opdracht `[tsm maintenance backup](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsm)`:

`tsm maintenance backup --file <backup_file> --append-date`

Let op het volgende over de opdracht:

- Voeg `--append-date` toe aan de opdracht om de datum op te nemen in de naam van het back-upbestand.
- Het back-upbestand wordt op een tijdelijke locatie in de datadirectory samengesteld en vervolgens naar de directory geschreven die in de TSM-variabele `basefilepath.backuprestore` is gedefinieerd. Standaard:
    
    `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ```<filename>.tsbak`
    
    Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over de locatie waar back-upbestanden worden opgeslagen en hoe u deze locatie kunt wijzigen. **Opmerking:** zelfs wanneer u de back-uplocatie wijzigt, gebruikt het back-upproces een tijdelijke locatie in de datadirectory om het back-upbestand samen te stellen.

### Het back-upbestand naar een andere computer kopiëren

Als best practice kopieert u, nadat de back-up is gemaakt, het back-upbestand naar een andere locatie die gescheiden is van Tableau Server.