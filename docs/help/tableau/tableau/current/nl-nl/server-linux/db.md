---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 528b0bcf3a7e9bfad79a7e0f9df922540dd09bb6f6ed41e511dee0a4228be8fd
title: Back-up maken en herstellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/db.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/db.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3f4dd9c6a5ca6e0dd710d3f4d1d6691c1ba4b575170f0dc5671ba15c8a2cdd1
description: Overview of backing up and restoring Tableau Server data with TSM, including best practices.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Back-up maken en herstellen

Een Tableau Server\-beheerder moet regelmatig databaseonderhoud uitvoeren, het schijfgebruik op de server controleren, onnodige bestanden opschonen om ruimte op de server vrij te maken en een back-up maken van Tableau Server en de bijbehorende data. Als u deze stappen uitvoert, kunt u ervoor zorgen dat Tableau Server zo efficiënt mogelijk wordt uitgevoerd.

U kunt de opdrachtregeltool Tableau Services Manager (TSM) gebruiken om een back-up van uw Tableau-data te maken en te herstellen. Tableau-data omvatten data-extractbestanden, evenals de eigen PostgreSQL-database van Tableau Server, waarin metadata van werkmappen en gebruikers worden opgeslagen, en serverconfiguratiedata. Logboekbestanden van Tableau Server leggen activiteit vast en kunnen u helpen bij het diagnosticeren van problemen. Logboeken worden naar mappen op de server geschreven en u kunt ze archiveren en verwijderen om schijfruimte te besparen.

**Opmerking**: U kunt de opdracht `tsm maintenance restore` gebruiken om de Tableau Server\-back-ups gemaakt met behulp van `tabadmin backup` en `tsm maintenance backup` te herstellen. Databaseback-ups die op andere manieren zijn gemaakt en momentopnames van virtuele machines zijn geen geldige bronnen voor het herstellen van Tableau Server.

U kunt alleen herstellen vanaf een back-up die hetzelfde type identiteitenarchief heeft als de actieve server. Een back-up van een server die lokale verificatie gebruikt, kan bijvoorbeeld worden hersteld naar een Tableau Server die is geïnitialiseerd met lokale verificatie, maar een back-up van een server die Active Directory-verificatie gebruikt, kan niet worden hersteld naar een server die is geïnitialiseerd met lokale verificatie.

## Platformcompatibiliteit

