---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e8db76feade4db9f203c211a817b46ef18a99de4d84b124228ad61d87631c2
title: Externe opslagplaats Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_repo.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_repo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9ec9698fb5704bc2a69b9189d293f4f0290c21bd374d97c7311c257b4f15f4f
description: Overview of the Tableau Server External Repository on a PostgreSQL database.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Externe opslagplaats Tableau Server

De Tableau Server-opslagplaats is een PostgreSQL-database waarin data worden opgeslagen over alle gebruikersinteracties, zoals bijvoorbeeld extractvernieuwingen.

De opslagplaats kan lokaal worden geïnstalleerd op dezelfde knooppunten als de Tableau Server, of extern:

- **Lokale opslagplaats:** de PostgreSQL-database wordt lokaal geïnstalleerd en geïmplementeerd, wat betekent dat deze samen met Tableau Server wordt geïmplementeerd.
- **Externe opslagplaats:** de PostgreSQL-database wordt extern geïmplementeerd. De externe opslagplaats kan worden geïnstalleerd op Amazon RDS, Azure Database, Google Cloud of als een stand-alone installatie.

Voor meer informatie over Tableau Server-opslagplaats in het algemeen raadpleegt u:

- [Over het Tableau Server-datawoordenboek](https://help.tableau.com/current/server-linux/nl-nl/data_dictionary.htm)
- [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm)

De ondersteunde hosts voor de externe opslagplaats zijn:

- Amazon RDS - vanaf versie 2019.3
- Azure Database - vanaf versie 2020.4
- Stand-alone PostgreSQL-instantie - vanaf versie 2021.2
- Google Cloud SQL voor PostgreSQL-instantie - vanaf versie 2021.4

Dit onderwerp biedt een overzicht van de externe opslagplaats voor Tableau Server.

## Overwegingen over externe opslagplaats

Amazon RDS en Azure Database bieden betere schaalbaarheid, betrouwbaarheid, hoge beschikbaarheid en ingebouwde beveiliging voor PostgreSQL. Door nauwere integratie met deze cloudaanbiedingen kunt u profiteren van deze extra voordelen.

Als u een stand-alone PostgreSQL-instantie instelt, moet u zo nodig hoge beschikbaarheid en schaalbaarheid instellen en beheren.

**Belangrijk:** Wijzig de opslagplaats niet rechtstreeks. Dit kan Tableau Server onbruikbaar maken. Eventuele wijzigingen die de klant aanbrengt in de opslagplaats zorgen ervoor dat uw installatie niet meer wordt ondersteund door Tableau.

### Cloudplatform

Wanneer u een cloudplatform gebruikt om uw externe opslagplaats te hosten, hebt u de mogelijkheid om PostgreSQL-instanties op een gehoste infrastructuur uit te voeren en deze zelf te beheren, of te kiezen voor de volledig beheerde serviceoptie.

- **Zelf beheerd:** zelf PostgreSQL-instanties op een gehoste infrastructuur instellen en beheren. Als u bijvoorbeeld AWS als cloudplatform gebruikt, kunt u EC2-instanties gebruiken om PostgreSQL-instanties uit te voeren, te beheren en te onderhouden.
- **Volledig beheerd:** selecteer een volledig beheerde service. Als u bijvoorbeeld AWS als cloudplatform gebruikt, kunt u de RDS-optie gebruiken om uw externe opslagplaats te hosten.

Een van de belangrijkste overwegingen bij de keuze tussen zelfbeheer en volledig beheer is dat u bij een zelfbeheerde optie de meeste controle hebt, maar dat u daarmee ook verantwoordelijk bent voor het onderhouden van de VM's en veel beheertaken voor de database. Een volledig beheerde optie biedt een gemakkelijke installatie, configuratiebeheer en onderhoud.

Hier is een uitgebreidere lijst met dingen waar u bij de keuze rekening mee moet houden:

- Installatie- en onderhoudsvereisten.
- Opties voor hoge beschikbaarheid en noodherstel
- Mogelijkheden voor prestaties, schaalbaarheid en monitoren
- Beveiligingsonderhoud
- Operationele kosten, servicekosten, personeelskosten.

Hier ziet u een voorbeeld hoe de twee opties voor Azure kunnen worden vergeleken op de Microsoft-site: [De juiste PostgreSQL-serveroptie in Azure kiezen](https://docs.microsoft.com/nl-nl/azure/postgresql/overview-postgres-choose-server-options),

## Vereisten

- Uw Tableau Server moet de volgende versies gebruiken:
    
    - 2019.3 of later voor gebruik met AWS
    - 2020.4 of later voor gebruik met Azure.
        
        Voor de juiste versie van PostgreSQL raadpleegt u [Azure Database voor PostgreSQL Flexible Server.](https://azure.microsoft.com/nl-nl/updates/azure-database-for-postgresql-flexible-server-now-in-preview/)
    - 2021.2 of later voor gebruik met een stand-alone PostgreSQL-instantie. (Kan worden gebruikt voor onsite, Azure VM- of AWS EC2-installaties.)
    - 2021.4 of later voor gebruik met Google Cloud voor zowel een PostgreSQL-instantie als een stand-alone PostgreSQL op Google Cloud VM.
- Op uw Tableau Server moeten de Advanced Management\-toetsen zijn geactiveerd.
- Afhankelijk van waar u de externe opslagplaats wilt hosten, moet u bekend zijn met een van de volgende dingen:
    
    - Amazon RDS-database installeren beheren.
    - Azure-database installeren en beheren.
    - PostgreSQL-database installeren en beheren als een stand-alone installatie.
    - Google Cloud PostgreSQL-instantie instellen en beheren

## Revisiegeschiedenis

U moet de juiste versie van PostgreSQL voor een stand-alone Tableau Server-opslagplaats gebruiken. De volgende tabel toont de compatibiliteit van Tableau Server-versies.

**Opmerking:** de maximale compatibiliteitsversie voor elke Tableau Server-versie is de minimale hoofdversie of een kleine update daarvan. Als de minimale compatibele versie van PostgreSQL bijvoorbeeld 17.7 is, is de maximale compatibele versie 17.x, waarbij <x> gelijk is aan of hoger is dan 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versies</th><th>Minimaal compatibele versies van PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16 <p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## Topologie

**Het onderstaande diagram is een samenvatting van de Tableau Server-topologie met Externe opslagplaats.**

![Een diagram dat de architectuur van een implementatie van een Tableau-server weergeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau-server-external-repository-topology-summary.png)

**Het onderstaande diagram is een gedetailleerde versie van de Tableau Server-topologie met Externe opslagplaats en toont alle processen die op elk knooppunt zijn geïnstalleerd.**

![Een diagram dat de architectuur van een implementatie van een Tableau-server weergeeft.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tableau-server-external-repository-topology-detailed.png)

## De externe opslagplaats beheren

### Licentiebeheer

Om deze functie in te schakelen moet u Advanced Management op Tableau Server activeren. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie. Als u geen Advanced Management hebt of als de licentie is verlopen, ziet u het volgende gedrag:

- Als u tijdens de installatie probeert Tableau Server te configureren voor het gebruik van een externe opslagplaats, ziet u een foutmelding. U kunt de installatie echter wel voortzetten en Tableau Server-opslagplaats wordt lokaal geïnstalleerd. Bij installaties op één server wordt de opslagplaats op dezelfde machine geïnstalleerd als Tableau Server. Bij installaties met meerdere knooppunten wordt de opslagplaats geïnstalleerd op een van de knooppunten van uw Tableau Server-cluster.
- Als u op uw Tableau Server-installatie al een externe Tableau Server-opslagplaats gebruikt en de Advanced Management\-licentie verloopt, kan de server niet opnieuw opstarten. Als u geen Advanced Management\-mogelijkheden hebt, maar wel een geldige licentie voor Tableau Server hebt, kunt u nog steeds een back-up maken. U kunt de externe opslagplaats ook migreren naar een lokale opslagplaats waarvoor Advanced Management niet is vereist, om uw server weer in bedrijf te stellen. Voor meer informatie over de migratie van een externe opslagplaats naar een lokale opslagplaats raadpleegt u [Tableau Server-opslagplaats opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_reconfigure.htm).

### Ondersteunde migratiescenario's

- Uw opslagplaats van lokaal naar extern verplaatsen.
- Uw opslagplaats van extern naar lokaal verplaatsen.

### Back-up maken en herstellen

Als u alleen een externe opslagplaats hebt geconfigureerd:

Het back-up- en herstelproces blijft hetzelfde voor zowel de lokale als de externe opslagplaats, en verloopt zoals beschreven in het onderwerp [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm).

- De back-up- en herstelopdrachten werken op dezelfde manier voor zowel de lokale als de externe opslagplaats. Voor een back-up waarbij Tableau Server een externe opslagplaats gebruikt, is meer schijfruimte nodig. Houd hier rekening mee bij het configureren van uw schijfruimte.
- De standaardlocatie en andere ondersteunde locaties voor het opslaan van het back-upbestand zijn hetzelfde, ongeacht of de opslagplaats lokaal of extern is.

De volgende uitzonderingen zijn van toepassing op Tableau-servers die gebruikmaken van een externe opslagplaats:

- Aangepaste gebruikersaccounts die in de externe Tableau Server-opslagplaats worden gemaakt, worden opgenomen in het herstel, maar de wachtwoorden voor de aangepaste gebruikersaccounts niet. Nadat het herstel is voltooid, moeten de wachtwoorden opnieuw worden geconfigureerd. Aangepaste gebruikersaccounts zijn gebruikersaccounts voor PostgreSQL-databases, die door SQL of andere databaseclientsoftware worden gebruikt om verbinding te maken met de PostgreSQL-database.
    
    **Opmerking:** deze aangepaste accounts zijn voor de veiligheid uitgeschakeld, maar u kunt dit opnieuw configureren.
- Configuratie en topologie mogen niet in de back-up worden opgenomen. Voor meer informatie over het exporteren van instellingen voor configuratie en topologie raadpleegt u [Een volledige back-up maken van Tableau Server en Tableau Server herstellen](https://help.tableau.com/current/server-linux/nl-nl/backup_restore.htm).

**Als u zowel Extern bestandsarchief als Externe bestandsopslag hebt geconfigureerd:**

Als u zowel Extern bestandsarchief als Externe bestandsopslag voor Tableau Server hebt geconfigureerd, hebt u een aantal opties. Met deze opties kunt u profiteren van de mogelijkheden voor back-ups van momentopnamen op de cloudplatforms die u mogelijk gebruikt om de externe opslagplaats en het bestandsarchief te hosten. Voor meer informatie en gedetailleerde stapsgewijze instructies raadpleegt u [Back-up maken en terugzetten met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm).

### SSL-verbindingen

U kunt ervoor kiezen om wel of geen TLS/SSL-verbindingen van Tableau Server met de externe opslagplaats te vereisen.

Als u geen versleutelde verbindingen hoeft te gebruiken, moet u de externe opslagplaats configureren om niet-versleutelde verbindingen toe te staan en de optie `-no-ssl` gebruiken wanneer u de externe opslagplaats voor Tableau Server configureert. Zie [tsm topology external-services repository enable](https://help.tableau.com/current/server-linux/nl-nl/cli_topology_tsm.htm#TSMExternalRepoEnable) voor meer informatie.

Als u SSL op een tijdstip na de installatie wilt in- of uitschakelen, gebruikt u [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm#postres-ssl-enable) of [tsm security repository-ssl disable](https://help.tableau.com/current/server-linux/nl-nl/cli_security_tsm.htm#sm%20security%20repository-ssl%20disable). Deze optie is beschikbaar vanaf 2021.4.

#### Het SSL-certificaat bijwerken

Als u als onderdeel van een geplande vervaldatum van het SSL-certificaat van de RDS of Azure Database, Google Cloud PostgreSQL-instantie of een stand-alone PostgreSQL-instantie de instantie moet bijwerken met het nieuwe certificaatbestand, moet u ook de instellingen van Tableau Server bijwerken om het nieuwe certificaatbestand te gebruiken. U kunt dit doen door het nieuwste bestand te downloaden en de opdracht _tsm topology external-services repository replace-host_ uit te voeren en het nieuwe certificaatbestand te verstrekken.

## Overwegingen voor hoge beschikbaarheid

Tableau Server beheert of configureert geen hoge beschikbaarheid voor de externe opslagplaats.

- **AWS:** Amazon RDS biedt functies waarmee u hoge beschikbaarheid kunt bieden en failover kunt beheren. Zie [Amazon RDS – hge beschikbaarheid](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html) voor meer informatie.
- **Azure:** Azure biedt functies waarmee u hoge beschikbaarheid kunt bieden en failover kunt beheren. Zie [Azure Database – hoge beschikbaarheid](https://docs.microsoft.com/nl-nl/azure/postgresql/concepts-hyperscale-high-availability) voor meer informatie.
- **Google Cloud:** Google Cloud biedt functies waarmee u hoge beschikbaarheid kunt bieden en failover kunt beheren. Zie [Google Cloud – hoge beschikbaarheid](https://cloud.google.com/sql/docs/postgres/high-availability) voor meer informatie.
- **Stand-alone PostgreSQL-instantie:** PostgreSQL biedt diverse functies waarmee u hoge beschikbaarheid kunt bieden en failover kunt beheren. Zie [Hoge beschikbaarheid van PostgreSQL](https://www.postgresql.org/docs/current/high-availability.html) voor meer informatie.

## Overwegingen bij upgrades

Dit is alleen van toepassing als u de configuratie voor Externe opslagplaats met Tableau Server gebruikt.

Als u een externe opslagplaats gebruikt, moet u mogelijk extra stappen uitvoeren bij het upgraden:

- **Geen versiewijziging**: als er in PostgreSQL geen versiewijziging is, zijn er geen speciale acties vereist.
- **Kleine versiewijziging**: als er in PostgreSQL een kleine versiewijziging is, moet u uw externe opslagplaats bijwerken voordat u Tableau Server bijwerkt. In de meeste gevallen zijn hiervoor methoden beschikbaar. Welke methode u gebruikt, is afhankelijk van de locatie van uw opslagplaats en valt buiten het bereik van deze documentatie.
- **Grote versiewijziging**: als er in PostgreSQL een grote versiewijziging is, moet u de stappen uitvoeren die in worden beschreven in [Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_upgrade_postgres.htm).
    
    De stappen zijn:
    
    1. Een nieuwe instantie van PostgreSQL DB maken. Zie voor meer informatie:
        - [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_RDS.htm)
        - [Een Azure Database PostgreSQL-instantie maken op Azure](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_Azure.htm)
        - [Een Cloud SQL voor een PostgreSQL-instantie op Google Cloud maken](https://cloud.google.com/sql/docs/postgres/create-instance)
        - [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
    2. Een configuratiebestand maken en het SSL-certificaatbestand downloaden voor de nieuwe instantie die u in stap 1 hebt gemaakt.
    
    Tijdens de upgrade moet u Tableau Server met behulp van het configuratiebestand naar de nieuwe instantie verwijzen. Tijdens het upgradeproces wordt de inhoud van uw huidige externe opslagplaats naar de nieuwe instantie gemigreerd. Zie [Tableau Server upgraden met externe opslagplaats voor een nieuwe belangrijke versie van PostgreSQL](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_upgrade_postgres.htm) voor meer informatie.

## De status van de opslagplaats monitoren

Op de TSM-statuspagina wordt de externe Tableau Server-service weergegeven als een extra knooppunt voor uw Tableau Server-installatie.

![Tableau Server-processen en hun statussen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_external_repo_tsm_status.png)

Op het tabblad Topologie wordt aangegeven of er externe Tableau Server-services zijn geconfigureerd:

![Een configuratiepagina in Tableau Server met een lijst met externe services.](/tableau/current/nl-nl/server-linux/nl-nl/Img/server_external_repo_topology.png)

## Logboeken ophalen

De logboeken van Tableau Server omvatten geen logboeken uit de externe opslagplaats. U kunt op de volgende manieren de logboeken voor uw instantie ophalen:

- **AWS:** voor informatie over het instellen van logboekregistratie voor uw Amazon RDS voor PostgreSQL-instantie raadpleegt u [PostgreSQL-databaselogboekbestanden](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.html).
- **Azure:** voor informatie over het instellen van logboekregistratie voor uw Azure Database voor PostgreSQL-instantie raadpleegt u [Logboeken in Azure Database voor PostgreSQL.](https://docs.microsoft.com/nl-nl/azure/postgresql/concepts-server-logs)
- **Google Cloud:** voor informatie over het bekijken en raadplegen van logboeken voor uw PostgreSQL-instantie raadpleegt u [Cloud SQL-logboekregistratie](https://cloud.google.com/sql/docs/postgres/logging).
- **Stand-alone PostgreSQL-instantie:** voor informatie over het instellen van logboekregistratie voor uw stand-alone PostgreSQL-instantie raadpleegt u [Foutrapportage en -registratie](https://www.postgresql.org/docs/12/runtime-config-logging.html).

## Volgende stappen

- U kunt op een van de volgende manieren een PostgreSQL-database-instantie maken:
    
    - Zie [Een PostgreSQL DB-instantie maken in AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_RDS.htm) voor meer informatie.
    - [Een Azure Database PostgreSQL-instantie maken op Azure](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_Azure.htm)
    - [Een PostgreSQL-instantie maken in Google Cloud](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_gcp.htm)
    - [Een PostgreSQL-database maken als een stand-alone-installatie](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_configure_standalone.htm)
- [Tableau Server installeren met externe PostgreSQL-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_new_install.htm)
- [Tableau Server-opslagplaats opnieuw configureren](https://help.tableau.com/current/server-linux/nl-nl/server_external_repo_reconfigure.htm)
    
    - Migreren van lokaal naar extern
    - Migreren van extern naar lokaal

## Andere artikelen in deze sectie