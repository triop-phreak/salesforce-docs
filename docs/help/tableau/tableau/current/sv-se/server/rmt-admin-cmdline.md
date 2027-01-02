---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26af7d7663b50d4f9d354f0c433c8743d710fc52da5a94e5645db1dd2dbb90f6
title: Kommandoradsverktyget rmtadmin
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0dffe289df9d31de3503c196dba54386a3ad02cd6704d5d06d2b776637c35c6
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Kommandoradsverktyget rmtadmin

Resource Monitoring Tool inkluderar ett kommandoradsgränssnitt, `rmtadmin.cmd`, som finns i installationsmappen. Standardmappen för installation är:

- RMT Server `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agent: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Obs!** Du måste köra kommandotolken som Administratör för att dessa kommandon ska köras korrekt.

> `rmtadmin` ingår både i installationen **RMT Server** och **Agent**. Det kan hända att vissa kommandon varierar beroende på om du använder kommandoradsverktyget RMT Server eller Agent `rmtadmin`. Till exempel fungerar kommandot `users` endast från _RMT Server_. Kommandot `ziplogs` är tillgängligt överallt, men det inkluderar endast loggfiler från det program som kommandot körs på.

Följande kommandon kan användas med kommandoraden i `rmtadmin`:

**Obs!** `rmtadmin` \-kommandon använder både positionsparametrar och alternativ.  
Positionsparametrarna bör anges med enbart värden. Du behöver inte ange det faktiska nyckelordet. Alternativnyckelordet och värdet bör anges med ett likhetstecken.  
Exempel:  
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

I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade termer på vissa platser kan orsaka en brytande förändring. Därför kan du även i fortsättningen se termerna i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

## rmtadmin add-user

**Obs!** Tillagt i version 2024.2.

Skapar ett användarkonto med det angivna användarnamnet om det inte redan finns.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin add-user [options][global option]`

### Alternativ

\--username

Användarnamnet för det nya användarkonto som ska läggas till.

\--auth-mode

Autentiseringsläget för det nya användarkontot. Värdet kan vara `Local` eller `Delegated`.

\--password

Lösenordet för användarkontot. Krävs bara om autentiseringsläget är `Local`.

\--password-file

Sökvägen till den fil som innehåller lösenordet för användarkontot. Du kan använda detta om du inte vill ange lösenordet direkt och du har lösenordet lagrat på en fil som du har tillgång till. Krävs bara om autentiseringsläget är lokalt.

Roller

\--download-log-bundles

Valfritt. Ger användaren behörighet att ladda ner loggpaket.

\--download-tds-files

Valfritt. Ger användaren behörighet att ladda ner TDS-filer.

\--generate-chargeback-report

Valfritt. Ger användaren behörighet att generera återbetalningsrapporter.

\--environment-management

Valfritt. Ger användaren behörighet att hantera miljön.

\--user-management

Valfritt. Ger användaren behörighet att hantera användare.

\--webhook-management

Valfritt. Ger användaren behörighet att hantera webhooks.

**Exempel:**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Obs!** Läget för lokal autentisering är inaktiverat om konfigurationsnyckeln `DisableLocalAuthentication` är inställd på sant.

## rmtadmin agents

**Obs!** Tillagt i version 2021.2

Skapar en lista med alla registrerade agenter på Tableau Server-noder för alla miljöer.

Detta är användbart för att se var Resource Monitoring Tool\-agenten är installerad på Tableau Server.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin agents [options][global option]`

### Alternativ

\--env

Valfritt: Använd det här alternativet för att se listan över agenter för den specifika miljön. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

\--keys

Valfritt: Inkluderar agentnyckeln i utdata.

**Exempel:**`rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Obs!** Tillagt i version 2021.2

Skapar och sparar den startfil som används för att registrera agenter på Tableau Server-noder.

Startfilen skapas och sparas på den angivna absoluta sökvägen eller relativa sökvägen. Relativa sökvägar leder till den aktuella arbetsmappen.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin bootstrap-file [options][global option]`

### Alternativ

\--env

Obligatoriskt. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.  
Agenten på Tableau Server-noden kan endast registreras på en miljö åt gången.

\--filename

Valfritt. Den absoluta eller relativa sökvägen, inklusive filnamnet. De relativa sökvägarna leder till den aktuella arbetsmappen. Om inget anges används standardfilnamnet.

\--force

Valfritt. Den befintliga filen med samma namn skrivs över.

**Exempel:**`rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Obs!** Tillagt i version 2021.2

Loggfiler som är äldre än ett angivet antal dagar tas bort. Som standard tas loggfiler som är äldre än 30 dagar bort.

**Detta kommando på både RMT Server och Agent.**