- U kunt een back-up die met Tableau Server in Linux is gemaakt, gebruiken om Tableau Server te herstellen in Windows.
- U kunt een back-up die met Tableau Server in Windows is gemaakt, gebruiken om Tableau Server te herstellen in Linux. Zie [Tableau Server migreren van Windows naar Linux](https://help.tableau.com/current/server-linux/nl-nl/restore_from_backup_linux.htm) om van een back-up gemaakt op Windows te herstellen naar Tableau Server op Linux.
- U kunt een back-up die met Tableau Server in Linux is gemaakt, gebruiken om Tableau Server te herstellen vanaf een ander Linux-besturingssysteem.

## Schijfruimte gebruiken voor back-up maken en herstellen

De vrije schijfruimte die nodig is om een back-up te maken, is afhankelijk van de hoeveelheid data in de opslagplaats- en bestandsarchief-services van Tableau Server, en hun collocatie met de tabadmincontroller-service. Tijdens back-ups worden de achtergrondtaken voor het opschonen van oude extracten tijdelijk gepauzeerd. Dit betekent dat als u tijdens een back-up extracten vernieuwt, extra bestanden blijven staan. Hierdoor wordt meer schijfruimte gebruikt. Als het maken van een back-up lang duurt of als uw organisatie veel extracten gebruikt die regelmatig worden bijgewerkt, kan dit ertoe leiden dat een aanzienlijke hoeveelheid tijdelijke schijfruimte wordt gebruikt. Deze tijdelijke bestanden worden verwijderd nadat de back-up is voltooid.

In de volgende tabel ziet u de schijfruimtevereisten voor back-ups, afhankelijk van wat door het knooppunt wordt gehost: de opslagplaats, het bestandsarchief, de controller of een combinatie hiervan. In Tableau Server-omgevingen met meerdere knooppunten moet u de vereiste schijfruimte op elk knooppunt schatten.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Opslagplaats</th><th>Bestandsarchief</th><th>Controller</th><th>Vereiste schijfruimte</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x opslagplaatsdata 250 MB</p><p>Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Om de exacte grootte van de data in de opslagplaats te achterhalen, opent u het back-upbestand en gebruikt u de grootte van het bestand workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td><p>1,5x bestandsarchiefdata</p><p>Om een schatting te krijgen van de hoeveelheid bestandsarchiefdata (extracten, flows enz.), controleert u de grootte van de directory <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr></tbody></table>

#### Vereisten voor schijfruimte herstellen

U hebt voldoende schijfruimte nodig om het databaseherstelproces succesvol te laten verlopen.

Tableau Server herstellen:

- Op controller-knooppunten hebt u vrije ruimte nodig die minimaal gelijk is aan de grootte van het back-uparchief.
- Op opslagplaats-knooppunten hebt u vrije ruimte nodig die minimaal drie keer zo groot is als de opslagplaatsdata in het back-uparchief, plus 250 MB, plus de grootte van de pgsql-datadirectory.
- Op bestandsarchief-knooppunten hebt u vrije ruimte nodig die minimaal twee keer zo groot is als de map data-engine in het back-uparchief.

## Best practices voor het maken van back-ups van Tableau Server

We raden u aan deze best practices voor beveiliging en prestaties te volgen.

### Back-upbestand beschermen

Hoewel configuratiegeheimen worden versleuteld wanneer ze intern op schijf worden opgeslagen, worden sommige geheimen in platte tekst in het bestand geschreven als deze configuraties naar een back-upbestand worden geëxporteerd. Het is aan de beheerder om maatregelen te nemen ter bescherming van het back-upbestand. Er zijn verschillende opties beschikbaar:

- Schrijf het bestand naar een versleuteld bestandssysteem.
- Schrijf het bestand naar een schijf die fysiek beschermd is en beperkt is tot specifieke gebruikers.
- Versleutel het back-upbestand.

### Back-upefficiëntie maximaliseren

Er zijn verschillende manieren om de back-upefficiëntie te maximaliseren. Uw omgeving kan van invloed zijn op de effectiviteit van deze methoden. Test ze daarom met uw data om te zien wat het beste werkt.

**Optimaliseren met topologieconfiguraties:**

- Wanneer Bestandsarchief en de Beheercontroller op hetzelfde knooppunt worden geplaatst, kan dit de tijd verkorten die nodig is om een back-up te maken van Tableau Server, doordat de noodzaak om data over te dragen tussen knooppunten tijdens het back-upproces wordt verminderd of geëlimineerd. Dit geldt vooral als uw organisatie veel extracten gebruikt.
- Het plaatsen van de opslagplaats (pgsql) op het Beheercontroller-knooppunt kan ook helpen de back-uptijd te verkorten, maar de tijdsbesparing is minder groot dan bij het Bestandsarchief.

De Beheercontroller bevindt zich doorgaans op het eerste knooppunt, tenzij er een uitval van het eerste knooppunt heeft plaatsgevonden en u de controller naar een ander knooppunt hebt verplaatst.

Optimaliseren met back-upstrategieën:

Het maken van een back-up is een proces dat veel resources vergt. Het is doorgaans een goede strategie om back-ups waar mogelijk buiten de piekuren te maken. Dit hangt echter af van uw vereisten, hoe vaak Tableau Server-data worden bijgewerkt en wat uw herstelvereisten zijn. Zie [Noodherstel voor Tableau Server](https://www.tableau.com/sites/default/files/whitepapers/disaster_recovery_whitepaper_0.pdf) (in het Engels) voor gedetailleerde uitleg over back-up en noodherstel. Hier zijn enkele back-upstrategieën, die u naar wens kunt aanpassen:

- **Soort opslag:** voor back-ups worden over het algemeen SSD-schijven aanbevolen. Met SSD kunt u sneller back-ups maken dan met traditionele roterende schijven.
- **Back-upcompressie:** u kunt ervoor kiezen om uw back-ups met of zonder compressie uit te voeren. Wanneer u een back-up maakt met compressie, is de grootte van de back-up relatief kleiner maar kunnen de prestaties lager zijn. Dus als u prioriteit wilt geven aan snelheid, kies dan voor de optie `--skip-compression`:
    
    Gebruik de optie `--skip-compression` bij het maken van een back-up van Tableau Server. Hiermee wordt de back-up gemaakt zonder compressie. Het back-upbestand wordt dan wel groter, maar het back-upproces kost waarschijnlijk minder tijd. Zie [tsm maintenance backup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#tsm) voor meer informatie.
- **Back-up van momentopname:** deze optie is alleen beschikbaar als u uw Tableau Server hebt geconfigureerd met een extern bestandsarchief. Hoewel de prestaties van momentopname-back-ups afhankelijk zijn van het type netwerkopslag, kosten dit soort back-ups over het algemeen minder tijd dan de traditionele Tableau Server-back-ups. Zie [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm) voor meer informatie.

## Andere artikelen in deze sectie