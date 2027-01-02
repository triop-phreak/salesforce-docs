---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 998009ff4a169aadb71c0d77c8ee878845cf8acb532044a85a59a42dd583bb37
title: rmtadmin-opdrachtregelprogramma
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee8cb9c038b3a1c22772d390b71fb5c6b110c1022ed10c65c1b1db483200aa8e
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# rmtadmin-opdrachtregelprogramma

Resource Monitoring Tool heeft een opdrachtregelinterface, `rmtadmin.cmd`, die zich bevindt in de installatiemap. De standaardinstallatiemap is:

- RMT-server `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agent: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Opmerking:** u moet de opdrachtprompt als beheerder uitvoeren om deze opdrachten succesvol te kunnen uitvoeren.

> `rmtadmin` is inbegrepen in zowel de installatie van **RMT-servers** als die van **agents**. De opdracht is afhankelijk van de vraag of u het `rmtadmin`\-opdrachtregelprogramma voor de RMT-server of voor de agent gebruikt. De `users`\-opdracht bijvoorbeeld werkt alleen vanaf de _RMT-server_. De `ziplogs`\-opdracht is overal beschikbaar, maar bevat alleen de logbestanden van de toepassing waarop de opdracht wordt uitgevoerd.

Hier zijn de opdrachten die kunnen worden gebruikt met de opdrachtregel `rmtadmin`:

**Opmerking:** bij `rmtadmin` \-opdrachten worden zowel positieparameters als opties gebruikt.  
De positieparameters moeten alleen met behulp van de waarden worden opgegeven. U hoeft het eigenlijke trefwoord niet op te geven. Het optietrefwoord en de waarde moeten worden opgegeven met een gelijkteken.  
Voorbeeld:  
`rmtadmin <command> <positional parameter value> --<option keyword>**=**<value>`

- [rmtadmin add-user](#rmtadmin_add-user)
- [rmtadmin agents](#rmtadmin_agents)
- [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file)
- [rmtadmin cleanup](#rmtadmin-cleanup)
- [rmtadmin create-admin-user](#rmtadmin-create-admin-user)
- [rmtadmin create-env](#rmtadmin-create-env)
- [rmtadmin delete-env](#rmtadmin-delete-env)
- [](#rmtadmin-data-access)[rmtadmin data-access](#rmtadmin-data-access)
- [rmtadmin delete-env-data](#rmtadmin_delete_env_data)
- [rmtadmin delete-server](#rmtadmin-delete-server)
- [rmtadmin delete-server-data](#rmtadmin-delete-server-data)
- [rmtadmin delete-user](#rmtadmin_delete-user)
- [rmtadmin deregister-agent](#rmtadmin-deregister-agent)
- [rmtadmin environments](#rmtadmin-environments)
- [rmtadmin get](#rmtadmin_get)
- [rmtadmin get-user](#rmtadmin_get-user)
- [rmtadmin help](#rmtadmin_help)
- [](#rmtadmin_master_setup)[rmtadmin master-setup](#rmtadmin_master_setup)
- [rmtadmin passwd](#rmtadmin_passwd)
- [rmtadmin query](#rmtadmin_query)
- [rmtadmin register](#rmtadmin_register)
- [rmtadmin restart](#rmt_restart)
- [rmtadmin rotate-mq-certificate](#rmtadmin_rotate_mq_cert-agent)
- [rmtadmin rotate-mq-certificates](#rmtadmin_rotate_mq_certs)
- [rmtadmin servers](#rmtadmin-servers)
- [rmtadmin service-setup](#rmtadmin-service-setup)
- [rmtadmin set](#rmtadmin_set)
- [rmtadmin start](#rmtadmin_start)
- [rmtadmin stop](#rmtadmin_stop)
- [rmtadmin status](#rmtadmin_status)
- [rmtadmin test-env](#rmtadmin_test_env)
- [rmtadmin update-baseline](#rmtadmin-update-baseline)
- [rmtadmin update-env](#rmtadmin-update-env)
- [rmtadmin users](#rmtadmin_users)
- [rmtadmin version](#rmtadmin_version)
- [rmtadmin ziplogs](#rmtadmin_ziplogs)

In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het veranderen van termen op bepaalde plaatsen een verandering kan veroorzaken die tot het verlies van functionaliteit leidt, handhaven we de bestaande terminologie. U kunt de termen dus nog steeds zien in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en op andere, Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

## rmtadmin add-user

**Opmerking:** toegevoegd in versie 2024.2.

Maakt een gebruikersaccount aan met de opgegeven gebruikersnaam, indien deze nog niet bestaat.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin add-user [options][global option]`

### Opties

\--username

De gebruikersnaam voor het nieuwe gebruikersaccount dat wordt toegevoegd.

\--auth-mode

De verificatiemodus voor het nieuwe gebruikersaccount. De waarde is `Local` of `Delegated`.

\--password

Het wachtwoord voor het gebruikersaccount. Alleen vereist als de auth-mode is ingesteld op `Local`.

\--password-file

Het pad naar het bestand met het wachtwoord voor het gebruikersaccount. U kunt dit gebruiken als u het wachtwoord niet rechtstreeks wilt typen en het wachtwoord wilt opslaan in een bestand dat voor iedereen toegankelijk is. Alleen vereist als de auth-mode is ingesteld op Local.

Rollen

\--download-log-bundles

Optioneel. Geeft de gebruiker het recht om logboekbundels te downloaden.

\--download-tds-files

Optioneel. Geeft de gebruiker het recht om TDS-bestanden te downloaden.

\--generate-chargeback-report

Optioneel. Geeft de gebruiker het recht om een terugboekingsrapport te genereren.

\--environment-management

Optioneel. Geeft de gebruiker het recht om de omgeving te beheren.

\--user-management

Optioneel. Geeft de gebruiker het recht om gebruikers te beheren.

\--webhook-management

Optioneel. Geeft de gebruiker het recht om webhooks te beheren.

**Voorbeeld:**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Opmerking**: de lokale verificatiemodus is uitgeschakeld als de configuratiesleutel `DisableLocalAuthentication` is ingesteld op true.

## rmtadmin agents

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee wordt een lijst weergegeven met alle geregistreerde agents op Tableau Server-knooppunten voor alle omgevingen.

Zo kunt u gemakkelijke zien waar op Tableau Server de Resource Monitoring Tool\-agent is geïnstalleerd.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin agents [options][global option]`

### Opties

\--env

Optioneel: gebruik deze optie om de lijst met agents voor de specifieke omgeving te bekijken. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

\--keys

Optioneel: de agentsleutel wordt in de uitvoer opgenomen.

**Voorbeeld:** `rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee wordt het bootstrap-bestand gemaakt en opgeslagen dat wordt gebruikt om agents op Tableau Server-knooppunten te registreren.

Er wordt een bootstrap-bestand gemaakt en opgeslagen in het opgegeven absolute pad of relatieve pad. Relatieve paden worden omgezet naar de huidige werkmap.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin bootstrap-file [options][global option]`

### Opties

\--env

Vereist. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.  
De agent op een Tableau Server-knooppunt kan slechts bij één omgeving tegelijk zijn geregistreerd.

\--filename

Optioneel. Het absolute of relatieve pad, met inbegrip van de bestandsnaam. De relatieve paden worden omgezet naar de huidige werkmap. Als dit niet is opgegeven, wordt de standaarduitvoerbestandsnaam gebruikt.

\--force

Optioneel. Hiermee wordt het bestaande bestand met dezelfde naam overschreven.

**Voorbeeld:** `rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee worden logboekbestanden die ouder zijn dan een bepaald aantal dagen verwijderd. Standaard worden logbestanden die ouder zijn dan 31 dagen verwijderd.

**Deze opdracht geldt zowel op de RMT-server als op de agent.**

