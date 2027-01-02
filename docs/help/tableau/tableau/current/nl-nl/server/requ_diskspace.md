---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef31b2ffc714faa1ec7047613925e2e80df327141ecc69e235dc2b63dae9eb03
title: Schijfvereisten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/nl-nl/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6581798ee5773d29a79d300dc7171575033b9b876b9fd8d638e4e943657f587e
description: Understand disk space requirements for Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vereisten voor schijfruimte

Over het algemeen moet u bij het schatten van de hoeveelheid extra schijfruimte die u aan Tableau Server wilt toewijzen voor dagelijks gebruik, rekening houden met de vraag of extracten wel of niet naar Tableau Server worden gepubliceerd en met het aantal werkmappen dat u naar Tableau Server verwacht te publiceren. Als u extracten wilt gebruiken, raadt Tableau aan om te beginnen met een paar honderd gigabyte (GB). Als u niet verwacht dat u extracten gaat gebruiken, hebt u mogelijk aan 50 GB voldoende. Zie [Server-gebeurtenismelding configureren](https://help.tableau.com/current/server/nl-nl/email.htm#drive-space) voor het instellen van schijfruimtewaarschuwingen.

Zoekt u naar Tableau Server in Linux? Zie [Vereisten voor schijfruimte](https://help.tableau.com/current/server-linux/nl-nl/requ_diskspace.htm).

Het is cruciaal dat Tableau Server over voldoende schijfruimte beschikt. Als u op een knooppunt in een Tableau Server-installatie geen schijfruimte meer hebt, kunnen de prestaties onregelmatig zijn. Mogelijk hebt u dan geen toegang meer tot Tableau Server of de TSM-webinterface. Zie [Problemen met schijfruimtegebruik op Tableau Server-knooppunten oplossen](https://help.tableau.com/current/server/nl-nl/trouble_disk_space.htm)de Tableau-knowledgebase.

Dit zijn de factoren die van invloed zijn op de vereisten voor schijfruimte en de locatie waar Tableau Server installeert:

## Schijfgrootte en type partitie

Het type partitie dat u op uw Tableau Server-schijf gebruikt, kan van invloed zijn op de hoeveelheid ruimte die beschikbaar is voor uw Tableau Server-installatie.

- Master Boot Record-partities (MBR) ondersteunen partities en harde schijven tot 2 terabyte (2 T) en kunnen worden gebruikt op opstartbare schijven.
- GUID-partitietabellen (GPT) ondersteunen partities en harde schijven tot 18 exabytes groot, maar kunnen niet worden gebruikt op opstartbare schijven. Deze zijn een goede keuze als u Tableau Server op een extra schijf installeert, omdat ze veel schijfruimte bieden, waardoor bedrijven in de loop van de tijd kunnen opschalen.

## Extracten naar Tableau Server publiceren

Bedenk hoeveel extracten naar Tableau Server worden gepubliceerd en hoe groot de extracten zullen zijn. Test uw behoeften door verschillende extracten naar Tableau Server te publiceren en vervolgens de gebruikte schijfruimte te controleren. Met deze hoeveelheid schijfruimte kunt u berekenen hoeveel extracten er in de loop van de tijd naar Tableau Server worden gepubliceerd en hoe groot elk bestaand extract wordt.

## Extracten vernieuwen

Houd rekening met de ruimte die de temp-directory nodig heeft tijdens een extractvernieuwing. De temp-directory, waarin een extract wordt opgeslagen tijdens een vernieuwing, kan tot drie keer de uiteindelijke bestandsgrootte van het extract in beslag nemen.

## Veel werkmappen maken

Als u werkmappen gebruikt, moet u rekening houden met het aantal werkmappen dat naar Tableau Server wordt gepubliceerd. Individuele werkmappen nemen doorgaans weinig schijfruimte in beslag. Als u echter verwacht dat er duizenden werkmappen worden gepubliceerd, hebt u mogelijk extra schijfruimte nodig voor die werkmappen.

## Loggen

Ter ondersteuning van het dagelijks beheer en de probleemoplossing maakt Tableau Server logbestanden aan. Afhankelijk van het niveau waarop de logboekregistratie is geconfigureerd, kan dit een aanzienlijke impact hebben op de hoeveelheid schijfruimte die op de Tableau Server-computer nodig is.

## Back-up maken en herstellen

De vrije schijfruimte die nodig is om een back-up te maken, is afhankelijk van de hoeveelheid data in de opslagplaats- en bestandsarchief-services van Tableau Server, en hun collocatie met de tabadmincontroller-service. Tijdens back-ups worden de achtergrondtaken voor het opschonen van oude extracten tijdelijk gepauzeerd. Dit betekent dat als u tijdens een back-up extracten vernieuwt, extra bestanden blijven staan. Hierdoor wordt meer schijfruimte gebruikt. Als het maken van een back-up lang duurt of als uw organisatie veel extracten gebruikt die regelmatig worden bijgewerkt, kan dit ertoe leiden dat een aanzienlijke hoeveelheid tijdelijke schijfruimte wordt gebruikt. Deze tijdelijke bestanden worden verwijderd nadat de back-up is voltooid.

In de volgende tabel ziet u de schijfruimtevereisten voor back-ups, afhankelijk van wat door het knooppunt wordt gehost: de opslagplaats, het bestandsarchief, de controller of een combinatie hiervan. In Tableau Server-omgevingen met meerdere knooppunten moet u de vereiste schijfruimte op elk knooppunt schatten.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Opslagplaats</th><th>Bestandsarchief</th><th>Controller</th><th>Vereiste schijfruimte</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x opslagplaatsdata 250 MB</p><p>Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Om de exacte grootte van de data in de opslagplaats te achterhalen, opent u het back-upbestand en gebruikt u de grootte van het bestand workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td><p>1,5x bestandsarchiefdata</p><p>Om een schatting te krijgen van de hoeveelheid bestandsarchiefdata (extracten, flows enz.), controleert u de grootte van de directory <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 2,5x bestandsarchiefdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt="Vinkje geeft aan dat het gelukt is."></td><td>3x opslagplaatsdata + 250 MB + 1,5x bestandsarchiefdata</td></tr></tbody></table>

#### Vereisten voor schijfruimte herstellen

U hebt voldoende schijfruimte nodig om het databaseherstelproces succesvol te laten verlopen.

Tableau Server herstellen:

- Op controller-knooppunten hebt u vrije ruimte nodig die minimaal gelijk is aan de grootte van het back-uparchief.
- Op opslagplaats-knooppunten hebt u vrije ruimte nodig die minimaal drie keer zo groot is als de opslagplaatsdata in het back-uparchief, plus 250 MB, plus de grootte van de pgsql-datadirectory.
- Op bestandsarchief-knooppunten hebt u vrije ruimte nodig die minimaal twee keer zo groot is als de map data-engine in het back-uparchief.

## Sites exporteren en importeren

Het exporteren en -importeren van sites vereist voldoende schijfruimte, net als back-ups en herstelprocessen. U moet minimaal voldoende ruimte hebben voor het geëxporteerde bestand. U kunt de vereisten voor Back-up maken en herstellen gebruiken als richtlijn voor de hoeveelheid schijfruimte die nodig is bij het exporteren en importeren van sites.

Het exportbestand wordt gegenereerd in de directory die is gedefinieerd in de TSM-variabele `basefilepath.site_export.exports`. Zie [tsm sites export](https://help.tableau.com/current/server/nl-nl/cli_sites_tsm.htm#TSMExport) voor meer informatie.

Zie [tsm-bestandspaden](https://help.tableau.com/current/server/nl-nl/cli_default_filepaths_tsm.htm) voor meer informatie over bestandspaden en hoe u deze kunt wijzigen.