**Obs!** Om Resource Monitoring Tool\-processer körs rensas inte aktiva loggfiler av kommandot. Om du vill vara säker på att alla filer tas bort måste du stoppa RMT med hjälp av kommandot [rmtadmin\_stop](#rmtadmin_stop) och sedan genomföra rensningen med hjälp av följande kommando: `rmtadmin cleanup --log-files-retention=0`. Därefter startar du om processerna med kommandot [rmtadmin\_start](#rmtadmin_start).

### Synopsis

`rmtadmin cleanup [option][global option]`

### Alternativ

\--log-files-retention

Valfritt. Loggfiler som är äldre än det angivna antalet dagar tas bort.

**Exempel:**`rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Version:** Tillagt i version 2022.1

Om inga andra användare finns skapas en första administratörsanvändare.

**Obs!** Från och med version 2023.1 kan flera administratörsanvändare skapas.

**Detta kommando på endast RMT Server.**

### Synopsis

`rmtadmin create-admin-user [options][global option]`

### Alternativ

\--username

Valfritt. Användarnamnet för administratörens användarkonto. Blir ”admin” om inget annat anges.

\--password

Obligatoriskt. Lösenordet för administratörens användarkonto.

\--password-file

Valfritt. Sökvägen till filen som innehåller lösenord till administratörens användarkonto. Du kan använda detta om du inte vill ange lösenordet direkt och du har lösenordet lagrat på en fil som du har tillgång till.

**Exempel:**`rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Obs!** Tillagt i version 2021.2

Skapar en ny miljö.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin create-env [options][global option]`

### Alternativ

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--name</td><td>Ja</td><td>Ej tillämpligt</td><td>Miljöns namn.</td></tr><tr><td>--gateway-url</td><td><p>Ja</p><p>&nbsp;</p></td><td>Ej tillämpligt</td><td><p>URL-adressen som används för att komma åt Tableau Server-gateway.</p></td></tr><tr><td>--version</td><td>Ja</td><td>Ej tillämpligt</td><td>Tableau Server-version som miljön kommer att övervaka.</td></tr><tr><td>--non-interactive</td><td><p>Nej</p><p></p></td><td>Interaktiva meddelanden är aktiverade som standard.</td><td>Avaktiverar alla interaktiva meddelanden.</td></tr><tr><td>--no-test</td><td><p>Nej</p><p></p></td><td>Anslutningstest för API och Lagringsplats är aktivt som standard.</td><td>Avaktiverar test-API och anslutningar till lagringsplatser.</td></tr><tr><td>--api-username</td><td>Nej</td><td>Null</td><td>Användarnamnet för kontot som används för att ansluta till Tableau Servers API:er. Användarkontot ska vara en Tableau Server-administratör med åtkomst till alla Tableau Server-platser.</td></tr><tr><td>--api-password</td><td><p>Nej</p><p>(Om du anger användarnamnet för Tableau API ska du antingen mata in lösenordet eller ange sökvägen och filen som innehåller lösenordet)</p></td><td><p>Null</p></td><td><p>Lösenord för Tableau Server API-användarkontot som används för att ansluta till Tableau Servers API:er.</p></td></tr><tr><td>--api-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen och namnet på filen som innehåller lösenordet för Tableau Server API-användarkontot.</td></tr><tr><td>--repository-server</td><td>Ja</td><td><p>Null</p></td><td>Detta är servernamnet på den PostgreSQL-databas som installeras med Tableau Server.</td></tr><tr><td>--repository-database</td><td>Ja</td><td>Null</td><td>Detta är namnet på den PostgreSQL-databas som installeras med Tableau Server.</td></tr><tr><td>--repository-port</td><td>Ja</td><td>Null</td><td>Portnumret för Tableau Server-lagringsplatsdatabasen.</td></tr><tr><td>--repository-username</td><td>Ja</td><td>Null</td><td><p>Användarnamn som används för att ansluta till PostgreSQL-databasen som installerades med Tableau Server-lagringsplatsen.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password</td><td>Ja</td><td>Null</td><td><p>Lösenord för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau-servern.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password-file</td><td>Nej, men krävs om du inte anger lösenordet direkt i kommandotolken eller i ett skript.</td><td>Null</td><td>Sökvägen inklusive namnet på filen som innehåller lösenordet för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nej</p></td><td>Föredra</td><td><p>SSL-läge för Tableau Server-lagringsplatsen:</p><p><b>Föredra</b> SSL eller <b>Kräv</b> SSL för att konfigurera SSL-anslutningar till Tableau-lagringsplatsen.</p><p><b>Avaktivera</b> för att aldrig använda SSL för att göra Tableau Server-lagringsplatsanslutningar.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nej</p></td><td>Null</td><td>När du konfigurerar Tableau Server PostgreSQL för att tillåta direktanslutningar skapar Tableau Server ett certifikat och nycklar. Du kan välja att antingen tillhandahålla tumavtrycket för certifikatet som genererades av Tableau Server, eller kopiera filen <b>server.crt</b> till datorn som kör Resource Monitoring Tool Server. Om du väljer att kopiera certifikatfilen behöver du inte ange tumavtrycket. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/ssl_config_direct_cx.htm" class="xref">Konfigurera Postgres SSL för att tillåta direktanslutningar från klienter</a>.</td></tr></tbody></table>

**Exempel:**`rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Obs!** Tillagt i version 2022.3

Aktiverar eller inaktiverar åtkomst till PostgreSQL-databasen. Obs! Åtkomst till PostgreSQL-databasen krävs från och med version 2022.3 för Resource Monitoring Tool för att kunna samla in alla övervakningsdata från Tableau Server.

**Detta kommando fungerar endast på RMT Server**

**Obs**! PostgreSQL-databasen måste startas om för att denna konfiguration ska genomföras.

### Synopsis

`rmtadmin data-access [positional parameter][options] [global option]`

### Positionsparameter

läge

Obligatoriskt. Läget som ska användas för fjärrdataåtkomst till PostgreSQL-databasen. Värdet ska vara ett av: _Ingen_, _ReadOnly_, _Admin_. När det är inställt på _Ingen_ är dataåtkomsten inaktiverad. ReadOnly och Admin anger vilket användarkonto som ska användas för att komma åt databasen.

### Alternativ

\--

**Exempel:**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Obs!** Tillagt i version 2021.2

Tar bort en vald miljö och alla data som samlats in för den miljön. Tar även bort anslutnings- och topologi-informationen om Tableau Server som miljön övervakar och avregistrerar alla Resource Monitoring Tool\-agenter.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin delete-env [positional parameter][options] [global option]`

### Positionsparameter

env

Obligatoriskt. Detta är den systemgenererade identifieraren. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

### Alternativ

\--confirm

Valfritt. Bekräfta att du vill ta bort miljön. Om du inte anger detta alternativ uppmanas du att bekräfta.

\--skip-agent-disconnect

Valfritt. Hoppar över att frånkoppling av agenten och fortsätter med att avregistrera agenten. Använd det här alternativet om du tror att agenten är otillgänglig, till exempel om Tableau Server-noden har tagits bort eller om agenten har avinstallerats på den noden.

**Exempel:**`rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Tar permanent bort alla Tableau Server-relaterade data som samlats in för en viss miljö. Miljökonfiguration, Tableau Server-information och agentregistrering tas inte bort.

Detta är användbart för att rensa alla befintliga data i en miljö utan att ta bort själva miljön. När befintliga data har tagits bort fortsätter nya data som skickas av agenterna att behandlas.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Positionsparameter

env

Identifieraren av miljön som data ska tas bort för. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

### Alternativ

\--confirm

Valfritt. Bekräfta att du vill ta bort miljödata. Om du inte anger detta alternativ uppmanas du att bekräfta.

**Exempel:**`rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Obs!** Tillagt i version 2021.2

Tar bort konfigurationsinformation från Tableau Server-noden från miljön, avregistrerar agenten från den noden och tar bort alla övervakningsdata som samlats in specifikt för den noden.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin delete-server [options][global option]`

### Alternativ

\--env

Obligatoriskt. Identifieraren för miljön som Tableau Server-noden är ansluten till. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

\--hostname

Krävs för att radera information om en eller fler instanser som är anslutna till miljön, och **\--all** inte har angetts.

Detta är datornamnet för noden Tableau Server. Använd kommatecken för att avskilja flera värden om du anger mer än ett värdnamn.

\--all

Valfritt, men krävs om **\--hostname** inte anges.

Tar bort informationen om alla Tableau Server-noder som är anslutna till miljön.

\--skip-agent-disconnect

Valfritt. Hoppar över att frånkoppling av agenten och fortsätter med att avregistrera agenten. Använd det här alternativet om agenten är otillgänglig, till exempel om noden har tagits bort från Tableau Server eller om agenten har avinstallerats på den noden.

\--confirm

Bekräfta att du vill ta bort all information om Tableau Server-noden. Om du inte anger detta alternativ uppmanas du att bekräfta.

**Exempel:**`rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Obs!** Tillagt i version 2021.2

Tar bort data som samlats in från en eller flera Tableau Server-noder. Borttagna data relaterar endast till de noder som har angetts. Om du anger _alla_ tas alla data som samlats in från alla noder bort. Miljökonfiguration, Tableau Server-information och agentregistrering tas inte bort.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin delete-server-data [options][global option]`

### Alternativ

\--env

Obligatoriskt. Identifieraren för miljön som Tableau Server-noden är ansluten till. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

\--hostname

Krävs för att radera information om en eller fler instanser som är anslutna till miljön, och **\--all** inte har angetts.

Detta är datornamnet för noden Tableau Server. Använd kommatecken för att avskilja flera värden om du anger mer än ett värdnamn.

\--all

Valfritt, men krävs om **\--hostname** inte anges.

Tar bort övervakningsdata för alla Tableau Server-noder som är anslutna till miljön.

\--confirm

Bekräfta att du vill ta bort alla övervakningsdata från Tableau Server-noderna. Om du inte anger detta alternativ uppmanas du att bekräfta.

**Exempel:**`rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Obs!** Tillagt i version 2024.2.

Tar bort användarkontot med det angivna användarnamnet om ett sådant finns.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin delete-user [options][global option]`

### Alternativ

\--username

Användarnamnet för det användarkonto som ska tas bort

**Exempel:**

rmtadmin delete-user --username=<username> 

## rmtadmin deregister

**Obs!** Tillagt i version 2021.2

Avregistrerar agenten från miljön. Övervakningsdata från den här noden samlas inte längre in. Befintliga data bevaras och tas inte bort.

**Detta kommando fungerar endast på RMT-agenten. Kör detta på den agent du vill avregistrera.**

### Synopsis

`rmtadmin deregister [options]`

### Alternativ

\--confirm

Valfritt. Bekräfta att du vill avregistrera agenten. Detta åsidosätter bekräftelserutan.

\--ignore-master-errors

Valfritt. Ignorerar fel som uppstår under kommunikationen med RMT-servern under den här processen.

**Exempel:**`rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Obs!** Tillagt i version 2021.2

Avregistrerar den angivna agenten från miljön. Övervakningsdata från den här noden samlas inte längre in. Befintliga data bevaras och tas inte bort.

**Detta kommando fungerar endast på RMT-servern.**

### Synopsis

`rmtadmin deregister-agent [options][global option]`

### Alternativ

\--env

Krävs om **\--key** inte har angetts.

Det här är identifieraren för miljön där agenten för närvarande är registrerad. Detta är den systemgenererade identifieraren. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

\--key

Valfritt om **\--env** har angetts.

Det här är agentnyckeln. Använd kommatecken för att avskilja flera värden. Du kan hämta nyckelvärdena genom att köra kommandot [rmtadmin\_agents](#rmtadmin_agents).

\--hostname

Valfritt. Datornamn för den Tableau Server-nod där agenten är installerad. Använd kommatecken för att avskilja flera värden.

\--all

Valfritt. Använd det här alternativet för att avregistrera agenter på alla noder.

\--ignore-agent-errors

Valfritt. Ignorerar fel som uppstår om det inte går att ansluta till agenter under den här processen.

\--skip-agent-disconnect

Valfritt. Hoppar över frånkoppling av agenten och fortsätter med att avregistrera agenten. Använd det här alternativet om du tror att agenten är otillgänglig, till exempel om noden har tagits bort från Tableau Server eller om agenten har avinstallerats på den noden.

\--confirm

Valfritt. Bekräfta att du vill avregistrera agenterna. Om du inte anger detta alternativ uppmanas du att bekräfta.

**Exempel:**`rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Obs!** Tillagt i version 2021.2

Anger alla miljöer på Resource Monitoring Tool\-servern.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin environments [global option]`

## rmtadmin get

Hämtar värdet för en vald konfigurationsnyckel.

Detta kommando kan användas på både RMT Server och agenten.

### Synopsis

`rmtadmin get <config.key> [global option]`

### Positionsparameter

nyckel

Namn på konfigurationsnyckeln.

**Exempel:** `rmtadmin get db:database`

### Konfigurationsnycklar som stöds

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Nyckel</th><th>Datatyp</th><th>Gäller för</th><th>STANDARD</th><th>Beskrivning</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleskt</td><td>RMT-server</td><td>FALSKT</td><td>Om värdet är SANT är det inte tillåtet att skapa användare med autentiseringsläget inställt på lokalt. Tillagt i version 2024.2.</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleskt</td><td>RMT-server</td><td>FALSKT</td><td>Om värdet är SANT tillåts inte användarhantering från användargränssnittet. Tillagt i version 2024.2.</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Heltal</td><td>RMT-server</td><td>100000</td><td>Det maximala antalet rader som kan tas bort per batch under rensningsåtgärder i PostgreSQL. Tillagt i version 2025.3.4</td></tr><tr class="even"><td><code>db:database</code></td><td>Sträng</td><td>RMT-server</td><td>tabrmtdb</td><td>Namn på PostgreSQL-databasen som RMT använder.</td></tr><tr class="even"><td><code>db:readOnlyUsername</code></td><td>Sträng</td><td>RMT-server</td><td>readonly</td><td>Användarnamn för ett PostgreSQL-användarkonto som endast har skrivskyddad tillgång till RMT-data.</td></tr><tr class="even"><td><code>db:readOnlyPassword</code></td><td>Sträng</td><td>RMT-server</td><td>Genereras av installationsprogrammet.</td><td>Lösenord för PostgreSQL-användaren med skrivskyddad tillgång.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleskt</td><td>RMT-server</td><td>SANT</td><td>Om värdet är SANT (standard) är funktionen för att hindra domänutelåsning aktiverad. Tillagt i version 2025.1.1. Du kan använda den här funktionen för att konfigurera RMT så att inloggningsförsöken avbryts innan domänen låses.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Heltal</td><td>RMT-server</td><td>600</td><td>Den tid under vilken alla försök att ansluta till Tableau Server begränsas innan anslutning tillåts igen. Tillagt i version 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Heltal</td><td>RMT-server</td><td>3</td><td>Tröskelvärdet för på varandra följande misslyckade inloggningsförsök till Tableau Server för att funktionen för att hindra domänutelåsning aktiveras. Tillagt i version 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Sträng</td><td>RMT Server och Agent</td><td>Ej tillämpligt</td><td>Värdnamn i certifikatet som ska användas vid anslutning till RabbitMQ via TLS.</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleskt</td><td>RMT Server och Agent</td><td>FALSKT</td><td>Aktivera/inaktivera TLS-anslutning till RabbitMQ.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Heltal</td><td>RMT Server och Agent</td><td>5672</td><td>Värdportnummer för RabbitMQ.</td></tr><tr class="even"><td><code>mq:virtualHost</code></td><td>Sträng</td><td>RMT Server och Agent</td><td>tabrmt</td><td>Anslutning till RMT Server eller Agent. För Agent kan du ändra den här inställningen genom att registrera agenten med en startfil. För RMT Server hanteras värdet av installationsprogrammet.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Sträng</td><td>RMT-server</td><td>&nbsp;</td><td>Visa en specifik anpassad svarsrubrik.<p>Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/rmt-response-headers.htm" class="xref">Svarsrubriker för Tableau Resource Monitoring Tool (RMT)</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Sträng</td><td>RMT-server</td><td>&nbsp;</td><td>Visa alla anpassade svarsrubriker.<p>Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/rmt-response-headers.htm" class="xref">Svarsrubriker för Tableau Resource Monitoring Tool (RMT)</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleskt</td><td>Agent</td><td>SANT</td><td>Aktivera eller inaktivera agentens webbgränssnitt.</td></tr></tbody></table>

Använd kommandot [set](#heading--set) för att ändra det aktuella konfigurationsvärdet.

## rmtadmin get-user

**Obs!** Tillagt i version 2024.2.

Listar uppgifter om användarkontot för det angivna användarnamnet om användarkontot finns. Uppgifterna omfattar användarnamn, autentiseringsläge och rollbehörigheter.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin get-user [options][global option]`

### Alternativ

\--username

Användarnamnet för användarkontot.

**Exempel:**

rmtadmin get-user --username=<username> 

## rmtadmin help

Visar allmän hjälp om kommandoradsgränssnittet och tillgängliga kommandon.

**Detta kommando kan användas på både RMT Server och agenten.**

### Synopsis

`rmtadmin help`

Visa hjälp och användningsinformation för ett specifikt kommando:

**Detta kommando kan användas på både RMT Server och agenten.**

`rmtadmin help [command]`

## rmtadmin master-setup

Konfigurerar RMT Server med angivna alternativ. Används både under installation och efter installationskonfigurationer.

### Synopsis

`rmtadmin master-setup [options][global option]`

De konfigurerade alternativen anges nedan:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Standard</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--admin-password</td><td><p>Ja (krävs endast för första installationen)</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td>Lösenordet för administratörsanvändaren.</td></tr><tr><td>--admin-password-file</td><td><p>Ja (krävs endast för första installationen)</p><p>Lösenord kan tillhandahållas i kommandoraden eller i en fil som innehåller lösenordet som ska användas. Om inget av dem anges blir du ombedd att ange lösenordet.</p></td><td>Ej tillämpligt</td><td>Lösenordet för administratörsanvändaren.</td></tr><tr><td>--admin-username</td><td>Nej</td><td>admin</td><td>Användarnamnet för administratörsanvändaren.</td></tr><tr><td>--skip-admin-creation<p><strong>Tillagt:</strong>&nbsp;version 2020.4.0</p><p><strong>Utfasat:</strong>&nbsp;version 2022.3.0</p></td><td><p>Nej</p><p>Det här alternativet får endast användas när du genomför konfigurationsuppdateringen efter installation.</p><p>I versioner där det här alternativet är giltigt (2020.4.0–2022.2.x) misslyckas kommandot och inga uppdateringar genomförs, om det inte används under konfigurationsuppdateringar efter installationen.</p><p>I version 2022.3.0 och senare skapar kommandot admin vid behov.</p></td><td>Falskt</td><td><p>Hoppa över skapandet av användarnamn och lösenord för administratör.</p></td></tr><tr><td>--http-port</td><td>Nej</td><td>80</td><td>&nbsp;</td></tr><tr><td>--require-https</td><td>Nej</td><td>Falskt</td><td>Omdirigera http-trafik till HTTPS.</td></tr><tr><td>--https-certificate-mode</td><td>Nej</td><td><p>”Standard”</p><p>Tillgängliga alternativ:</p><ul><li>Standard</li><li>Butik (endast Windows)</li><li>Lokal</li></ul></td><td><p>Typen av certifikatsökning som ska utföras för HTTPS-certifikatet.</p><p><b>Standard:</b> i det här läget används det självsignerade standardcertifikatet som tillhandahålls av installationsprogrammet.</p><p><b>Arkiv:</b> denna funktion låter dig mata in tumavtrycket av ett certifikat i Windows certifikatarkiv.</p><p><b>Lokal:</b> låter dig ange ett filbaserat certifikat i mappen <b>config</b>.</p></td></tr><tr><td>--https-certificate-store-thumbprint</td><td>Nej</td><td>Null</td><td>HTTPS-certifikatets hash/tumavtryck som du ska söka efter i certifikatläget ”Arkiv”.</td></tr><tr><td>--https-certificate-local-name</td><td>Nej</td><td><p>Null</p><p>Obs! Om detta inte anges, installeras <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> med ett självsignerat certifikat och använder det certifikatet för HTTPS-kommunikationer.</p></td><td>Namnet på HTTPS-certifikatfilen.</td></tr><tr><td>--https-certificate-local-password</td><td>Nej</td><td>Null</td><td>Lösenord som används för HTTPS-certifikatet.</td></tr><tr><td>--https-certificate-local-password-file</td><td>Nej</td><td>Null</td><td>Sökvägen till filen som innehåller lösenord som används för HTTPS-certifikatet.</td></tr><tr><td>--confirm</td><td>Nej</td><td>Uppmaning till bekräftelse.</td><td>Bekräftar omstarten av RMT Server.</td></tr><tr><td>--host</td><td><p>Nej</p><p class="note"><b>Obs!</b> Vi rekommenderar inte att du ändrar detta värde.</p></td><td>Det aktuella konfigurationsvärdet eller datornamnet.</td><td>Föredragen URL för åtkomst till Resource Monitoring Tool-servern. Servern lyssnar på alla IP-adresser, oavsett värdnamn.</td></tr><tr><td>--db-config=external</td><td>Nej</td><td>Inget.<br>Detta används endast när lagringsplatsen är konfigurerad externt för RMT Server.</td><td>Använd detta för att konfigurera RMT Server för användning med en extern lagringsplats. Du behöver inte ange detta om du vill att PostgreSQL-databasen ska installeras lokalt.</td></tr><tr><td>--db-server</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td><p>Detta är servernamnet för databasen PostgreSQL som installeras med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Om du använder en extern lagringsplats som finns på AWS RDS bör detta vara RDS-instansens namn.</p></td></tr><tr><td><p>--db-ssl-mode</p><p>Version:&nbsp;tillagt i version 2023.1.0.</p></td><td>Nej</td><td><code>Prefer</code></td><td><p>Detta avgör SSL/TLS-krypteringen för anslutningen till den PostgreSQL-databas som installeras med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Alternativen är <code>Prefer </code>(standard), <code>VerifyCA</code> och <code>VerifyFull</code>. Du hittar mer information i <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">dokumentationen för Npgsql</a> (på engelska).</p></td></tr><tr><td>--db-port</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Portnummer för databas-servern.</td></tr><tr><td>--db-username</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td><p>Användarnamn som används för att ansluta till PostgreSQL-databasen som installerades med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Om du använder en extern lagringsplats som finns på AWS RDS bör detta vara ”postgres”.</p></td></tr><tr><td>--db-password</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td><p>Lösenord för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Om du använder en extern lagringsplats som finns på AWS RDS är detta användarlösenordet du skapade när du skapade RDS-instansen.</p></td></tr><tr><td>--mq-config=external</td><td>Nej</td><td>Inget <br>Det här alternativet anges endast när meddelandetjänsten finns externt för RMT Server.</td><td>Detta alternativ konfigurerar RMT Server för användning med en extern Rabbit MQ-meddelandetjänst.</td></tr><tr><td>--mq-server</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Namnet på servern där meddelandekön finns.</td></tr><tr><td>--mq-port</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Porten för meddelandekö.</td></tr><tr><td>--mq-vhost</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Den virtuella värden för meddelandekön.</td></tr><tr><td>--mq-username</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Användarnamnet som används för att ansluta till meddelandekön.</td></tr><tr><td>--mq-password</td><td>Nej</td><td>Det aktuella konfigurationsvärdet eller installationsprogrammets standardvärde.</td><td>Lösenordet för användarkontot som används för att ansluta till meddelandekön.</td></tr><tr><td>--mq-enable-tls</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>falskt</b>.</td><td>Kräver TLS-anslutning för att ansluta till meddelandekön.</td></tr><tr><td>--mq-tls-certificate-host</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>null</b>.</td><td>Kanoniskt namn på servern där meddelandekön finns. Detta måste stämma överens med namnet på certifikatet.</td></tr><tr><td>--password-salt</td><td>Nej</td><td>Slumpmässig</td><td><p>Globalt salt som används för att hasha lösenordet.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-length</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>10</b>.</td><td><p>Minsta lösenordslängd.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-numeric</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>1</b>.</td><td><p>Minsta tillåtna antal numeriska tecken i lösenordet.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-special</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>1</b>.</td><td><p>Minsta tillåtna antal specialtecken i lösenordet.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-latin</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>5</b>.</td><td><p>Minsta tillåtna antal latinska tecken i lösenordet.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-require-mixed-case</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>sant</b>.</td><td><p>Kräver både versaler och gemener i lösenord.</p><p>Detta gäller för lokala användarkonton som har skapats i <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--auth-timeout-minutes</td><td>Nej</td><td>Aktuellt konfigurationsvärde eller <b>240</b>.</td><td>Antalet minuter innan användarautentiseringen löper ut för sessionen.</td></tr><tr><td>--auth-sliding-expiration</td><td>Nej</td><td>Aktuell konfiguration eller <b>sant</b>.</td><td>Huruvida timeoutperioden för autentisering ska återställas med användaraktivitet.</td></tr></tbody></table>

**Exempel:**

**Ange administratörslösenord**: `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**Uppdatera porten efter installation**: `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Återställer lösenordet för ett visst Resource Monitoring Tool\-användarkonto.

Detta kommando fungerar endast på RMT Server.

### Synopsis

`rmtadmin passwd [positional parameter][global option]`

### Positionsparameter

användarnamn

Namnet på användaren som du vill ändra lösenord för.

**Exempel:** `rmtadmin passwd <username>`

## rmtadmin query

Utför en rå SQL-fråga mot Resource Monitoring Tool\-databasen och sparar resultatet i en utdatafil.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin query [positional parameter][options] [global option]`

### Positionsparameter

sql

SQL-kommandotext som ska köras. Du kan uppge flera SQL-kommandon. Om du vill använda en fil med SQL-kommandon använder du **@** som prefix till filnamnet.

### Alternativ

\--outfile=VALUE

Namn på zip-filen som du vill att frågeresultaten ska anges i. Standard är _queryresults.zip_

\--force

Skriver över den befintliga filen.

\--timeout=VALUE

Timeout för frågan. Ange i sekunder

\--commit

Tillämpar alla eventuella ändringar som gjorts av SQL-kommandot på databasen. Som standard körs SQL-kommandot som en transaktion, men den återställs vid slutförandet.

**Exempel:** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Obs!** Tillagt i version 2020.2

Registrerar agenten med en startfil. Du kan ladda ner startfilen med hjälp av kommandot [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file).

Det här kommandot kan endast användas på agenten och ska köras på den dator som du vill installera agenten på.

### Synopsis

`rmtadmin register [options][positional parameter] [global option]`

### Positionsparameter

bootstrap

Filsökvägen innefattande namnet på startfilen.

### Alternativ

\--username

Obligatoriskt. Namn på den administratörsanvändare som skapades under installationen av RMT Server.

\--password

Obligatoriskt. Lösenord för användarkontot.

\--password-file

Sökväg innefattande filnamnet som innehåller lösenordsinformationen. Lösenord kan anges på kommandoraden eller i en fil som innehåller lösenordet. Om inget av dem anges blir du ombedd att ange lösenordet.

\--server-name

Namn på noden där agenten installeras. Om inget namn anges används datornamnet.

\--server-description

Anpassad beskrivning av servern.

**Exempel:** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Startar om Resource Monitoring Tool\-programmen. Vid körning från datorn där RMT Server är installerat startas RMT Server-programmet om. Vid körning på en nod där agenten är installerad startas endast Agent-programmet på den specifika noden om.

Detta kommando kan köras från både RMT Server och Agent.

**Obs!** RMT-servern stöder inte omstart av fjärragenter. Alternativet `--agent` fungerar endast lokalt på en agentnod. Om du har flera agenter måste du köra `rmtadmin restart --agent` (eller `rmtadmin restart`) direkt på varje enskild agentvärddator.

### Synopsis

`rmtadmin restart [options] [global option]`

### Alternativ

Om inget alternativ anges fungerar kommandot som om `-all` används:

**RMT-server:**

\--all

Startar om alla tjänster.

Startar om RMT Server.

\--mq

Startar om meddelandekötjänsten.

\--db

Startar om databastjänsten.

**Agent:**

\--agent

Startar om Agent-tjänsten som körs på datorn.

**Exempel:** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Roterar klientcertifikatet för agentmeddelandekön på agentdatorn. Kör det här kommandot efter att du har kört `rmtadmin rotate-mq-certificate` på servern.

Detta kommando måste köras från RMT Agent.

### Synopsis

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Positionsparameter

bootstrap

Filsökvägen innefattande namnet på startfilen.

### Alternativ

\--username

Obligatoriskt. Användarnamnet för den primära servern

\--password

Obligatoriskt. Lösenord för användarkontot till den primära servern.

\--password-file

Sökväg innefattande filnamnet som innehåller information om lösenordet till den primära servern. Lösenord kan anges på kommandoraden eller i en fil som innehåller lösenordet. Om inget av dem anges blir du ombedd att ange lösenordet.

\--confirm-restart

Bekräftar omstart av tjänsten och kringgår bekräftelsemeddelandet.

## rmtadmin rotate-mq-certificates

Roterar meddelandeköserver och klientcertifikat på servern.

Detta kommando måste köras från RMT Server.

### Synopsis

`rmtadmin rotate-mq-certificates [options]`

### Alternativ

\--confirm-restart

Bekräftar omstart av tjänsten och kringgår bekräftelsemeddelandet.

## rmtadmin servers

**Obs!** Tillagt i version 2021.2

Skapar en lista över Tableau Server-noder mellan alla miljöer eller på en specifik miljö.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin servers [positional parameter][global option]`

### Positionsparameter

env

Valfritt. Ange identifieraren för miljön för att få en lista över Tableau Server-noder som är registrerade i den miljön. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

## rmtadmin service-setup

**Obs!** Tillagt i version 2021.4. Används för att installera eller uppdatera inloggningsuppgifter för användare för Resource Monitoring Tool-tjänster, inklusive RMT Server, Agent, Rabbit MQ och PostgreSQL-databasen. Detta är användbart för att uppdatera tjänsteinformation efter installation.

**Det här kommandot fungerar på både RMT Server och Agent installerade i Windows.**

### Synopsis

`rmtadmin service-setup [positional parameter][options][global option]`

### Positionsparameter

Minst ett av följande värden måste anges:

alla

Uppdaterar alla tillgängliga tjänster. Kan köras på både RMT och Agent. När kommandot körs på en Tableau Server-nod, uppdateras Agent på noden i fråga.

master

Uppdaterar RMT Server.

agent

Uppdaterar agenten. Kan endast köras på agenten (Tableau Server-nod).

db

Uppdaterar databastjänsten. Kan endast köras på RMT Server.

mq

Uppdaterar meddelandekötjänsten. Kan endast köras på RMT Server.

### Alternativ

\--confirm

Valfritt. Bekräfta att du vill göra uppdateringar. Kan köras på både RMT och Agent. När kommandot körs på en Tableau Server-nod, uppdateras Agent på noden i fråga.

\--user-type

Krävs för RMT Server och Agent. Kontotypen som används för att köra RMT Server eller Agent. Tillåtna värden:

- Virtuellt konto (endast RMT Server)
- network-service
- local-system
- local-service
- användarnamn (användarnamn för lokalt användarkonto eller domänanvändarkonto)

\--username

Specificerar användarnamnet för kontot. Krävs om du använder ett användarkonto av typen lokal eller domän.

\--password

Specificerar lösenordet för kontot. Krävs om du använder ett användarkonto av typen lokal eller domän.

\--password-file

Valfritt. Sökvägen till filen, inklusive filnamnet där lösenordsinformationen lagras.

\--append-permissions

Valfritt. Lägger till nya behörigheter. Använd det här om du inte vill skriva över befintliga behörigheter.

## rmtadmin set

Anger värdet för en vald konfigurationsnyckel.

**Detta kommando fungerar på både RMT Server och Agent.**

### Synopsis

`rmtadmin set [positional parameter] [global option]`

### Positionsparametrar

nyckel

Den konfigurationsnyckel du vill ändra värdet för.

värde

\--master

Det nya värdet du vill använda.

**Exempel:** `rmtadmin set mq:port <port number>` där mq:port är nyckeln och <port number> är värdet.

### Konfigurationsnycklar som stöds

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Nyckel</th><th>Datatyp</th><th>Gäller för</th><th>STANDARD</th><th>Beskrivning</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleskt</td><td>RMT-server</td><td>FALSKT</td><td>Om värdet är SANT är det inte tillåtet att skapa användare med autentiseringsläget inställt på lokalt. Tillagt i version 2024.2.</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleskt</td><td>RMT-server</td><td>FALSKT</td><td>Om värdet är SANT tillåts inte användarhantering från användargränssnittet. Tillagt i version 2024.2.</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Heltal</td><td>RMT-server</td><td>100000</td><td>Det maximala antalet rader som tas bort per batch under rensningsåtgärder för borttagning av PostgreSQL. Öka värdet för att påskynda rensningen av databasen om du har en mycket stor installation med en databas som innehåller hundratusentals eller miljontals inaktuella rader. Tillagt i version 2025.3.4.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleskt</td><td>RMT-server</td><td>SANT</td><td>Om värdet är SANT (standard) är funktionen för att hindra domänutelåsning aktiverad. Tillagt i version 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Heltal</td><td>RMT-server</td><td>600</td><td>Den tid under vilken alla försök att ansluta till Tableau Server begränsas innan anslutning tillåts igen. Tillagt i version 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Heltal</td><td>RMT-server</td><td>3</td><td>Tröskelvärdet för på varandra följande misslyckade inloggningsförsök till Tableau Server för att funktionen för att hindra domänutelåsning aktiveras. Tillagt i version 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Sträng</td><td>RMT Server och Agent</td><td>Ej tillämpligt</td><td>Värdnamn i certifikatet som ska användas vid anslutning till RabbitMQ via TLS</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleskt</td><td>RMT Server och Agent</td><td>FALSKT</td><td>Aktivera/inaktivera TLS-anslutning till RabbitMQ.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Heltal</td><td>RMT Server och Agent</td><td>5672</td><td>Värdportnummer för RabbitMQ.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Sträng</td><td>RMT-server</td><td>&nbsp;</td><td>Ange värdet för en specifik anpassad svarsrubrik.<p>Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/rmt-response-headers.htm" class="xref">Svarsrubriker för Tableau Resource Monitoring Tool (RMT)</a>.</p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Sträng</td><td>RMT-server</td><td>&nbsp;</td><td>Ange värdena för flera anpassade svarsrubriker.<p>Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/rmt-response-headers.htm" class="xref">Svarsrubriker för Tableau Resource Monitoring Tool (RMT)</a>.</p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleskt</td><td>Agent</td><td>SANT</td><td>Aktivera eller inaktivera agentens webbgränssnitt.</td></tr></tbody></table>

### Alternativ

\--backup

Skapar en säkerhetskopia av konfigurationsfilen innan ändringar genomförs.

Använd kommandot [get](#heading--get) för att visa det aktuella konfigurationsvärdet.

## rmtadmin start

Startar Resource Monitoring Tool\-tjänsterna. Vid körning på RMT Server startas endast RMT Server. Vid körning på en agent startas agenten på den dator som du kör kommandot från.

Detta kommando fungerar på både RMT Server och Agent

### Synopsis

`rmtadmin start [options] [global option]`

### Alternativ

Minst ett alternativ måste anges:

**RMT-server:**

\--all

Startar alla tjänster.

\--master

Startar RMT Server.

\--mq

Startar meddelandekötjänsten.

\--db

Startar databastjänsten.

**Agent:**

\--agent

Startar Agent-tjänsten som körs på datorn.

**Exempel:** `rmtadmin start --all`

## rmtadmin status

Kontrollerar statusen för programmet och tjänster som körs på datorn som du kör det här kommandot på. För RMT Server bekräftar statusrapporten att RMT Server är ansluten till databasen och meddelandekön. För agenter bekräftar statusrapporten att agenten är ansluten till RMT Server.

**Detta kommando kan köras på både RMT Server och Agent.**

Det här kommandot returnerar följande:

- Programstatus (körs eller inte)
- Licensstatus
- MQ-anslutning
- Köinformation
- Använt minne
- Använt diskutrymme
- Tableau Server-version på datorn
- Processtopologi för Tableau Server som lagras i Agent-konfigurationsfilen.

Från och med version 2024.2.0 returnerar kommandot följande vid körning på RMT-servern:

- Varning för diskutrymmesanvändning om meddelandetabeller i den lokala databasen använder mer utrymme än varningströskeln (4 GB). Mer information finns i [Diskanvändningsvarningar för tabeller med felsökningsmeddelanden](https://help.tableau.com/current/server/sv-se/rmt-troubleshoot-messaging-table-disk-usage-warning.htm).

### Synopsis

`rmtadmin status [global option]`

## rmtadmin stop

Stoppar Resource Monitoring Tool\-tjänsterna. När detta kommando körs på RMT Server stoppas endast RMT Server. Vid körning på en dator som Agent är installerat på stoppas agenten på den datorn.

**Detta kommando kan köras på både RMT Server och Agent.**

### Synopsis

`rmtadmin stop [options] [global option]`

### Alternativ

Minst ett alternativ måste anges:

**RMT-server:**

\--all

Stoppar alla tjänster.

\--master

Stoppar RMT Server.

\--mq

Stoppar meddelandekötjänsten.

\--db

Stoppar databastjänsten.

**Agent:**

\--agent

Stoppar Agent-tjänsten som körs på datorn.

**Exempel:** `rmtadmin stop --db`

## rmtadmin test-env

**Obs!** Tillagt i version 2021.2

Testar de olika anslutningspunkterna mellan Resource Monitoring Tool och Tableau Server. Detta inbegriper test av anslutningen till Tableau Server-lagringsplatsen, Tableau Server API-anslutningar och Advanced Management\-funktioner.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin test-env [positional parameter][global option]`

### Positionsparameter

\--env

Valfritt. Identifieraren för miljön som Resource Monitoring Tool övervakar. Det här är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

\--force

Valfritt. Använd det här alternativet för att uppdatera baslinjen omedelbart även om inte tillräckliga data är tillgängliga. Som standard väntar kommandot 50 lyckade inläsningar innan baslinjen beräknas

## rmtadmin update-baseline

**Obs!** Tillagt i version 2021.4

Uppdaterar baslinjen för alla vyinläsningar. Baslinjen är den 95:e percentilen av 50 lyckade inläsningar av en vy.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin update-baseline [options][global option]`

### Alternativ

env

Obligatoriskt. Detta är den systemgenererade identifieraren. Du hittar den genom att gå till **Admin** > **Environments** **\>** **Edit Environment**. På den här sidan visas identifieraren för miljön i avsnittet **Environment Details**.

## rmtadmin update-env

**Obs!** Tillagt i version 2021.2

Uppdaterar miljöinställningarna.

**Detta kommando fungerar endast på RMT Server.**

### Synopsis

`rmtadmin update-env [options][global option]`

### Alternativ

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col style="width: 234px;"></colgroup><thead><tr><th>Alternativ</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td>--non-interactive</td><td><p>Nej</p><p></p></td><td>Avaktiverar alla interaktiva meddelanden.</td></tr><tr><td>--no-test</td><td><p>Nej</p><p></p></td><td>Avaktiverar test-API och anslutningar till lagringsplatser.</td></tr><tr><td>--name</td><td>Ja</td><td>Miljöns namn.</td></tr><tr><td>--id</td><td>Nej</td><td>Identifierare för den miljö som används i URL:er för webbgränsnsittet. <p>Detta är den systemgenererade identifieraren. Du hittar den genom att gå till <b>Admin</b> &gt; <b>Environments</b> <b>&gt; </b><b>Edit Environment</b>. På den här sidan visas identifieraren för miljön i avsnittet <b>Environment Details</b>.</p></td></tr><tr><td>--gateway-url</td><td><p>Nej</p><p>&nbsp;</p></td><td><p>URL-adressen som används för att komma åt Tableau Server-gateway.</p></td></tr><tr><td>--version</td><td>Nej</td><td>Tableau Server-version som miljön kommer att övervaka.</td></tr><tr><td>--api-username</td><td>Nej</td><td>Användarnamnet för kontot som används för att ansluta till Tableau Servers API:er. Användarkontot ska vara en Tableau Server-administratör med åtkomst till alla Tableau Server-platser.</td></tr><tr><td>--api-password</td><td>Nej</td><td><p>Lösenord för Tableau Server API-användarkontot som används för att ansluta till Tableau Servers API:er.</p></td></tr><tr><td>--api-password-file</td><td>Nej</td><td>Sökvägen till filen som innehåller lösenordet till användarkontot för Tableau Server API.</td></tr><tr><td>--repository-server</td><td>Nej</td><td>Detta är servernamnet för databasen PostgreSQL som installeras med <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td></tr><tr><td>--repository-port</td><td>Nej</td><td>Portnumret för Tableau Server-lagringsplatsdatabasen.</td></tr><tr><td>--repository-username</td><td>Nej</td><td><p>Användarnamn som används för att ansluta till PostgreSQL-databasen som installerades med Tableau Server-lagringsplatsen.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password</td><td>Nej</td><td><p>Lösenord för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau-servern.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> öppnar Tableau Server-lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för <b>skrivskyddade</b> databasanvändare. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/perf_collect_server_repo.htm#Get" class="xref">Aktivera åtkomst till Tableau Server-lagringsplatsen</a>.</p></td></tr><tr><td>--repository-password</td><td>Nej</td><td>Sökvägen inklusive namnet på filen som innehåller lösenordet för användarkontot som används för att ansluta till PostgreSQL-databasen som är installerad med Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>Nej</p></td><td><p>SSL-läge för Tableau Server-lagringsplatsen:</p><p><b>Föredra</b> SSL eller <b>Kräv</b> SSL för att konfigurera SSL-anslutningar till Tableau-lagringsplatsen.</p><p><b>Avaktivera</b> för att aldrig använda SSL för att göra Tableau Server-lagringsplatsanslutningar.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>Nej</p></td><td>När du konfigurerar Tableau Server PostgreSQL för att tillåta direktanslutningar skapar Tableau Server ett certifikat och nycklar. Du kan välja att antingen tillhandahålla tumavtrycket för certifikatet som genererades av Tableau Server, eller kopiera filen <b>server.crt</b> till datorn som kör Resource Monitoring Tool Server. Om du väljer att kopiera certifikatfilen behöver du inte ange tumavtrycket. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/ssl_config_direct_cx.htm" class="xref">Konfigurera Postgres SSL för att tillåta direktanslutningar från klienter</a>.</td></tr></tbody></table>

**Exempel:**`rmtadmin update-env --name=<new name>`

## rmtadmin users

Visar en lista över Resource Monitoring Tool\-användarkonton.

Detta kommando fungerar endast på RMT Server.

### Synopsis

`rmtadmin users`

## rmtadmin version

Visar aktuell versionsinformation för RMT Server vid körning på RMT Server-datorn. Visar aktuell versionsinformation för agenten som är installerad på den dator som du kör kommandot från.

**Detta kommando kan köras på både RMT Server och Agent.**

### Synopsis

`rmtadmin version`

## rmtadmin ziplogs

Skapar en ZIP-arkivfil som innehåller Resource Monitoring Tool\-loggfilerna.

**Detta kommando fungerar på både RMT Server och Agent, men innehåller endast loggfilerna från det program som kommandot körs på.**

### Synopsis

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Positionsparameter

filename

Namn på den utmatade zip-filen. Om inget namn anges används namnet log.zip.

### Alternativ

\--force

Skriver över den befintliga filen.

**Exempel:** `rmtadmin ziplogs <zip file name> --force`

## Globala alternativ

\--help

Visar hjälpen för kommandot.