**Opmerking:** als de Resource Monitoring Tool\-processen actief zijn, worden de actieve logbestanden niet door de opdracht opgeschoond. Als u er zeker van wilt zijn dat alle bestanden worden verwijderd, moet u RMT stoppen met de opdracht [rmtadmin\_stop](#rmtadmin_stop) en vervolgens opschoning uitvoeren met behulp van de volgende opdracht: `rmtadmin cleanup --log-files-retention=0` en de processen vervolgens opnieuw starten met de opdracht [rmtadmin\_start](#rmtadmin_start).

### Overzicht

`rmtadmin cleanup [option][global option]`

### Optie

\--log-files-retention

Optioneel. Hiermee worden de logbestanden die ouder zijn dan het opgegeven aantal dagen verwijderd.

**Voorbeeld:** `rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Versie:** toegevoegd in versie 2022.1

Hiermee wordt een initiële beheerder-gebruiker gemaakt als er geen andere gebruikers bestaan.

**Opmerking:** vanaf versie 2023.1 kunt u meerdere beheerder-gebruikers maken.

**Deze opdracht is alleen beschikbaar op de RMT-server.**

### Overzicht

`rmtadmin create-admin-user [options][global option]`

### Opties

\--username

Optioneel. De gebruikersnaam voor het account van de beheerder-gebruiker. Standaard ingesteld op 'admin' als dit niet is opgegeven.

\--password

Vereist. Het wachtwoord voor het account van de beheerder-gebruiker.

\--password-file

Optioneel. Het pad naar het bestand met het wachtwoord voor het account van de beheerder-gebruiker. U kunt dit gebruiken als u het wachtwoord niet rechtstreeks wilt typen en het wachtwoord wilt opslaan in een bestand dat voor iedereen toegankelijk is.

**Voorbeeld:** `rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee wordt een nieuwe omgeving gemaakt.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin create-env [options][global option]`

### Opties

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Optie</th><th>Vereist?</th><th>Standaard</th><th>Beschrijving</th></tr></thead><tbody><tr><td>--name</td><td>ja</td><td>N.v.t.</td><td>De naam van de omgeving.</td></tr><tr><td>--gateway-url</td><td><p>ja</p><p>&nbsp;</p></td><td>N.v.t.</td><td><p>URL die wordt gebruikt om toegang te krijgen tot de gateway van Tableau Server.</p></td></tr><tr><td>--version</td><td>ja</td><td>N.v.t.</td><td>De Tableau Server-versie die door deze omgeving wordt gemonitord.</td></tr><tr><td>--non-interactive</td><td><p>Nee</p><p></p></td><td>Interactieve prompts zijn standaard ingeschakeld.</td><td>Hiermee worden alle interactieve prompts uitgeschakeld.</td></tr><tr><td>--no-test</td><td><p>Nee</p><p></p></td><td>API-verbindingstests en verbindingstests voor opslagplaatsen zijn standaard ingeschakeld.</td><td>Hiermee schakelt u het testen van API-verbindingen en opslagplaatsverbindingen uit.</td></tr><tr><td>--api-username</td><td>Nee</td><td>Null</td><td>Gebruikersnaam van het account dat wordt gebruikt om verbinding te maken met Tableau Server-API's. Het gebruikersaccount moet een Tableau Server-beheerder zijn met toegang tot alle Tableau Server-sites.</td></tr><tr><td>--api-password</td><td><p>Nee</p><p>(Als u de gebruikersnaam van de Tableau-API opgeeft, geeft u het wachtwoord op of geeft u het bestandspad en het bestand met het wachtwoord op)</p></td><td><p>Null</p></td><td><p>Wachtwoord van het Tableau Server API-gebruikersaccount dat wordt gebruikt om verbinding te maken met Tableau Server-API's.</p></td></tr><tr><td>--api-password-file</td><td>Nee</td><td>Null</td><td>Het pad naar het bestand en de naam van het bestand met het wachtwoord van het Tableau Server API-gebruikersaccount.</td></tr><tr><td>--repository-server</td><td>ja</td><td><p>Null</p></td><td>Dit is de servernaam voor de PostgreSQL-database die met Tableau Server is geïnstalleerd.</td></tr><tr><td>--repository-database</td><td>ja</td><td>Null</td><td>Dit is de naam van de PostgreSQL-database die met Tableau Server wordt geïnstalleerd.</td></tr><tr><td>--repository-port</td><td>ja</td><td>Null</td><td>Het poortnummer van de Tableau Server-opslagplaatsdatabase.</td></tr><tr><td>--repository-username</td><td>ja</td><td>Null</td><td><p>Gebruikersnaam die wordt gebruikt om verbinding te maken met de PostgreSQL-database die met de Tableau Server-opslagplaats wordt geïnstalleerd.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> heeft om prestatieredenen rechtstreeks toegang tot de Tableau Server-opslagplaatsdatabase. Om dit te laten werken, moet toegang tot de opslagplaats worden ingeschakeld, met een wachtwoord voor de databasegebruiker van het type <b>Alleen-lezen</b>. Zie <a href="https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#Get" class="xref">Toegang tot de Tableau-opslagplaats inschakelen</a> voor meer informatie.</p></td></tr><tr><td>--repository-password</td><td>ja</td><td>Null</td><td><p>Wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de PostgreSQL-database die met Tableau Server wordt geïnstalleerd.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> heeft om prestatieredenen rechtstreeks toegang tot de Tableau Server-opslagplaatsdatabase. Om dit te laten werken, moet toegang tot de opslagplaats worden ingeschakeld, met een wachtwoord voor de databasegebruiker van het type <b>Alleen-lezen</b>. Zie <a href="https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#Get" class="xref">Toegang tot de Tableau-opslagplaats inschakelen</a> voor meer informatie.</p></td></tr><tr><td>--repository-password-file</td><td>Nee, maar vereist als u het wachtwoord niet rechtstreeks in de opdrachtprompt of in een script opgeeft.</td><td>Null</td><td>Het pad met inbegrip van de bestandsnaam met het wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de PostgreSQL-database die met Tableau Server wordt geïnstalleerd.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nee</p></td><td>Prefer</td><td><p>SSL-modus voor Tableau Server-opslagplaats:</p><p>Met <b>Prefer</b> geeft u aan dat u een voorkeur hebt voor SSL, en met <b>Required</b> dat u SSL vereist om verbinding te maken met de Tableau-opslagplaats.</p><p>Kies <b>Disable</b> (uitschakelen) als u SSL nooit wilt gebruiken voor verbindingen met om Tableau Server-opslagplaatsen.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nee</p></td><td>Null</td><td>Wanneer u Tableau Server PostgreSQL configureert om directe verbindingen toe te staan, maakt Tableau Server een certificaat en sleutels. U kunt ervoor kiezen om de vingerafdruk op te geven voor het certificaat dat is gegenereerd door Tableau Server, of u kunt het <b>server.crt</b>-bestand naar de Resource Monitoring Tool Server-machine kopiëren. Als u ervoor kiest om het certificaatbestand te kopiëren, hoeft u de vingerafdruk niet te verstrekken. Zie <a href="https://help.tableau.com/current/server/nl-nl/ssl_config_direct_cx.htm" class="xref">Postgres SSL configureren om directe verbindingen van clients toe te staan</a> voor meer informatie.</td></tr></tbody></table>

**Voorbeeld:** `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Opmerking:** toegevoegd aan versie 2022.3

Hiermee schakelt u toegang tot de PostgreSQL-database in of uit. Let op: toegang tot de PostgreSQL-database is vereist vanaf versie 2022.3 voor Resource Monitoring Tool om alle bewakingsdata van Tableau Server succesvol te kunnen verzamelen.

**Deze opdracht werkt alleen op de RMT-server**

**Opmerking:** de PostgreSQL-database moet opnieuw worden gestart om deze configuratie van kracht te laten worden.

### Overzicht

`rmtadmin data-access [positional parameter][options] [global option]`

### Positieparameter

mode

Vereist. De modus die moet worden gebruikt voor externe datatoegang tot de PostgreSQL-database. De waarden moeten een van de volgende zijn: _Geen_, _Alleen-lezen_, _Beheerder_. Indien ingesteld op _Geen_, is de datatoegang uitgeschakeld. Met Alleen-lezen en Beheerder kunt u opgeven welk gebruikersaccount moet worden gebruikt om toegang te krijgen tot de database.

### Opties

\--

**Voorbeeld:**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee verwijdert u een specifieke omgeving en alle data die voor die omgeving is verzameld. U verwijdert ook de verbindings- en topologie-informatie over de Tableau Server die door de omgeving wordt bewaakt en u verwijdert alle Resource Monitoring Tool\-agents.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin delete-env [positional parameter][options] [global option]`

### Positieparameter

env

Vereist. Dit is de door het systeem gegenereerde identificatie. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

### Opties

\--confirm

Optioneel. Bevestig dat u de omgeving wilt verwijderen. Als u deze optie niet opgeeft, wordt u gevraagd dit te bevestigen.

\--skip-agent-disconnect

Optioneel. Hiermee wordt het verbreken van de verbinding met de agent overgeslagen en gaat u verder met het deregistreren van de agent. Gebruik deze optie als u denkt dat de agent niet toegankelijk is, bijvoorbeeld als het Tableau Server-knooppunt is verwijderd of als de agent op dat knooppunt is verwijderd.

**Voorbeeld:** `rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Hiermee verwijdert u definitief alle Tableau Server-gerelateerde data die voor een specifieke omgeving zijn verzameld. De omgevingsconfiguratie, Tableau Server-informatie en registratie van de agent worden niet verwijderd.

Met deze optie kunt u gemakkelijk alle bestaande data in een omgeving wissen zonder de omgeving zelf te verwijderen. Nadat de bestaande data zijn verwijderd, worden de nieuwe data die door de agents zijn verzonden, verder verwerkt.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Positieparameter

env

De identificatie van de omgeving waarvan de data moeten worden verwijderd. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

### Optie

\--confirm

Optioneel. Bevestig dat u de omgevingsdata wilt verwijderen. Als u deze optie niet opgeeft, wordt u gevraagd dit te bevestigen.

**Voorbeeld:** `rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee verwijdert u de configuratiedata van het Tableau Server-knooppunt uit de omgeving, verwijdert u de agent op dat knooppunt en verwijdert u alle verzamelde bewakingsdata specifiek voor dat knooppunt.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin delete-server [options][global option]`

### Opties

\--env

Vereist. De identificatie van de omgeving waarmee het Tableau Server-knooppunt is verbonden. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

\--hostname

Vereist om informatie te kunnen verwijderen over één of meer verbonden omgevingen en als **\--all** niet is gespecificeerd.

Dit is de machinenaam van het Tableau Server-knooppunt. Gebruik komma's om meerdere waarden te scheiden als u meer dan één hostnaam opgeeft.

\--all

Optioneel, maar vereist indien **\--hostname** niet is gespecificeerd.

Hiermee verwijdert u de informatie voor alle Tableau Server-knooppunten die met de omgeving zijn verbonden.

\--skip-agent-disconnect

Optioneel. Hiermee wordt het verbreken van de verbinding met de agent overgeslagen en gaat u verder met het deregistreren van de agent. Gebruik deze optie als de agent niet toegankelijk is, bijvoorbeeld als het knooppunt is verwijderd van Tableau Server of als de agent op dat knooppunt is verwijderd.

\--confirm

Bevestig dat u alle informatie over het Tableau Server-knooppunt wilt verwijderen. Als u deze optie niet opgeeft, wordt u gevraagd dit te bevestigen.

**Voorbeeld:** `rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee verwijdert u de data die zijn verzameld van een of meer Tableau Server-knooppunten. De verwijderde data hebben alleen betrekking op de opgegeven knooppunten. Als u _all_ specificeert, worden alle verzamelde data van alle knooppunten verwijderd. De omgevingsconfiguratie, Tableau Server-informatie en registraties van agents worden niet verwijderd.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin delete-server-data [options][global option]`

### Opties

\--env

Vereist. De identificatie van de omgeving waarmee het Tableau Server-knooppunt is verbonden. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

\--hostname

Vereist om informatie te kunnen verwijderen over één of meer verbonden omgevingen en als **\--all** niet is gespecificeerd.

Dit is de machinenaam van het Tableau Server-knooppunt. Gebruik komma's om meerdere waarden te scheiden als u meer dan één hostnaam opgeeft.

\--all

Optioneel, maar vereist indien **\--hostname** niet is gespecificeerd.

Hiermee verwijdert u de bewakingsdata voor alle Tableau Server-knooppunten die met de omgeving zijn verbonden.

\--confirm

Bevestig dat u alle bewakingsdata van de Tableau Server-knooppunten wilt verwijderen. Als u deze optie niet opgeeft, wordt u gevraagd dit te bevestigen.

**Voorbeeld:** `rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Opmerking:** toegevoegd in versie 2024.2.

Verwijdert het gebruikersaccount met de opgegeven gebruikersnaam, indien aanwezig.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin delete-user [options][global option]`

### Opties

\--username

De gebruikersnaam voor het gebruikersaccount dat moet worden verwijderd

**Voorbeeld:**

rmtadmin delete-user --username=<username> 

## rmtadmin deregister

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee verwijdert u de agent uit de omgeving. Er worden geen bewakingsdata meer verzameld van dit knooppunt. Bestaande data blijven behouden en worden niet verwijderd.

**Deze opdracht werkt alleen wanneer deze wordt uitgevoerd op de RMT-agent. Voer deze opdracht uit op de agent die u wilt deregistreren.**

### Overzicht

`rmtadmin deregister [options]`

### Opties

\--confirm

Optioneel. Bevestig dat u de agent wilt deregistreren. Hiermee omzeilt u de bevestigingsprompt.

\--ignore-master-errors

Optioneel. Hiermee worden eventuele fouten genegeerd die optreden tijdens de communicatie met de RTM-server tijdens dit proces.

**Voorbeeld:** `rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee verwijdert u de opgegeven agent uit de omgeving. Er worden geen bewakingsdata meer verzameld van dit knooppunt. Bestaande data blijven behouden en worden niet verwijderd.

**Deze opdracht werkt alleen als deze op de RMT-server wordt uitgevoerd.**

### Overzicht

`rmtadmin deregister-agent [options][global option]`

### Opties

\--env

Vereist als **\--key** niet is opgegeven.

Dit is de identificatie van de omgeving waarin de agent momenteel is geregistreerd. Dit is de door het systeem gegenereerde identificatie. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

\--key

Optioneel als **\--env** is gespecificeerd.

Dit is de agentsleutel. Gebruik komma's om meerdere waarden van elkaar te scheiden. U kunt de sleutelwaarden verkrijgen door de opdracht [rmtadmin agents](#rmtadmin_agents) uit te voeren.

\--hostname

Optioneel. De machinenaam van het Tableau Server-knooppunt waarop de agent is geïnstalleerd. Gebruik komma's om meerdere waarden van elkaar te scheiden.

\--all

Optioneel. Gebruik deze optie om agents op alle knooppunten te deregistreren.

\--ignore-agent-errors

Optioneel. Hiermee worden eventuele fouten genegeerd die optreden als er tijdens dit proces geen verbinding kan worden gemaakt met de agents.

\--skip-agent-disconnect

Optioneel. Hiermee wordt het verbreken van de verbinding met de agent overgeslagen en gaat u verder met het deregistreren van de agent. Gebruik deze optie als u denkt dat de agent niet toegankelijk is, bijvoorbeeld als het knooppunt is verwijderd van Tableau Server of als de agent op dat knooppunt is verwijderd.

\--confirm

Optioneel. Bevestig dat u de agents wilt deregistreren. Als u deze optie niet opgeeft, wordt u gevraagd dit te bevestigen.

**Voorbeeld:** `rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee wordt er een lijst weergegeven met alle omgevingen op de Resource Monitoring Tool\-server.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin environments [global option]`

## rmtadmin get

Hiermee wordt de huidige waarde van de opgegeven configuratiesleutel opgehaald.

Deze opdracht kan zowel op de RMT-server als op de agent worden gebruikt.

### Overzicht

`rmtadmin get <config.key> [global option]`

### Positieparameter

key

Naam van de configuratiesleutel.

**Voorbeeld:** `rmtadmin get db:database`

### Ondersteunde configuratiesleutels

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Sleutel</th><th>Datatype</th><th>Van toepassing op</th><th>DEFAULT</th><th>Beschrijving</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>FALSE</td><td>Indien TRUE, is het aanmaken van een gebruiker met de verificatiemodus Local niet toegestaan. Toegevoegd in versie 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>FALSE</td><td>Als deze optie op TRUE is ingesteld, is gebruikersbeheer vanuit de gebruikersinterface niet toegestaan. Toegevoegd in versie 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Positief geheel getal</td><td>RMT-server</td><td>100000</td><td>Het maximale aantal rijen dat per batch wordt verwijderd tijdens opschoonbewerkingen van PostgreSQL. Toegevoegd in versie 2025.3.4</td></tr><tr class="even"><td><code>db:database</code></td><td>Tekenreeks</td><td>RMT-server</td><td>tabrmtdb</td><td>Naam van de PostgreSQL-database die RMT gebruikt.</td></tr><tr class="even"><td><code>db:readOnlyUsername</code></td><td>Tekenreeks</td><td>RMT-server</td><td>readonly</td><td>Gebruikersnaam van een PostgreSQL-gebruikersaccount dat toegang van het type Alleen-lezen heeft voor de RMT-data.</td></tr><tr class="even"><td><code>db:readOnlyPassword</code></td><td>Tekenreeks</td><td>RMT-server</td><td>Gegenereerd door het installatieprogramma.</td><td>Wachtwoord van de PostgreSQL-gebruiker met het recht Alleen-lezen.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>TRUE</td><td>Wanneer deze optie is ingesteld op TRUE (de standaardinstelling), wordt de functie voor het tegengaan van domeinvergrendeling ingeschakeld. Toegevoegd in versie 2025.1.1. Met deze functie kunt u RMT zo configureren dat aanmeldingspogingen worden gestopt voordat het domein wordt vergrendeld.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Geheel getal</td><td>RMT-server</td><td>600</td><td>De tijdsduur waarin alle pogingen om verbinding te maken met de Tableau-server worden beperkt voordat er opnieuw wordt geprobeerd verbinding te maken. Toegevoegd in versie 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Geheel getal</td><td>RMT-server</td><td>3</td><td>De drempelwaarde voor opeenvolgende mislukte inlogpogingen bij Tableau Server waarna het tegengaan van domeinvergrendeling wordt geactiveerd. Toegevoegd in versie 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Tekenreeks</td><td>RMT-server en -agent</td><td>N.v.t.</td><td>Hostnaam in het certificaat dat moet worden gebruikt bij verbinding via TLS met RabbitMQ.</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleaanse waarde</td><td>RMT-server en -agent</td><td>FALSE</td><td>TLS-verbinding met RabbitMQ in- of uitschakelen.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Geheel getal</td><td>RMT-server en -agent</td><td>5672</td><td>RabbitMQ-hostpoortnummer.</td></tr><tr class="even"><td><code>mq:virtualHost</code></td><td>Tekenreeks</td><td>RMT-server en -agent</td><td>tabrmt</td><td>Verbinding met de RMT-server of -agent. Voor de agent kunt u deze instelling wijzigen door de agent te registreren met een bootstrap-bestand. Voor de RMT-server wordt de waarde beheerd door het installatieprogramma.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Tekenreeks</td><td>RMT-server</td><td>&nbsp;</td><td>Een specifieke aangepaste responskoptekst weergeven.<p>Zie <a href="https://help.tableau.com/current/server/nl-nl/rmt-response-headers.htm" class="xref">Resource Monitoring Tool van Tableau (RMT)-responskopteksten</a> voor meer informatie.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Tekenreeks</td><td>RMT-server</td><td>&nbsp;</td><td>Alle aangepaste responskopteksten weergeven.<p>Zie <a href="https://help.tableau.com/current/server/nl-nl/rmt-response-headers.htm" class="xref">Resource Monitoring Tool van Tableau (RMT)-responskopteksten</a> voor meer informatie.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleaanse waarde</td><td>Agent</td><td>TRUE</td><td>Hiermee kunt u de webinterface van de agent in- of uitschakelen.</td></tr></tbody></table>

Gebruik de opdracht [set](#heading--set) om de huidige configuratiewaarde te wijzigen.

## rmtadmin get-user

**Opmerking:** toegevoegd in versie 2024.2.

Geeft de gebruikersaccountgegevens voor de opgegeven gebruikersnaam weer, als het gebruikersaccount bestaat. Details zijn onder meer gebruikersnaam, verificatiemodus en rolrechten.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin get-user [options][global option]`

### Opties

\--username

Het gebruikersnaam voor het gebruikersaccount.

**Voorbeeld:**

rmtadmin get-user --username=<username> 

## rmtadmin help

Hiermee wordt algemene Help-informatie over de opdrachtregelinterface en de beschikbare opdrachten weergegeven.

**Deze opdracht kan zowel op de RMT-server als op de agent worden gebruikt.**

### Overzicht

`rmtadmin help`

Toon help- en gebruiksinformatie voor een specifieke opdracht:

**Deze opdracht kan zowel op de RMT-server als op de agent worden gebruikt.**

`rmtadmin help [command]`

## rmtadmin master-setup

Hiermee configureert u de RMT-server met de opgegeven opties. Deze opdracht kan zowel tijdens als na de installatie worden gebruikt.

### Overzicht

`rmtadmin master-setup [options][global option]`

De configuratieopties staan hieronder weergegeven:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Optie</th><th>Vereist?</th><th>Standaard</th><th>Beschrijving</th></tr></thead><tbody><tr><td>--admin-password</td><td><p>Ja (alleen vereist voor de eerste installatie)</p><p>U kunt het wachtwoord opgeven via de opdrachtregel of een bestand met daarin het wachtwoord leveren. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.</p></td><td>N.v.t.</td><td>Het wachtwoord voor de beheerder-gebruiker.</td></tr><tr><td>--admin-password-file</td><td><p>Ja (alleen vereist voor de eerste installatie)</p><p>U kunt het wachtwoord opgeven via de opdrachtregel of een bestand met daarin het wachtwoord leveren. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.</p></td><td>N.v.t.</td><td>Het wachtwoord voor de beheerder-gebruiker.</td></tr><tr><td>--admin-username</td><td>Nee</td><td>admin</td><td>De gebruikersnaam voor de beheerder-gebruiker.</td></tr><tr><td>--skip-admin-creation<p><strong>Toegevoegd:</strong> versie 2020.4. 0</p><p><strong>Buiten gebruik gesteld</strong>: versie 2022.3.0</p></td><td><p>Nee</p><p>Deze optie mag alleen worden gebruikt als u na de installatie configuratie-updates uitvoert.</p><p>In versies waarin deze optie geldig is (2020.4.0 - 2022.2.x) mislukt de opdracht en worden er geen updates uitgevoerd als deze optie niet wordt gebruikt tijdens configuratie-updates na de installatie.</p><p>In versie 2022.3.0 en later wordt met deze opdracht indien nodig de beheerder gemaakt.</p></td><td>False</td><td><p>Sla het maken van de beheerder-gebruiker en het bijbehorende wachtwoord over.</p></td></tr><tr><td>--http-port</td><td>Nee</td><td>80</td><td>&nbsp;</td></tr><tr><td>--require-https</td><td>Nee</td><td>False</td><td>Stuur HTTP-verkeer door naar HTTPS.</td></tr><tr><td>--https-certificate-mode</td><td>Nee</td><td><p>Standaard</p><p>Beschikbare opties:</p><ul><li>Standaard</li><li>Archief (alleen Windows)</li><li>Lokaal</li></ul></td><td><p>Het type certificaatzoekopdracht dat moet worden uitgevoerd voor het HTTPS-certificaat.</p><p><b>Standaard:</b> in deze modus wordt het standaard zelfondertekende certificaat gebruikt dat door het installatieprogramma wordt geleverd.</p><p><b>Archief:</b> hiermee kunt u de vingerafdruk van een certificaat invoeren in het Windows-certificaatarchief.</p><p><b>Lokaal:</b> hiermee kunt u een op bestanden gebaseerd certificaat opgeven in de map <b>config</b>.</p></td></tr><tr><td>--https-certificate-store-thumbprint</td><td>Nee</td><td>Null</td><td>De HTTPS-certificaathash/vingerafdruk waarnaar moet worden gezocht in de modus archief-certificaat.</td></tr><tr><td>--https-certificate-local-name</td><td>Nee</td><td><p>Null</p><p>Let op: als dit niet wordt opgegeven, wordt <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> geïnstalleerd met een zelfondertekend certificaat en wordt dat certificaat gebruikt voor HTTPS-communicatie.</p></td><td>De naam van het HTTPS-certificaatbestand.</td></tr><tr><td>--https-certificate-local-password</td><td>Nee</td><td>Null</td><td>Het wachtwoord dat u voor het HTTPS-certificaat gebruikt.</td></tr><tr><td>--https-certificate-local-password-file</td><td>Nee</td><td>Null</td><td>Het pad naar het bestand met het wachtwoord dat moet worden gebruikt voor het HTTPS-certificaat.</td></tr><tr><td>--confirm</td><td>Nee</td><td>Vragen om bevestiging.</td><td>Hiermee wordt bevestigd dat de RMT-server opnieuw wordt opgestart.</td></tr><tr><td>--host</td><td><p>Nee</p><p class="note"><b>Opmerking</b>: wij raden af om deze waarde te wijzigen.</p></td><td>Huidige configuratiewaarde of machinenaam.</td><td>De voorkeurs-URL voor toegang tot de Resource Monitoring Tool-server. De server luistert naar alle IP-adressen, ongeacht de hostnaam.</td></tr><tr><td>--db-config=external</td><td>Nee</td><td>Geen.<br>Dit wordt alleen gebruikt als de opslagplaats extern van de RMT-server is geconfigureerd.</td><td>Gebruik dit om de RMT-server te configureren voor het gebruik van een externe opslagplaats. U hoeft dit niet op te geven als u wilt dat de PostgreSQL-database lokaal wordt geïnstalleerd.</td></tr><tr><td>--db-server</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td><p>Dit is de servernaam voor de PostgreSQL-database die is geïnstalleerd met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Als u een externe opslagplaats gebruikt die wordt gehost op AWS RDS, moet dit de naam van de RDS-instantie zijn.</p></td></tr><tr><td><p>--db-ssl-mode</p><p>Versie:&nbsp;toegevoegd in versie 2023.1.0</p></td><td>Nee</td><td><code>Prefer</code></td><td><p>Hiermee wordt de SSL/TLS-versleuteling bepaald voor de verbinding met de PostgreSQL-database die met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> wordt geïnstalleerd.</p><p>Opties zijn <code>Prefer </code>(de standaard), <code>VerifyCA</code> en <code>VerifyFull</code>. Zie de <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">Npgsql-documentatie</a> voor meer informatie.</p></td></tr><tr><td>--db-port</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>Poortnummer voor de databaseserver.</td></tr><tr><td>--db-username</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td><p>De gebruikersnaam die wordt gebruikt om verbinding te maken met de PostgreSQL-database die met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> wordt geïnstalleerd.</p><p>Als u een externe opslagplaats gebruikt die op AWS RDS wordt gehost, moet dit 'postgres' zijn.</p></td></tr><tr><td>--db-password</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td><p>Het wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de PostgreSQL-database die met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> wordt geïnstalleerd.</p><p>Als u een externe opslagplaats gebruikt die wordt gehost op AWS RDS, is dit het gebruikerswachtwoord dat u hebt gemaakt bij het maken van de RDS-instantie.</p></td></tr><tr><td>--mq-config=external</td><td>Nee</td><td>Geen <br>Deze optie wordt alleen opgegeven als de berichtenservice extern van de RMT-server wordt gehost.</td><td>Met deze optie configureert u RMT-server voor het gebruik van een externe Rabbit MQ-berichtenservice.</td></tr><tr><td>--mq-server</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>De naam van de berichtenwachtrijserver.</td></tr><tr><td>--mq-port</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>De poort van de berichtenwachtrij.</td></tr><tr><td>--mq-vhost</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>De virtuele host van de berichtenwachtrij.</td></tr><tr><td>--mq-username</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>De gebruikersnaam die wordt gebruikt om verbinding te maken met de berichtenwachtrij.</td></tr><tr><td>--mq-password</td><td>Nee</td><td>Huidige configuratie-instelling of standaardinstelling van het installatieprogramma.</td><td>Het wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de berichtenwachtrij.</td></tr><tr><td>--mq-enable-tls</td><td>Nee</td><td>De huidige configuratie waarde of <b>false</b>.</td><td>Er is hiervoor een TLS-verbinding om verbinding te maken met de berichtenwachtrij.</td></tr><tr><td>--mq-tls-certificate-host</td><td>Nee</td><td>De huidige configuratiewaarde of <b>null</b>.</td><td>De canonieke naam van de berichtenwachtrijserver. Deze naam moet overeenkomen met de naam op het certificaat.</td></tr><tr><td>--password-salt</td><td>Nee</td><td>Willekeurig</td><td><p>Een algemene salt om het wachtwoord te hashen.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-length</td><td>Nee</td><td>De huidige configuratiewaarde of <b>10</b>.</td><td><p>De minimale lengte voor het wachtwoord.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-numeric</td><td>Nee</td><td>De huidige configuratiewaarde of <b>1</b>.</td><td><p>Het minimale aantal vereiste numerieke tekens in het wachtwoord.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-special</td><td>Nee</td><td>De huidige configuratiewaarde of <b>1</b>.</td><td><p>Het minimale aantal speciale tekens dat in het wachtwoord is vereist.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-latin</td><td>Nee</td><td>De huidige configuratiewaarde of <b>5</b>.</td><td><p>Het minimale aantal Latijnse tekens dat in het wachtwoord moet voorkomen.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-require-mixed-case</td><td>Nee</td><td>De huidige configuratiewaarde of <b>TRUE</b>.</td><td><p>Vereist dat wachtwoorden bestaan uit hoofdletters en kleine letters.</p><p>Dit geldt voor de lokale gebruikersaccounts die zijn gemaakt in de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--auth-timeout-minutes</td><td>Nee</td><td>De huidige configuratiewaarde of <b>240</b>.</td><td>Het aantal minuten voordat de gebruikersverificatie voor de sessie verloopt.</td></tr><tr><td>--auth-sliding-expiration</td><td>Nee</td><td>De huidige configuratie of <b>TRUE</b>.</td><td>Of de time-outperiode voor verificatie opnieuw mag worden ingesteld met gebruikersactiviteit.</td></tr></tbody></table>

**Voorbeelden:**

**Om het beheerderswachtwoord op te geven:** `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**Om de poort na installatie bij te werken:** `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Hiermee stelt u het wachtwoord voor een specifiek Resource Monitoring Tool\-gebruikersaccount opnieuw in.

Deze opdracht werkt alleen op de RMT-server.

### Overzicht

`rmtadmin passwd [positional parameter][global option]`

### Positieparameter

username

De naam van de gebruiker waarvan u het wachtwoord wilt wijzigen.

**Voorbeeld:** `rmtadmin passwd <username>`

## rmtadmin query

Hiermee voert u een onbewerkte SQL-query uit op de Resource Monitoring Tool\-database en worden de resultaten opgeslagen in een uitvoerbestand.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin query [positional parameter][options] [global option]`

### Positieparameter

sql

Uit te voeren SQL-opdrachttekst. U kunt meerdere SQL-opdrachten opgeven. Om een bestand met de SQL-opdrachten te gebruiken, voegt u **@** als voorvoegsel aan de bestandsnaam toe.

### Opties

\--outfile=VALUE

De naam van het zipbestand waarin u de queryresultaten wilt opslaan. Standaard is dit _queryresults.zip_

\--force

Hiermee wordt het bestaande bestand overschreven.

\--timeout=VALUE

De time-out voor de query. Geef dit in seconden op

\--commit

Alle wijzigingen die door de SQL-opdracht zijn aangebracht, worden doorgevoerd in de database. Standaard wordt de SQL-opdracht uitgevoerd als een transactie, maar na voltooiing wordt deze teruggedraaid.

**Voorbeeld:** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Opmerking:** toegevoegd aan versie 2020.2

Hiermee registreert u de agent met behulp van een bootstrap-bestand. Het bootstrap-bestand kan worden gedownload met behulp van de opdracht [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file).

Deze opdracht kan alleen worden gebruikt op de agent en moet worden uitgevoerd op de machine waarop u de agent wilt installeren.

### Overzicht

`rmtadmin register [options][positional parameter] [global option]`

### Positieparameter

bootstrap

Het bestandspad met inbegrip van de naam van het bootstrap-bestand.

### Opties

\--username

Vereist. Naam van de beheerder-gebruiker die is gemaakt tijdens de installatie van de RMT-server.

\--password

Vereist. Het wachtwoord voor het gebruikersaccount.

\--password-file

Het pad met inbegrip van de naam van het bestand waarin zich de wachtwoordinformatie bevindt. Het wachtwoord kan worden opgegeven via de opdrachtregel of via een bestand waarin het wachtwoord is opgenomen. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.

\--server-name

De naam van het knooppunt waarop de agent wordt geïnstalleerd. Als er geen naam is opgegeven, wordt standaard de machinenaam gebruikt.

\--server-description

Een aangepaste beschrijving voor de server.

**Voorbeeld:** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Hiermee worden de Resource Monitoring Tool\-toepassingen opnieuw gestart. Wanneer u de opdracht uitvoert vanaf de computer waarop de RMT-server wordt geïnstalleerd, wordt de RMT-server opnieuw opgestart. Wanneer de opdracht wordt uitgevoerd op een knooppunt waarop de agent is geïnstalleerd, wordt alleen de agent-toepassing op dat specifieke knooppunt opnieuw gestart.

Deze opdracht kan zowel vanaf de RMT-server als vanaf de agent worden uitgevoerd.

**Opmerking:** de RMT-server ondersteunt het opnieuw starten van externe agents niet. De optie `--agent` werkt alleen lokaal op een agentknooppunt. Als u meerdere agents hebt, moet u `rmtadmin restart --agent` (of `rmtadmin restart`) rechtstreeks uitvoeren op elke hostcomputer van de agent.

### Overzicht

`rmtadmin restart [options] [global option]`

### Opties

Als er geen optie wordt opgegeven, werkt de opdracht alsof `-all` wordt gebruikt:

**RMT-server:**

\--all

Hiermee worden alle services opnieuw gestart.

Hiermee wordt de RMT-server opnieuw opgestart.

\--mq

Start de berichtenwachtrijservice opnieuw.

\--db

Hiermee wordt de databaseservice opnieuw gestart.

**Agent:**

\--agent

Hiermee wordt de Agent-service opnieuw gestart die op de machine wordt uitgevoerd.

**Voorbeeld:** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Hiermee wordt het clientcertificaat van de berichtenwachtrij van de agent op de agentmachine geroteerd. Voer deze opdracht uit nadat u `rmtadmin rotate-mq-certificate` op de servermachine hebt uitgevoerd.

Deze opdracht moet worden uitgevoerd vanaf de RMT-agent.

### Overzicht

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Positieparameter

bootstrap

Het bestandspad met inbegrip van de naam van het bootstrap-bestand.

### Opties

\--username

Vereist. De gebruikersnaam voor de masterserver.

\--password

Vereist. Het wachtwoord voor het gebruikersaccount van de masterserver.

\--password-file

Het pad met inbegrip van de naam van het bestand waarin zich de wachtwoordinformatie voor de masterserver bevindt. Het wachtwoord kan worden opgegeven via de opdrachtregel of via een bestand waarin het wachtwoord is opgenomen. Als geen van beide wordt opgegeven, wordt u om het wachtwoord gevraagd.

\--confirm-restart

Hiermee bevestigt u het opnieuw starten van de service en omzeilt u de bevestigingsprompt.

## rmtadmin rotate-mq-certificates

Hiermee worden de berichtenwachtrijserver en clientcertificaten op de servermachine geroteerd.

Deze opdracht moet worden uitgevoerd vanaf de RMT-server.

### Overzicht

`rmtadmin rotate-mq-certificates [options]`

### Opties

\--confirm-restart

Hiermee bevestigt u het opnieuw starten van de service en omzeilt u de bevestigingsprompt.

## rmtadmin servers

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee krijgt u een overzicht van alle Tableau Server-knooppunten in alle omgevingen of in een specifieke omgeving.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin servers [positional parameter][global option]`

### Positieparameter

env

Optioneel. Geef de ID op van de omgeving om een lijst te krijgen met Tableau Server-knooppunten die in die omgeving zijn geregistreerd. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

## rmtadmin service-setup

**Opmerking:** toegevoegd aan versie 2021.4. Wordt gebruikt om de gebruikersreferenties voor Resource Monitoring Tool-services, waaronder de RMT-server-, agent-, Rabbit MQ- en PostgreSQL-database, te installeren of bij te werken. Deze optie is nuttig om service-informatie na de installatie bij te werken.

**Deze opdracht werkt zowel op de RMT-server als op de agent die is geïnstalleerd op Windows.**

### Overzicht

`rmtadmin service-setup [positional parameter][options][global option]`

### Positieparameter

Er moet minimaal één van de volgende waarden worden opgegeven:

alle

Hiermee worden alle beschikbare services bijgewerkt. Kan zowel op RMT als op de agent worden uitgevoerd. Indien uitgevoerd op een Tableau Server-knooppunt, wordt de agent op dat knooppunt bijgewerkt.

master

Hiermee wordt de RMT-server bijgewerkt.

agent

Hiermee wordt de agent bijgewerkt. Kan alleen worden uitgevoerd op de agent (Tableau Server-knooppunt).

db

Hiermee wordt de databaseservice bijgewerkt. Kan alleen worden uitgevoerd op de RMT-server.

mq

Start wordt berichtenwachtrijservice bijgewerkt. Kan alleen worden uitgevoerd op de RMT-server.

### Opties

\--confirm

Optioneel. Bevestig dat u updates wilt toepassen. Kan zowel op RMT als op de agent worden uitgevoerd. Indien uitgevoerd op een Tableau Server-knooppunt, wordt de agent op dat knooppunt bijgewerkt.

\--user-type

Vereist voor RMT-server en -agent. Het type account dat wordt gebruikt om de RMT-server of -agent uit te voeren. Toegestane waarden zijn:

- Virtueel account (alleen RMT-server)
- network-service
- local-system
- local-service
- gebruikersnaam (gebruikersnaam van lokale of domeingebruikersaccount)

\--username

Hiermee geeft u de gebruikersnaam van het account op. Vereist als u een lokaal of domeingebruikersaccount gebruikt.

\--password

Hiermee geeft u het wachtwoord voor het account op. Vereist als u een lokaal of domeingebruikersaccount gebruikt.

\--password-file

Optioneel. Het pad naar de locatie van het bestand, met inbegrip van de naam van het bestand waarin de wachtwoordinformatie is opgeslagen.

\--append-permissions

Optioneel. Hiermee voegt u nieuwe machtigingen toe. Gebruik dit als u de bestaande machtigingen niet wilt overschrijven.

## rmtadmin set

Hiermee wordt de huidige waarde van de opgegeven configuratiesleutel ingesteld.

**Deze opdracht werkt zowel op de RMT-server als op de -agent.**

### Overzicht

`rmtadmin set [positional parameter] [global option]`

### Positieparameters

key

De configuratiesleutel waarvan u de waarde wilt wijzigen.

value

\--master

De nieuwe waarde wilt u gebruiken.

**Voorbeeld:** `rmtadmin set mq:port <port number>`, waarbij mq:port de sleutel is en <port number> de waarde is.

### Ondersteunde configuratiesleutels

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Sleutel</th><th>Datatype</th><th>Van toepassing op</th><th>DEFAULT</th><th>Beschrijving</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>FALSE</td><td>Als u deze optie op 'true' instelt, is het niet toegestaan om een gebruiker met de lokale verificatiemodus aan te maken. Toegevoegd in versie 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>FALSE</td><td>Als u deze optie op 'true' instelt, is gebruikersbeheer vanuit de gebruikersinterface niet toegestaan. Toegevoegd in versie 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Positief geheel getal</td><td>RMT-server</td><td>100000</td><td>Het maximale aantal rijen dat per batch wordt verwijderd tijdens opschoonbewerkingen van PostgreSQL. Verhoog deze waarde om de database sneller op te schonen als u een zeer grote installatie hebt met honderdduizenden of miljoenen verouderde rijen in uw database. Toegevoegd in versie 2025.3.4.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleaanse waarde</td><td>RMT-server</td><td>TRUE</td><td>Wanneer deze optie is ingesteld op TRUE (de standaardinstelling), wordt de functie voor het tegengaan van domeinvergrendeling ingeschakeld. Toegevoegd in versie 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Geheel getal</td><td>RMT-server</td><td>600</td><td>De tijdsduur waarin alle pogingen om verbinding te maken met de Tableau-server worden beperkt voordat er opnieuw wordt geprobeerd verbinding te maken. Toegevoegd in versie 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Geheel getal</td><td>RMT-server</td><td>3</td><td>De drempelwaarde voor opeenvolgende mislukte inlogpogingen bij Tableau Server waarna het tegengaan van domeinvergrendeling wordt geactiveerd. Toegevoegd in versie 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Tekenreeks</td><td>RMT-server en -agent</td><td>N.v.t.</td><td>De hostnaam in het certificaat dat moet worden gebruikt bij het maken van een verbinding met RabbitMQ via TLS</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleaanse waarde</td><td>RMT-server en -agent</td><td>FALSE</td><td>TLS-verbinding met RabbitMQ in-/uitschakelen</td></tr><tr class="even"><td><code>mq:port</code></td><td>Geheel getal</td><td>RMT-server en -agent</td><td>5672</td><td>RabbitMQ-hostpoortnummer.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Tekenreeks</td><td>RMT-server</td><td>&nbsp;</td><td>De waarde van een specifieke aangepaste responskoptekst instellen.<p>Zie <a href="https://help.tableau.com/current/server/nl-nl/rmt-response-headers.htm" class="xref">Resource Monitoring Tool van Tableau (RMT)-responskopteksten</a> voor meer informatie.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Tekenreeks</td><td>RMT-server</td><td>&nbsp;</td><td>De waarden van meerdere aangepaste responskopteksten instellen.<p>Zie <a href="https://help.tableau.com/current/server/nl-nl/rmt-response-headers.htm" class="xref">Resource Monitoring Tool van Tableau (RMT)-responskopteksten</a> voor meer informatie.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleaanse waarde</td><td>Agent</td><td>TRUE</td><td>Hiermee kunt u de webinterface van de agent in- of uitschakelen.</td></tr></tbody></table>

### Opties

\--backup

Hiermee maakt u een back-up van het configuratiebestand voordat er wijzigingen worden aangebracht.

Gebruik de opdracht [get](#heading--get) om de huidige configuratiewaarde weer te geven.

## rmtadmin start

Hiermee worden de Resource Monitoring Tool\-services gestart. Wanneer deze optie op de RMT-server wordt uitgevoerd, wordt alleen de RMT-server opgestart. Wanneer deze optie op een agent wordt uitgevoerd, wordt de agent gestart op de machine waarop u de opdracht uitvoert.

Deze opdracht werkt zowel op de RMT-server als op de -agent

### Overzicht

`rmtadmin start [options] [global option]`

### Opties

Er moet minimaal één optie worden opgegeven:

**RMT-server:**

\--all

Hiermee worden alle services gestart.

\--master

Hiermee wordt de RMT-server opgestart.

\--mq

Hiermee wordt de berichtenwachtrijservice gestart.

\--db

Hiermee wordt de databaseservice gestart.

**Agent:**

\--agent

Hiermee wordt de Agent-service gestart die op de machine wordt uitgevoerd.

**Voorbeeld:** `rmtadmin start --all`

## rmtadmin status

Hiermee controleert u de status van de toepassing en de actieve services op de machine waarop u deze opdracht uitvoert. Bij de RMT-server bevestigt het statusrapport dat de RMT-server is verbonden met de database en de berichtenwachtrij. Bij agents bevestigt het statusrapport dat de agents zijn verbonden met de RMT-server.

**Deze opdracht kan zowel op de RMT-server als op de -agent worden uitgevoerd.**

Met deze opdracht wordt het volgende geretourneerd:

- Toepassingsstatus (actief of niet actief)
- Licentiestatus
- MQ-verbinding
- Wachtrijdetails
- Gebruikt geheugen
- Gebruikte schijfruimte
- Tableau Server-versie op machine
- Procestopologie van Tableau Server die is opgeslagen in het configuratiebestand voor de agent.

Vanaf versie 2024.2.0 retourneert de opdracht het volgende wanneer deze op de RMT-server wordt uitgevoerd:

- Waarschuwing over schijfruimtegebruik als berichtentabellen in de lokale database meer ruimte gebruiken dan de waarschuwingsdrempel (4 GB). Zie [Problemen oplossen met waarschuwingen over schijfgebruik van tabellen](https://help.tableau.com/current/server/nl-nl/rmt-troubleshoot-messaging-table-disk-usage-warning.htm) voor meer informatie.

### Overzicht

`rmtadmin status [global option]`

## rmtadmin stop

Hiermee worden de Resource Monitoring Tool\-services gestopt. Wanneer deze opdracht op de RMT-server wordt uitgevoerd, wordt alleen de RMT-server gestopt. Wanneer deze opdracht wordt uitgevoerd op een machine waarop de agent is geïnstalleerd, wordt alleen de agent op die machine gestopt.

**Deze opdracht kan zowel op de RMT-server als op de -agent worden uitgevoerd.**

### Overzicht

`rmtadmin stop [options] [global option]`

### Opties

Er moet minimaal één optie worden opgegeven:

**RMT-server:**

\--all

Hiermee worden alle services gestopt.

\--master

Hiermee wordt de RMT-server gestopt.

\--mq

Hiermee wordt de berichtenwachtrijservice gestopt.

\--db

Hiermee wordt de databaseservice gestopt.

**Agent:**

\--agent

Hiermee wordt de Agent-service gestopt die op de machine wordt uitgevoerd.

**Voorbeeld:** `rmtadmin stop --db`

## rmtadmin test-env

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee worden de verschillende verbindingspunten tussen Resource Monitoring Tool en Tableau Server getest. Dit heeft betrekking op het testen van de Tableau Server-opslagplaatsverbinding en de mogelijkheid van Advanced Management.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin test-env [positional parameter][global option]`

### Positieparameter

\--env

Optioneel. De identificatie van de omgeving die de Resource Monitoring Tool bewaaktDit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

\--force

Optioneel. Met deze optie kunt u de basislijn onmiddellijk bijwerken, zelfs als er onvoldoende data beschikbaar zijn. Standaard wacht de opdracht op 50x succesvol laden om de basislijn te berekenen

## rmtadmin update-baseline

**Opmerking:** toegevoegd aan versie 2021.4

Hiermee wordt de basislijn bijgewerkt voor alle weergaveladingen. De basislijn is het 95e percentiel van 50x succesvol initieel laden voor een weergave.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin update-baseline [options][global option]`

### Opties

env

Vereist. Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar **Admin** > **Environments** **\>** **Edit Environment**. Op deze pagina, in het gedeelte **Environment Details**, ziet u de identificatie voor de omgeving.

## rmtadmin update-env

**Opmerking:** toegevoegd aan versie 2021.2

Hiermee worden de omgevingsinstellingen bijgewerkt.

**Deze opdracht werkt alleen op de RMT-server.**

### Overzicht

`rmtadmin update-env [options][global option]`

### Opties

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col style="width: 234px;"></colgroup><thead><tr><th>Optie</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td>--non-interactive</td><td><p>Nee</p><p></p></td><td>Hiermee worden alle interactieve prompts uitgeschakeld.</td></tr><tr><td>--no-test</td><td><p>Nee</p><p></p></td><td>Hiermee schakelt u het testen van API-verbindingen en opslagplaatsverbindingen uit.</td></tr><tr><td>--name</td><td>ja</td><td>De naam van de omgeving.</td></tr><tr><td>--id</td><td>Nee</td><td>Identificatie van de omgeving die wordt gebruikt in webinterface-URL's. <p>Dit is de door het systeem gegenereerde identificatie. U vindt dit door te gaan naar <b>Admin</b> &gt; <b>Environments</b> <b>&gt; </b><b>Edit Environment</b>. Op deze pagina, in het gedeelte <b>Environment Details</b>, ziet u de identificatie voor de omgeving.</p></td></tr><tr><td>--gateway-url</td><td><p>Nee</p><p>&nbsp;</p></td><td><p>URL die wordt gebruikt om toegang te krijgen tot de gateway van Tableau Server.</p></td></tr><tr><td>--version</td><td>Nee</td><td>De Tableau Server-versie die door deze omgeving wordt gemonitord.</td></tr><tr><td>--api-username</td><td>Nee</td><td>Gebruikersnaam van het account dat wordt gebruikt om verbinding te maken met Tableau Server-API's. Het gebruikersaccount moet een Tableau Server-beheerder zijn met toegang tot alle Tableau Server-sites.</td></tr><tr><td>--api-password</td><td>Nee</td><td><p>Wachtwoord van het Tableau Server API-gebruikersaccount dat wordt gebruikt om verbinding te maken met Tableau Server-API's.</p></td></tr><tr><td>--api-password-file</td><td>Nee</td><td>Het pad naar het bestand met het wachtwoord van het Tableau Server API-gebruikersaccount.</td></tr><tr><td>--repository-server</td><td>Nee</td><td>Dit is de servernaam voor de PostgreSQL-database die is geïnstalleerd met de <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td></tr><tr><td>--repository-port</td><td>Nee</td><td>Het poortnummer van de Tableau Server-opslagplaatsdatabase.</td></tr><tr><td>--repository-username</td><td>Nee</td><td><p>Gebruikersnaam die wordt gebruikt om verbinding te maken met de PostgreSQL-database die met de Tableau Server-opslagplaats wordt geïnstalleerd.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> heeft om prestatieredenen rechtstreeks toegang tot de Tableau Server-opslagplaatsdatabase. Om dit te laten werken, moet toegang tot de opslagplaats worden ingeschakeld, met een wachtwoord voor de databasegebruiker van het type <b>Alleen-lezen</b>. Zie <a href="https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#Get" class="xref">Toegang tot de Tableau-opslagplaats inschakelen</a> voor meer informatie.</p></td></tr><tr><td>--repository-password</td><td>Nee</td><td><p>Wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de PostgreSQL-database die met Tableau Server wordt geïnstalleerd.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> heeft om prestatieredenen rechtstreeks toegang tot de Tableau Server-opslagplaatsdatabase. Om dit te laten werken, moet toegang tot de opslagplaats worden ingeschakeld, met een wachtwoord voor de databasegebruiker van het type <b>Alleen-lezen</b>. Zie <a href="https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#Get" class="xref">Toegang tot de Tableau-opslagplaats inschakelen</a> voor meer informatie.</p></td></tr><tr><td>--repository-password</td><td>Nee</td><td>Het pad met inbegrip van de bestandsnaam met het wachtwoord voor het gebruikersaccount dat wordt gebruikt om verbinding te maken met de PostgreSQL-database die met Tableau Server wordt geïnstalleerd.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nee</p></td><td><p>SSL-modus voor Tableau Server-opslagplaats:</p><p>Met <b>Prefer</b> geeft u aan dat u een voorkeur hebt voor SSL, en met <b>Required</b> dat u SSL vereist om verbinding te maken met de Tableau-opslagplaats.</p><p>Kies <b>Disable</b> (uitschakelen) als u SSL nooit wilt gebruiken voor verbindingen met om Tableau Server-opslagplaatsen.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nee</p></td><td>Wanneer u Tableau Server PostgreSQL configureert om directe verbindingen toe te staan, maakt Tableau Server een certificaat en sleutels. U kunt ervoor kiezen om de vingerafdruk op te geven voor het certificaat dat is gegenereerd door Tableau Server, of u kunt het <b>server.crt</b>-bestand naar de Resource Monitoring Tool Server-machine kopiëren. Als u ervoor kiest om het certificaatbestand te kopiëren, hoeft u de vingerafdruk niet te verstrekken. Zie <a href="https://help.tableau.com/current/server/nl-nl/ssl_config_direct_cx.htm" class="xref">Postgres SSL configureren om directe verbindingen van clients toe te staan</a> voor meer informatie.</td></tr></tbody></table>

**Voorbeeld:** `rmtadmin update-env --name=<new name>`

## rmtadmin users

Hiermee wordt een lijst met de Resource Monitoring Tool\-gebruikersaccounts weergegeven.

Deze opdracht werkt alleen op de RMT-server.

### Overzicht

`rmtadmin users`

## rmtadmin version

Hiermee geeft u de huidige versie-informatie weer voor de RMT-server wanneer deze op de RMT-servermachine wordt uitgevoerd. De huidige versiedata worden weergegeven van de agent die is geïnstalleerd op de computer waarop u de opdracht uitvoert.

**Deze opdracht kan zowel op de RMT-server als op de -agent worden uitgevoerd.**

### Overzicht

`rmtadmin version`

## rmtadmin ziplogs

Hiermee wordt een zip-archiefbestand gemaakt met daarin de Resource Monitoring Tool\-logbestanden.

**Deze opdracht werkt zowel op de RMT-server als op de -agent, maar in het bestand worden alleen de logbestanden opgenomen van de toepassing waarop de opdracht wordt uitgevoerd.**

### Overzicht

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Positieparameter

filename

De naam van het zipbestand met de uitvoer. Standaard wordt de naam log.zip gebruikt als er geen naam is opgegeven.

### Optie

\--force

Hiermee wordt het bestaande bestand overschreven.

**Voorbeeld:** `rmtadmin ziplogs <zip file name> --force`

## Algemene optie

\--help

Hiermee wordt de online Help voor de opdracht weergegeven.