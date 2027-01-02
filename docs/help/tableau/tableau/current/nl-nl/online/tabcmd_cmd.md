---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 299e91bb133795e09e4bf34c429a1445ba4eff53df9cb2c7338b875cfef80991
title: tabcmd-opdrachten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/tabcmd_cmd.md
canonical_url: https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c01f59e19c6661953629777b67c8588cb82ebdf79ea64de02166f8ed44ea56c
description: Reference for tabcmd commands and their options.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tabcmd-opdrachten

**Belangrijk:** van augustus 2024 tot en met maart 2025 worden Tableau Cloud-sites gemigreerd naar [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) van Salesforce. Als gevolg van de migratie wordt tabcmd 1.0 niet langer ondersteund. Plan uw migratie naar tabcmd 2.0 zo snel mogelijk om te zorgen dat hiervan u geen hinder ondervindt. Deze buitengebruikstelling heeft geen gevolgen voor Tableau Server.

**Opmerking:** in de meeste gevallen moet u het opdrachtregelprogramma tabcmd 2.0 (tabcmd 2.0) gebruiken met Tableau Cloud. Tabcmd 2.0 is beschikbaar op [Tableau tabcmd](https://tableau.github.io/nl-nl/tabcmd). Met deze nieuwe versie kunt u: tabcmd-opdrachten uitvoeren op MacOS en Linux, verifiëren met persoonlijke toegangstokens (PAT's) en voldoen aan de vereisten voor meervoudige verificatie (MFA). Versie 2.0 is gebouwd op openbare eindpunten die beschikbaar zijn in een op Python gebaseerde Tableau Server Client (TSC).

Met het opdrachtregelhulpmiddel tabcmd kunt u de volgende opdrachten in Tableau Cloud gebruiken:

[login](#id5fba51c9-5608-4520-8ceb-2caf4846a2be)

[logout](#id8f512aec-57a4-4ed4-94c4-86e91ea9cc9c)

[get _url_](#id7e0a0627-ad89-4135-a1c2-85b1d8472568)

[addusers](#id1999d76f-638e-47d4-86ac-fe8e206ed364) (voor groeperen)

[creategroup](#idbfa546df-2be7-444f-8bb8-07978b127783)

[deletegroup](#id0d009916-bee3-4ef0-a6ac-22188c0e7f30)

[exporteren](#id7cb8d032-a4ff-43da-9990-15bdfe64bcd0)

[createproject](#id5a3316ed-45bb-4da4-b557-58492b2d4ac8)

[deleteproject](#idfdf59712-84ed-4590-9471-541d316917a6)

[publish](#iddf805b62-18ff-4497-9245-adc6905b2084)

[createextracts](#id5a3316ed-45bb-4da4-b557-1111112d4ac8)

[refreshextracts](#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)

[deleteextracts](#id5a3316ed-45bb-4da4-b557-2222222d4ac8)

[verwijderen van _werkmap-naam_ of _databron-naam_](#idfdf59712-84ed-4590-9471-541d316917a6)

[createsiteusers](#idd1b7729f-dd20-475a-96f6-17fcd2577894)

[deletesiteusers](#deletesiteusers)

[removeusers](#id5cc30cba-44b8-48b0-93d6-5707938d157a)

[version](#id825f5d18-529c-408a-b876-57693195bbdd)

## addusers _group-name_

Voegt gebruikers toe aan de opgegeven groep.

**Voorbeeld**

`tabcmd addusers "Development" --users "users.csv"`

### Opties

`--users`

Voeg de gebruikers in het opgegeven bestand `.csv` toe aan de opgegeven groep. Het bestand moet een eenvoudige lijst zijn met één gebruikersnaam per regel. Gebruikersnamen zijn niet hoofdlettergevoelig. De gebruikers zouden al aangemaakt moeten zijn op Tableau Cloud.

Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/online/nl-nl/csvguidelines.htm) voor meer informatie.

`--[no-]complete`

Wanneer ingesteld op `complete`, vereist deze optie dat alle rijen geldig moeten zijn voordat een wijziging kan worden doorgevoerd. Indien niet opgegeven, wordt `--complete` gebruikt.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createextracts

Maakt extracten voor een gepubliceerde werkmap of databron.

### Opties

`-d`, `--datasource`

De naam van de doeldatabron voor extract-aanmaak.

`--embedded-datasources`

Een lijst gescheiden door spaties met ingesloten databronnamen in de doelwerkmap. Zet dubbele aanhalingstekens om databronnamen met spaties. Alleen beschikbaar bij het maken van extracten voor een werkmap.

`--encrypt`

Versleuteld extract maken.

`--include-all`

Alle ingesloten databronnen in de doelwerkmap opnemen. Alleen beschikbaar bij het maken van extracten voor werkmap.

`--parent-project-path`

Pad van het project dat het bovenliggende item is van het project met de doelresource. De projectnaam moet --project bevatten.

`--project`

De naam van het project dat de doelresource bevat. Alleen nodig als --werkmap of --databron is opgegeven. Als er niets is opgegeven, wordt het standaardproject ‘Standaard’ gebruikt.

`-u`, `-url`

De canonieke naam voor de resource die in de URL wordt weergegeven.

`-w`, `-workbook`

De naam van de doelwerkmap voor extract-aanmaak.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## creategroup _group-name_

Maakt een groep aan. Gebruik `addusers` om gebruikers toe te voegen nadat de groep is aangemaakt.

**Voorbeeld**

`tabcmd creategroup "Development"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createproject _project-name_

Maakt een project aan.

**Voorbeeld**

`tabcmd createproject -n "Quarterly_Reports" -d "Workbooks showing quarterly sales reports."`

### Opties

`-n`, `--name`

Geeft de naam op van het project dat u wilt maken.

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `-n`. Om bijvoorbeeld een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" -n "Nested"`.

`-d`, `--description`

Geeft een beschrijving voor het project op.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsiteusers _filename.csv_

Voegt gebruikers toe aan een site op basis van informatie uit een .csv-bestand (comma-separated values). Als de gebruiker nog niet op de server is aangemaakt, wordt met deze opdracht de gebruiker aangemaakt voordat deze aan de site wordt toegevoegd.

Het .csv-bestand moet een of meer gebruikersnamen bevatten en kan daarnaast (voor elke gebruiker) een wachtwoord, volledige naam, licentietype, beheerdersniveau, uitgever (ja/nee) en e-mailadres bevatten. Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/online/nl-nl/csvguidelines.htm) voor informatie over de indeling van het .csv-bestand.

Als alternatief voor opnemen van beheerders- en uitgeversrechten in het .csv-bestand, kunt u informatie over het toegangsniveau doorgeven met de optie `--role` en de siterol op te geven die u wilt toewijzen aan de gebruikers in het .csv-bestand.

Standaard worden gebruikers toegevoegd aan de site waarop u bent aangemeld. Om gebruikers aan een andere site toe te voegen, neemt u de algemene optie `--site` op en geeft u die site op. (U moet over de juiste machtigingen beschikken om gebruikers aan te maken voor de site die u opgeeft.)

**Voorbeeld**

`tabcmd createsiteusers "users.csv" --role "Explorer"`

### Opties

`--admin-type`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--auth-type`

Stelt het verificatietype (`TableauID` of `SAML`) in voor alle gebruikers in het `.csv`\-bestand. Als dit niet is opgegeven, is de standaard `TableauID`.

**Opmerking:** om SAML-verificatie te kunnen gebruiken, moet de site zelf ook SAML-compatibel zijn. Zie [SAML-verificatie op een site of TCM inschakelen](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm) voor informatie.

`--[no-]complete`

Buiten gebruik gesteld. Standaard foutgedrag: als er meer dan 3 fouten binnen een periode van tien rijen optreden, mislukt de opdracht.

`--no-publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--nowait`

Niet wachten totdat asynchrone jobs zijn voltooid.

`--publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--role`

Geeft een siterol op voor alle gebruikers in het `.csv`\-bestand. Wanneer u siterollen wilt toewijzen met de optie --role, maakt u voor elke siterol een apart .csv-bestand.

Geldige waarden zijn: `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer` en `Unlicensed`.

De standaardwaarde is `Unlicensed` voor nieuwe gebruikers en ongewijzigd voor bestaande gebruikers. Gebruikers worden ook als niet-gelicentieerd toegevoegd als u een op gebruikers gebaseerde serverinstallatie hebt, en als de opdracht `createsiteusers` een nieuwe gebruiker aanmaakt, maar u hebt de limiet voor het aantal licenties voor uw gebruikers al bereikt.

**Opmerking:** als u in een Tableau Server met meerdere sites de siterol `ServerAdministrator` wilt toewijzen met de optie `--role`, gebruikt u de opdracht [`createusers`](#createusers) in plaats van `createsiteusers`.

`--silent-progress`

Geef geen voortgangsberichten voor de opdracht weer.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## verwijderen van _werkmap-naam_ of _databron-naam_

Verwijdert de opgegeven werkmap of databron van de server.

Deze opdracht gebruikt de naam van de werkmap of databron zoals deze op de server staat en niet de bestandsnaam op het moment van publicatie.

**Voorbeeld**

`tabcmd delete "Sales_Analysis"`

### Opties

`-r`, `--project`

De naam van het project met de werkmap of databron die u wilt verwijderen. Indien niet opgegeven, wordt uitgegaan van het project ’Standaard’.

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `-r`. Om bijvoorbeeld een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" -r "Nested"`.

`--workbook`

De naam van de werkmap die u wilt verwijderen.

`--datasource`

De naam van de databron die u wilt verwijderen.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteextracts

Verwijdert extracten voor een gepubliceerde werkmap of databron.

### Opties

`-d`, `--datasource`

De naam van de doeldatabron voor extractverwijdering.

`--embedded-datasources`

Een lijst gescheiden door spaties met ingesloten databronnamen in de doelwerkmap. Zet dubbele aanhalingstekens om databronnamen met spaties. Alleen beschikbaar bij het verwijderen van extracten voor een werkmap.

`--encrypt`

Versleuteld extract maken.

`--include-all`

Alle ingesloten databronnen in de doelwerkmap opnemen.

`--parent-project-path`

Pad van het project dat het bovenliggende item is van het project met de doelresource. De projectnaam moet --project bevatten.

`--project`

De naam van het project dat de doelresource bevat. Alleen nodig als --werkmap of --databron is opgegeven. Als er niets is opgegeven, wordt het standaardproject ‘Standaard’ gebruikt.

`-u`, `-url`

De canonieke naam voor de resource die in de URL wordt weergegeven.

`-w`, `-workbook`

De naam van de doelwerkmap voor extractverwijderen.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletegroup _group-name_

Verwijdert de opgegeven groep van de server.

**Voorbeeld**

`tabcmd deletegroup "Development"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteproject _project-name_

Verwijdert het opgegeven project van de server.

Met `tabcmd` kunt u alleen een project op het hoogste niveau in een projecthiërarchie opgeven. Om taken te automatiseren die u wilt uitvoeren op een project binnen een bovenliggend project, gebruikt u de equivalente Tableau [REST-API](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_ref.htm#API_Reference "Opent REST API-referentie in nieuw browsertabblad")\-aanroep.

**Voorbeeld**

`tabcmd deleteproject "Designs"`

### Optie

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven bij de opdracht. Om bijvoorbeeld een project met de naam ’Designs’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" "Designs"`.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesiteusers _filename.csv_

Verwijdert gebruikers van de site waarop u bent aangemeld. De te verwijderen gebruikers worden opgegeven in een bestand dat een eenvoudige lijst bevat met één gebruikersnaam per regel. (Er is geen aanvullende informatie vereist, behalve de gebruikersnaam.)

Als de server slechts één site heeft of als de gebruiker tot slechts één site behoort, wordt de gebruiker standaard ook van de server verwijderd. Als de server in een Tableau Server Enterprise-installatie meerdere sites bevat, worden gebruikers met de siterol **Serverbeheerder** van de site verwijderd, maar niet van de server.

Als de gebruiker eigenaar is van de inhoud, wordt de rol van de gebruiker gewijzigd in **Zonder licentie**. Maar de gebruiker wordt niet van de server of de site verwijderd. De inhoud is nog steeds eigendom van die gebruiker. Om de gebruiker volledig te verwijderen, moet u de eigenaar van de inhoud wijzigen en vervolgens opnieuw proberen de gebruiker te verwijderen.

**Voorbeeld**

`tabcmd deletesiteusers "users.csv"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## exporteren

Exporteert een weergave of werkmap van Tableau Cloud en slaat deze op in een bestand. Met deze opdracht kunt u ook alleen de data exporteren die voor een weergave zijn gebruikt. Weergavedata worden op samenvattingsniveau geëxporteerd. Als u data op detailniveau wilt exporteren, moet u de gebruikersinterface van Tableau Server gebruiken. Zie [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) voor details.

Let op het volgende wanneer u deze opdracht gebruikt:

- **Machtigingen**: om te exporteren, moet u de machtiging Afbeelding exporteren hebben. Standaard is deze machtiging Toegestaan of wordt deze Overgenomen voor alle rollen. Maar machtigingen kunnen per werkmap of weergave worden ingesteld.
- **Data exporteren**: als u alleen de data voor een weergave wilt exporteren, gebruikt u de optie `--csv`. Hiermee worden de samenvattingsdata die in een weergave worden gebruikt, geëxporteerd naar een .csv-bestand.
- **De weergave, werkmap of data opgeven die u wilt exporteren**
    
    - Gebruik een deel van de URL om op te geven wat u wilt exporteren, met name de tekenreeks `"workbook/view"` zoals deze wordt weergegeven in de URL voor de werkmap of weergave. Gebruik de beschrijvende naam niet en sluit de sessie-ID `:iid=_<n>_` in aan het einde van de URL.
        
        De Tableau-voorbeeldweergave _Order Details_ in de werkmap _Superstore_ heeft bijvoorbeeld een URL die lijkt op: `<server_name>/#/views/Superstore/OrderDetails?:iid=2`
        
        Om de weergave _Order Details_ te exporteren, gebruikt u de tekenreeks `Superstore/OrderDetails`.
        
        Gebruik _niet_ `Superstore/Order Details` of `Superstore/OrderDetails?:iid=2`.
    - Als de server meerdere sites uitvoert en de weergave of werkmap zich op een andere site dan Standaard bevindt, gebruikt u `-t <site_id>`.
    - Om een werkmap te exporteren, haalt u de URL-tekenreeks op door een weergave in de werkmap te openen en neemt u de weergave op in de tekenreeks die u gebruikt.
        
        In het bovenstaande voorbeeld gebruikt u de tekenreeks `Superstore/OrderDetails` om de werkmap _Superstore_ te exporteren.
    - Om een werkmap te exporteren, moet deze zijn gepubliceerd met Werkbladen als tabbladen tonen geselecteerd in het dialoogvenster Publiceren van Tableau Desktop.
        
        **Opmerking:** de Tableau-werkmap met de [beheerweergaven](https://help.tableau.com/current/online/nl-nl/adminview.htm) kan niet worden geëxporteerd.
    - Om de data die u downloadt te filteren, voegt u een parameterfilter toe met deze indeling:
        
        ?<filter\_name>=value
        
        of, als u op een parameter filtert en die parameter een weergavenaam heeft die overeenkomt met de naam van een meetwaarde of dimensie:
        
        `?Parameters.<filter_name>=value`
- De indeling van het opgeslagen bestand: uw opmaakopties zijn afhankelijk van wat u exporteert. Een werkmap kan alleen worden geëxporteerd als PDF met het argument `--fullpdf`. Een weergave kan worden geëxporteerd als een PDF (`--pdf`) of een PNG (`--png`).
- **De naam en locatie van het opgeslagen bestand** (optioneel): als u geen naam opgeeft, wordt deze afgeleid van de naam van de weergave of werkmap. Als u geen locatie opgeeft, wordt het bestand opgeslagen in uw huidige werkmap. Anders kunt u een volledig pad opgeven of een pad dat relatief is ten opzichte van uw huidige werkmap.
    
    **Opmerking**: u moet een bestandsnaamextensie opgeven, zoals `.csv` of `.pdf`. De opdracht voegt niet automatisch een extensie toe aan de bestandsnaam die u opgeeft.
- **Dashboard-webpaginaobjecten zijn niet opgenomen in PDF-exporten**: een dashboard kan optioneel een webpaginaobject bevatten. Als u een dashboard met een webpaginaobject exporteert naar PDF, wordt het webpaginaobject niet opgenomen in de PDF.
- **Niet-ASCII- en niet-standaard ASCII-tekens en PDF-exporteren**: als u een weergave of werkmap exporteert met een naam die een teken bevat dat buiten de ASCII-tekenset valt, of een niet-standaard ASCII-tekenset, moet u het teken met een URL versleutelen (met percentiel versleutelen).
    
    Als uw opdracht bijvoorbeeld de plaats `Zürich` omvat, moet u de URL versleutelen als `Z%C3%BCrich`:
    
    `tabcmd export "/Cities/Sheet1?locationCity=Z%C3%BCrich" -fullpdf`

**De cache wissen om realtime data te gebruiken**

U kunt de URL-parameter `?:refresh=yes` optioneel toevoegen om een nieuwe dataquery af te dwingen in plaats van de resultaten uit de cache te halen. Als u tabcmd gebruikt met uw eigen script en de URL-parameter `refresh` wordt veel gebruikt, kan dit een negatieve invloed hebben op prestaties. Het wordt aanbevolen dat u `refresh` alleen gebruikt wanneer realtime data nodig zijn. Bijvoorbeeld in één dashboard in plaats van in een hele werkmap.

**Voorbeelden**

_Weergaven_

`tabcmd export "Q1Sales/Sales_Report" --csv -f "Weekly-Report.csv"`

`tabcmd export -t Sales "Sales/Sales_Analysis" --pdf -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

`tabcmd export "Finance/InvestmentGrowth" --png`

`tabcmd export "Finance/InvestmentGrowth?:refresh=yes" --png`

_Werkmappen_

`tabcmd export "Q1Sales/Sales_Report" --fullpdf`

`tabcmd export "Sales/Sales_Analysis" --fullpdf --pagesize tabloid -f "C:\Tableau_Workbooks\Weekly-Reports.pdf"`

### Opties

`-f`, `--filename`

Slaat het bestand op met de opgegeven bestandsnaam en extensie.

`--csv`

Alleen weergeven. Exporteer de data van de weergave (samenvattingsdata) in de notatie `.csv`.

`--pdf`

Alleen weergeven. Als een PDF-bestand exporteren.

`--png`

Alleen weergeven. Exporteren als afbeelding in notatie `.png`.

`--fullpdf`

Alleen werkboek. Als een PDF-bestand exporteren. Het werkboek moet zijn gepubliceerd met Werkbladen als tabbladen tonen ingeschakeld.

`--pagelayout`

Stelt de paginastand (`landscape` of `portrait`) in van het geëxporteerde PDF-bestand. Als u dit niet opgeeft, wordt de Tableau Desktop\-instelling gebruikt.

`--pagesize`

Hiermee stelt u de paginagrootte van het geëxporteerde PDF-bestand in op een van de volgende waarden: `unspecified`, `letter`, `legal`, `note folio`, `tabloid`, `ledger`, `statement`, `executive`, `a3`, `a4`, `a5`, `b4`, `b5` of `quarto`. Standaard is `letter`.

`--width`

Stelt de breedte in pixels in. Standaard is 800 px.

`--height`

Stelt de hoogte in pixels in. Standaard is 600 px.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## get _url_

Haalt de bron op van Tableau Cloud die wordt weergegeven door de opgegeven (gedeeltelijke) URL. Het resultaat wordt als bestand geretourneerd.

Let op het volgende wanneer u deze opdracht gebruikt:

- **Machtigingen**: om een bestand op te halen, moet u de machtiging Downloaden/opslaan op internet als hebben. Standaard is deze machtiging toegestaan of wordt deze overgenomen voor alle rollen. Maar machtigingen kunnen per werkmap of weergave worden ingesteld.
- **Een weergave of werkmap opgeven om op te halen**: u geeft een weergave op die u wilt gebruiken met de tekenreeks `"/views/<workbookname>/<viewname>.<extension>"` en een werkmap met de tekenreeks `"/workbooks/<workbookname>.<extension>"` Vervang `<workbookname>` en `<viewname>` door de namen van de werkmap en de weergave zoals deze in de URL worden weergegeven wanneer u de weergave in een browser opent. Vervang<extension> door het type bestand dat u wilt opslaan. Gebruik de sessie-ID (`?:iid=<n>`) of de beschrijvende naam van de werkmap of weergave niet aan het einde van de URL.
    
    Wanneer u bijvoorbeeld een weergave _Regional Totals_ opent in een werkmap genaamd _Metrics Summary_, dan ziet de URL er ongeveer als volgt uit:
    
    `/views/MetricsSummary_1/RegionalTotals?:iid=1`
    
    Gebruik de tekenreeks `/views/MetricsSummary_1/RegionalTotals.<extension>` om de weergave op te halen.
    
    Gebruik de tekenreeks `/workbooks/MetricsSummary_1.<extension>` om de werkmap op te halen.
    
    Bij het downloaden van werkmappen en weergaven uit Tableau Cloud, wordt de inhoud van het .twb- of .twbx-bestand opgeslagen als tekst zonder opmaak. Alle data, inclusief filterwaarden die semantische aanwijzingen over de data kunnen geven, zijn leesbaar voor iedereen die het bestand opent.
- **Bestandsextensie**: de URL moet een bestandsextensie bevatten. De extensie bepaalt wat wordt geretourneerd. Een weergave kan worden geretourneerd in .pdf-, .png- of .csv-indeling (alleen samenvattingsdata). Een Tableau-werkmap wordt geretourneerd als .twb als deze verbinding maakt met een gepubliceerde databron of een live verbinding gebruikt, of als een .twbx-bestand als deze verbinding maakt met een data-extract.
    
    **Opmerking**: als u een weergave downloadt naar een PDF- of .png-bestand en als u een parameter voor `--filename` gebruikt die de extensie .pdf of .png bevat, hoeft u de extensie .pdf of .png niet in de URL op te nemen.
- **De naam en locatie van het opgeslagen bestand** (optioneel): de naam die u gebruikt voor `--filename` moet de bestandsextensie bevatten. Als u geen naam en bestandsextensie opgeeft, worden beide afgeleid van de URL-tekenreeks. Als u geen locatie opgeeft, wordt het bestand opgeslagen in uw huidige werkmap. Anders kunt u een volledig pad opgeven of een pad dat relatief is ten opzichte van uw huidige werkmap.
- **PNG-indeling** (optioneel): als het opgeslagen bestand een .png-bestand is, kunt u de grootte in pixels opgeven in de URL.

**De cache wissen om realtime data te gebruiken**

U kunt de URL-parameter `?:refresh=yes` optioneel toevoegen om een nieuwe dataquery af te dwingen in plaats van de resultaten uit de cache te halen. Als u tabcmd gebruikt met uw eigen scripts, kan gebruik van de parameter `refresh` een negatieve invloed hebben op prestaties. Het wordt aanbevolen dat u `refresh` alleen gebruikt wanneer realtime data nodig zijn. Bijvoorbeeld in één dashboard in plaats van in een hele werkmap.

**Voorbeelden**

_Weergaven_

`tabcmd get "/views/Sales_Analysis/Sales_Report.png" --filename "Weekly-Report.png"`

`tabcmd get "/views/Finance/InvestmentGrowth.pdf" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth" -f "Q1Growth.pdf"`

`tabcmd get "/views/Finance/InvestmentGrowth.csv"`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:size=640,480" -f growth.png`

`tabcmd get "/views/Finance/InvestmentGrowth.png?:refresh=yes" -f growth.png`

_Werkmappen_

`tabcmd get "/workbooks/Sales_Analysis.twb" -f "C:\Tableau_Workbooks\Weekly-Reports.twb"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## login

**Belangrijk:** tabcmd 1.0 ondersteunt geen meervoudige verificatie (MFA). Om tabcmd met Tableau Cloud te gebruiken, gebruikt u [Tableau tabcmd 2.0](https://tableau.github.io/nl-nl/tabcmd) (nieuw venster). Zie [Meervoudige verificatie en Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm) voor meer informatie over Tableau en meervoudige verificatie (MFA).

Meldt een Tableau Cloud\-gebruiker aan.

Gebruik de algemene opties `--server`, `--site`, `--username` en `--password` om een sessie te creëren.

**Opmerking**: wanneer u de opdracht **tabcmd login** gebruikt, kunt u eenmalige SAML-aanmelding (SSO) niet gebruiken. Zelfs als uw site is geconfigureerd voor SAML. Om in te loggen, moet u de gebruikersnaam en het wachtwoord invoeren van een gebruiker die op uw site is aangemaakt. U krijgt de machtigingen van de Tableau Cloud\-gebruiker waarmee u bent aangemeld.

Als u wilt inloggen met dezelfde informatie die u al hebt gebruikt om een sessie te maken, geeft u gewoon de optie `--password` op. Er wordt gebruik gemaakt van de server en de gebruikersnaam die in de cookie zijn opgeslagen.

Als de server een andere poort dan 80 (de standaardpoort) gebruikt, moet u de poort opgeven.

U hebt de optie `--site` (`-t`) alleen als de server meerdere sites verwerkt en u zich aanmeldt bij een andere site dan de standaardsite. Als u geen wachtwoord opgeeft, wordt u om een wachtwoord gevraagd. Als de optie `--no-prompt` is opgegeven en er geen wachtwoord wordt opgegeven, mislukt de opdracht.

Zodra u bent ingelogd, blijft de sessie doorlopen totdat deze op de server verloopt of totdat de opdracht `logout` wordt uitgevoerd.

**Voorbeeld**

Log in bij de Tableau Cloud\-site met de opgegeven site-ID:

`tabcmd login -s https://prod-useast-b.online.tableau.com -t siteID -u user@email.com -p password`

### Opties

`-s`, `--server`

Als u de opdracht uitvoert vanaf een Tableau Server-computer die zich in uw netwerk bevindt, kunt u `http://localhost` gebruiken. Geef anders de URL van de computer op, bijvoorbeeld `http://bigbox.myco.com` of `http://bigbox`.

Als de server SSL gebruikt, moet u `https://` opgeven in de URL van de computer.

Voor Tableau Cloud geeft u de volledige URL op, inclusief de pod waarop uw site is geïmplementeerd. Bijvoorbeeld: `https://prod-useast-b.online.tableau.com`.

`-t`, `--site`

Voeg deze optie toe als de server meerdere sites heeft en u zich aanmeldt bij een andere site dan de standaardsite.

De site-ID wordt als unieke identificatiecode voor de site gebruikt in de URL. Een site met de naam West Coast Sales kan bijvoorbeeld west-coast-sales als site-ID hebben.

`-u`, `--username`

De gebruikersnaam van de gebruiker die zich aanmeldt. Voor Tableau Cloud is de gebruikersnaam het e-mailadres van de gebruiker.

`-p`, `--password`

Wachtwoord voor de gebruiker die is opgegeven voor `--username`. Als u geen wachtwoord opgeeft, wordt u om een wachtwoord gevraagd.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `filename.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-x`, `--proxy`

Hiermee kunt u de HTTP-proxyserver en poort (Host:Port) voor de tabcmd-aanvraag opgeven.

`--no-prompt`

Niet om een wachtwoord vragen. Als geen wachtwoord wordt opgegeven, zal de opdracht `login` mislukken.

`--cookie`

Slaat de sessie-ID op bij het inloggen. Voor de volgende opdrachten hoeft u niet meer in te loggen. Deze waarde is de standaardwaarde voor de opdracht.

`--no-cookie`

Sla de data van de sessie-ID niet op na succesvolle aanmelding. Voor de volgende opdrachten is inloggen vereist.

`--timeout SECONDS`

Het aantal seconden dat de server moet wachten voordat de opdracht `login` wordt verwerkt. Standaard: 30 seconden.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## logout

Meldt af bij de server.

**Voorbeeld**

`tabcmd logout`

## Publiceren van _filename.twb(x)_, _filename.tds(x)_ of _filename.hyper_

Publiceert de opgegeven werkmap (.twb(x)), databron (.tds(x)) of het opgegeven extract (.hyper) naar Tableau Cloud.

Als u een werkmap publiceert, worden alle werkbladen in de werkmap standaard gepubliceerd zonder databasegebruikersnamen of -wachtwoorden.

De machtigingen die oorspronkelijk aan de werkmap of databron zijn toegewezen, worden gekopieerd uit het project waarnaar het bestand is gepubliceerd. De machtigingen voor de gepubliceerde bron kunnen worden gewijzigd nadat het bestand is gepubliceerd. 

Als de werkmap gebruikersfilters bevat, moet een van de miniatuuropties worden opgegeven.

**Opmerking:** het publiceren van uitgebreide of samengestelde databronnen met tabcmd wordt momenteel niet ondersteund. Als u een samengesteld werkmap- of databronbestand publiceert met tabcmd, wordt het niet correct gekoppeld aan de bovenliggende items op de server.

**Voorbeeld**

`tabcmd publish "analysis_sfdc.hyper" -n "Sales Analysis"   --oauth-username "user-name" --save-oauth`

Als het bestand zich niet in dezelfde map bevindt als tabcmd, geef dan het volledige pad naar het bestand op.

**Voorbeeld**

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis_sfdc.hyper" -n "Sales Analysis" --oauth-username "username" --save-oauth`

### Opties

`-n`, `--name`

Naam van de werkmap of databron op de server. Als u dit weglaat, wordt de werkmap, de databron of het data-extract vernoemd naar de bestandsnaam.

`-o`, `--overwrite`

Overschrijft de werkmap, databron of het data-extract als deze/dit al op de server aanwezig is.

`-r`, `--project`

Publiceert de werkmap, de databron of het data-extract in het opgegeven project. Publiceert naar het project 'Standaard' als dit niet is opgegeven.

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `-r`. Om bijvoorbeeld een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" -r "Nested"`.

`--db-username`

Met deze optie kunt u een databasegebruikersnaam publiceren met de werkmap, databron of het data-extract.

Als u verbinding maakt met de data via een beveiligde OAuth-verbinding en toegangstoken, gebruikt u in plaats hiervan de optie `--oauth-username`.

`--db-password`

Gebruik deze optie om een databasewachtwoord te publiceren met de werkmap, databron of het extract.

`--save-db-password`

Slaat het databasewachtwoord op de server op.

`--oauth-username`

Het e-mailadres van het gebruikersaccount. Verbindt de gebruiker via een vooraf geconfigureerde OAuth-verbinding als de gebruiker al een opgeslagen toegangstoken heeft voor de clouddatabron die is opgegeven in `--name`. Toegangstokens worden beheerd in de Gebruikersvoorkeuren.

Voor bestaande OAuth-verbindingen met de databron gebruikt u deze optie in plaats van `--db-username` en `--db-password`.

`--save-oauth`

Slaat de door opgegeven `--oauth-username` referenties op als ingesloten referentie bij de gepubliceerde werkmap of databron.

Wanneer de uitgever of serverbeheerder zich vervolgens aanmeldt bij de server en de verbinding voor die werkmap of databron bewerkt, wordt in de verbindingsinstellingen aangegeven dat deze OAuth-referentie in de inhoud is ingesloten.

Als u extractvernieuwingen na publicatie wilt plannen, moet u deze optie opnemen met `--oauth-username`. Dit is analoog aan het gebruik van `--save-db-password` bij een traditionele databaseverbinding.

`--thumbnail-username`

Als de werkmap gebruikersfilters bevat, worden de miniaturen gegenereerd op basis van wat de opgegeven gebruiker kan zien. Kan niet worden opgegeven wanneer de optie `--thumbnail-group` is ingesteld.

`--thumbnail-group`

Als de werkmap gebruikersfilters bevat, worden de miniaturen gegenereerd op basis van wat de opgegeven groep kan zien. Kan niet worden opgegeven wanneer de optie `--thumbnail-username`is opgegeven.

`--tabbed`

Wanneer een werkmap met tabbladen wordt gepubliceerd, wordt elk werkblad een tabblad waarmee gebruikers door de werkmap kunnen navigeren. Deze instelling overschrijft alle beveiliging op bladniveau.

`--append`

Voegt het extractbestand toe aan de bestaande databron.

`--replace`

Gebruik het extractbestand om de bestaande databron te vervangen.

`--disable-uploader`

Schakel de incrementele bestandsuploader uit.

`--restart`

Start het uploaden van het bestand opnieuw.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## refreshextracts _workbook-name_ or _datasource-name_

Voert een volledige of incrementele vernieuwing uit voor extracten die behoren tot de opgegeven werkmap of databron.

Deze opdracht gebruikt de naam van de werkmap of databron zoals deze is aangegeven op de server en niet de bestandsnaam op het moment van publicatie. Alleen een beheerder of de eigenaar van de werkmap of databron mag deze bewerking uitvoeren.

**Opmerkingen:** 

- Deze methode zal mislukken en resulteren in een fout als uw serverbeheerder de instelling **RunNow** voor de site heeft uitgeschakeld. Zie [Tableau Server-instellingen](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor meer informatie.
- U kunt tabcmd gebruiken om ondersteunde databronnen te vernieuwen die in de cloud worden gehost. Bijvoorbeeld SQL Server, MySQL, PostgreSQL op een cloudplatform, Google Analytics, enz.
- Om on-premises data te vernieuwen met tabcmd, moet de databron een type zijn dat kan worden geconfigureerd voor [Aanbevolen planningen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) van Tableau Bridge. Voor alle andere databronnen die verbinding maken met on-premises data, kunt u Bridge of het opdrachtregelhulpprogramma voor data-extractie gebruiken. Op [Bridge gebruiken om data actueel te houden](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm) en [Extractvernieuwingstaken automatiseren via de opdrachtregel](https://help.tableau.com/current/online/nl-nl/to_refresh_extract_commandline.htm) vindt u meer informatie.

**Voorbeelden**

tabcmd refreshextracts --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --project "Sales External" --parent-project-path "Main" --project "Sales External" --datasource sales\_ds

tabcmd refreshextracts --workbook "My Workbook"

tabcmd refreshextracts --url SalesAnalysis

tabcmd refreshextracts --workbook "My Workbook" --addcalculations

tabcmd refreshextracts --datasource sales\_ds --removecalculations

### Opties

`--incremental`

Voert de incrementele vernieuwing uit.

`--synchronous`

Voegt de volledige vernieuwing toe aan de wachtrij die door het Backgrounder-proces wordt gebruikt. Deze wordt uitgevoerd zodra een Backgrounder-proces beschikbaar is. Als een Backgrounder-proces beschikbaar is, wordt de bewerking onmiddellijk uitgevoerd. De vernieuwing wordt weergegeven in het rapport Achtergrondtaken.

Tijdens een synchrone vernieuwing onderhoudt `tabcmd` een actieve verbinding met de server terwijl de vernieuwing wordt uitgevoerd en wordt elke seconde gecontroleerd totdat de achtergrondtaak is voltooid.

**Opmerking:** de optie `--synchronous` is niet beschikbaar voor databronnen die zijn vernieuwd met Tableau Bridge.

`--workbook`

De naam van de werkmap met de te vernieuwen extracten. Als de naam van de werkmap spaties bevat, plaatst u deze tussen aanhalingstekens.

`--datasource`

De naam van de databron met de te vernieuwen extracten.

`--project`

Gebruik met `--workbook` of `--datasource` om een werkmap of databron in een ander project te identificeren dan _Standaard_. Als dit niet wordt opgegeven, wordt uitgegaan van het standaardproject.

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `--project`.

Bijvoorbeeld:

- Om een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis:
- \--parent-project-path "Main" --project "Nested"
- Om een project met de naam ’Nested2’ op te geven dat genest is binnen het project ’Nested’:
- \--parent-project-path "Main/Nested" --project "Nested2"

`--url`

De canonieke naam van de werkmap die in de URL wordt weergegeven. Een werkmap die is gepubliceerd als ’Sales Analysis’ heeft de URL-naam ’SalesAnalysis’.

`--addcalculations`

Gebruik met `--workbook` om berekeningen te maken in het ingesloten extract van de werkmap of `--datasource` om berekeningen in de extractdatabron te maken. Voegt de bewerking toe aan de wachtrij die door het Backgrounder-proces wordt gebruikt. Als een Backgrounder-proces beschikbaar is, wordt de bewerking onmiddellijk uitgevoerd. Deze bewerking verschijnt in de beheerweergave [Achtergrondtaken voor extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm) .

`--removecalculations`

Gebruik met `--workbook` of `--datasource` om eerder gemaakte berekeningen te verwijderen. Voegt de bewerking toe aan de wachtrij die door het Backgrounder-proces wordt gebruikt. Als een Backgrounder-proces beschikbaar is, wordt de bewerking onmiddellijk uitgevoerd. Deze bewerking verschijnt in de beheerweergave [Achtergrondtaken voor extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm) .

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## removeusers _group-name_

Verwijdert gebruikers uit de opgegeven groep.

**Voorbeeld**

`tabcmd removeusers "Development" --users "users.csv"`

### Opties

`--users`

Verwijder de gebruikers in het opgegeven `.csv`\-bestand uit de opgegeven groep. Het bestand moet een eenvoudige lijst zijn met één gebruikersnaam per regel.

`--[no-]complete`

Vereist dat alle rijen geldig moeten zijn voordat een wijziging kan worden doorgevoerd. Indien niet opgegeven, wordt `--complete` gebruikt.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

**Opmerking:** Sommige opdrachten in de lijst zijn mogelijk niet van toepassing bij het gebruik van tabcmd met Tableau Cloud.

`-s`, `--server`

De Tableau Cloud\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Cloud\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Cloud\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Cloud\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Gebruik deze optie als de opgegeven gebruiker aan meer dan één site is gekoppeld. Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

**Tip**: zie [tabcmd-opdrachten](https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm) voor Tabcmd 1.0-opdrachten die beschikbaar zijn voor Tableau Server.