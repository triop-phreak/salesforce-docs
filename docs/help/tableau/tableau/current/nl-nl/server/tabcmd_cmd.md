---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda09ebcf9493b0502f0f8e7c87cb6d2930ff48c86b446d5ffad148014ebb2f9
title: tabcmd-opdrachten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/tabcmd_cmd.md
canonical_url: https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56170990ac0b2bff357aae19ae48d87ddb508e4c008553ffda9df4fa5abdd247
description: Reference for tabcmd commands and their options.
---
[Doorgaan naar hoofdinhoud](#main-content)

# tabcmd-opdrachten

**Opmerking:** Het opdrachtregelhulpprogramma tabcmd versie 2.0 is beschikbaar op [Tableau tabcmd](https://tableau.github.io/nl-nl/tabcmd). Met deze nieuwe versie kunt u tabcmd-opdrachten uitvoeren in MacOS en Linux en verificatie uitvoeren met persoonlijke toegangstokens (PAT's). Versie 2.0 is gebouwd op openbare eindpunten die beschikbaar zijn in een op Python gebaseerde Tableau Server Client (TSC). Deze nieuwste versie biedt beperkte ondersteuning voor Tableau Server.

Zoekt u naar Tableau Server op Linux? Zie [tabcmd-opdrachten](https://help.tableau.com/current/server-linux/nl-nl/tabcmd_cmd.htm "Opent een onderwerp in een nieuw browsertabblad").

Bij het opdrachtregelprogramma tabcmd kunt u de volgende opdrachten gebruiken:

[addusers](#id1999d76f-638e-47d4-86ac-fe8e206ed364) (voor groeperen)  
[createextracts](#id5a3316ed-45bb-4da4-b557-1111112d4ac8)  
[creategroup](#idbfa546df-2be7-444f-8bb8-07978b127783)  
[createproject](#id5a3316ed-45bb-4da4-b557-58492b2d4ac8)  
[createsite](#id6f434e96-89d1-4aa2-a935-4c22fa1e2506)  
[createsiteusers](#idd1b7729f-dd20-475a-96f6-17fcd2577894)  
[createusers](#ide42a948a-cd9c-4b73-9ef2-3a58eda2d095)  
[decryptextracts](#decryptextracts_tabcmd)  
[verwijderen van _werkmap-naam_ of _databron-naam_](#idfdf59712-84ed-4590-9471-541d316917a6)  
[deleteextracts](#id5a3316ed-45bb-4da4-b557-2222222d4ac8)  
[deletegroup](#id0d009916-bee3-4ef0-a6ac-22188c0e7f30)  
[deleteproject](#idfdf59712-84ed-4590-9471-541d316917a6)  
[deletesite](#id54a7f404-5d1b-452e-8273-0ab8396da641)  
[deletesiteusers](#deletesiteusers)  
[deleteusers](#id6a8ef3d6-d17b-4c31-be47-7b09437eeec0)  
[editdomain](#editdomain)  
[editsite](#id06d8e2e0-d7a1-4733-b0df-d1e02f66919b)  
[encryptextracts](#encryptextracts_tabcmd)  
[exporteren](#id7cb8d032-a4ff-43da-9990-15bdfe64bcd0)  
[get _url_](#id7e0a0627-ad89-4135-a1c2-85b1d8472568)  
[initialuser](#initialuser)  
[listdomains](#listdomains)  
[listsites](#idc7467cb6-6cef-49bf-9358-a3e4addd5fa0)  
[login](#id5fba51c9-5608-4520-8ceb-2caf4846a2be)  
[logout](#id8f512aec-57a4-4ed4-94c4-86e91ea9cc9c)  
[publish](#iddf805b62-18ff-4497-9245-adc6905b2084)  
[publishsamples](#publishsamples)  
[reencryptextracts](#reencryptextracts_tabcmd)  
[refreshextracts](#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)  
[removeusers](#id5cc30cba-44b8-48b0-93d6-5707938d157a)  
[reset\_openid\_sub](#reset_sub)  
[runschedule](#idd9d99c44-c9be-4191-9191-402341775a3d)  
[set](#idfe12acaf-ed64-4f0c-8eb8-b83c9de12382)  
[syncgroup](#ide6a39f29-77ff-44f6-b946-c2b56b31a2f9)  
[upgradethumbnails](#upgradethumbnails)  
[validateidpmetadata](#validateidp)  
[version](#id825f5d18-529c-408a-b876-57693195bbdd)

## addusers _group-name_

Voegt gebruikers toe aan de opgegeven groep.

**Voorbeeld**

`tabcmd addusers "Development" --users "users.csv"`

### Opties

`--users`

Voeg de gebruikers in het opgegeven bestand `.csv` toe aan de opgegeven groep. Het bestand moet een eenvoudige lijst zijn met één gebruikersnaam per regel. Gebruikersnamen zijn niet hoofdlettergevoelig. De gebruikers zouden al aangemaakt moeten zijn op Tableau Server.

Als u deze opdracht gebruikt met grote `.csv`\-bestanden in Tableau Server, kan een serverbeheerder instellingen inschakelen die de prestaties helpen verbeteren.

Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm) voor meer informatie.

`--[no-]complete`

Wanneer ingesteld op `complete`, vereist deze optie dat alle rijen geldig moeten zijn voordat een wijziging kan worden doorgevoerd. Indien niet opgegeven, wordt `--complete` gebruikt.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## creategroup _group-name_

Maakt een groep aan. Gebruik `addusers` (voor lokale groepen) om gebruikers toe te voegen nadat de groep is aangemaakt. Gebruik `syncgroup` (voor Active Directory-groepen) om een Tableau Server\-groep te maken en deze te synchroniseren met een Active Directory-groep.

**Voorbeeld**

`tabcmd creategroup "Development"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsite _site-name_

Maakt een site aan.

**Voorbeelden**

Maak een site met de naam West Coast Sales. Een site-ID van `WestCoastSales` wordt automatisch aangemaakt. De site heeft geen opslaglimiet en sitebeheerders kunnen gebruikers toevoegen en verwijderen:

`tabcmd createsite "West Coast Sales"`

Maak een site met de naam `West Coast Sales`met de site-ID `wsales`:

`tabcmd createsite "West Coast Sales" -r "wsales"`

Voorkom dat sitebeheerders gebruikers aan de site toevoegen:

`tabcmd createsite "West Coast Sales" --no-site-mode`

Stel een opslagquotum in MB in:

`tabcmd createsite "West Coast Sales" --storage-quota 100`

### Opties

`-r`, `--url`

Wordt in URL's gebruikt om de site op te geven. Niet hetzelfde als de sitenaam.

`--user-quota`

Maximaal aantal gebruikers dat aan de site kan worden toegevoegd.

`--[no-]site-mode`

Hiermee kunt u sitebeheerders toestaan of weigeren om gebruikers aan de site toe te voegen of uit de site te verwijderen.

`--storage-quota`

De hoeveelheid werkmappen, extracten en databronnen die in MB op de site kunnen worden opgeslagen.

`--extract-encryption-mode`

De modus voor extractversleuteling voor de site kan zijn: **afgedwongen**, **ingeschakeld** of **uitgeschakeld**. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

`--run-now-enabled`

Geef gebruikers toestemming of blokkeer het handmatig uitvoeren van extractvernieuwingen, flows of schema's. **true** om gebruikers toe te staan taken handmatig uit te voeren of **false** om te voorkomen dat gebruikers taken handmatig uitvoeren. Zie [Serverinstellingen (algemeen en aanpassing)](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor meer informatie.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createsiteusers _filename.csv_

Voegt gebruikers toe aan een site op basis van informatie uit een .csv-bestand (comma-separated values). Als de gebruiker nog niet op de server is aangemaakt, wordt met deze opdracht de gebruiker aangemaakt voordat deze aan de site wordt toegevoegd.

Het .csv-bestand moet een of meer gebruikersnamen bevatten en kan daarnaast (voor elke gebruiker) een wachtwoord, volledige naam, licentietype, beheerdersniveau, uitgever (ja/nee) en e-mailadres bevatten. Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm) voor informatie over de indeling van het .csv-bestand.

Als alternatief voor opnemen van beheerders- en uitgeversrechten in het .csv-bestand, kunt u informatie over het toegangsniveau doorgeven met de optie `--role` en de siterol op te geven die u wilt toewijzen aan de gebruikers in het .csv-bestand.

Standaard worden gebruikers toegevoegd aan de site waarop u bent aangemeld. Om gebruikers aan een andere site toe te voegen, neemt u de algemene optie `--site` op en geeft u die site op. (U moet over de juiste machtigingen beschikken om gebruikers aan te maken voor de site die u opgeeft.)

Als de server meerdere sites bevat, kunt u geen server- of systeembeheerders toevoegen via de opdracht `createsiteusers`. Gebruik in plaats daarvan `createusers`. Als u de siterol `ServerAdministrator` gebruikt voor de `--role` optie, retourneert de opdracht een fout. Als het .csv-bestand `System` bevatals waarde voor beheerder, wordt de waarde genegeerd en wordt de gebruiker toegewezen aan het licentietype `Unlicensed`.

Als de server slechts één site bevat (de standaardsite), kunt u `system` opgeven voor de beheerderswaarde voor een gebruiker, of zelfs de `ServerAdministrator` siterol met de optie `--role` als u wilt dat alle gebruikers in het .csv-bestand serverbeheerders zijn.

Standaard worden met deze opdracht gebruikers aangemaakt via een synchrone bewerking (er wordt gewacht tot alle bewerkingen zijn voltooid voordat wordt doorgegaan). U kunt de optie `--no-wait` gebruiken om een asynchrone bewerking op te geven.

### Prestaties voor grote .csv-bestanden verbeteren

Een serverbeheerder kan de opdracht `tabadmin set` gebruiken om instellingen in te schakelen. Deze helpen prestaties bij grote .csv-bestanden te verbeteren. Zie [De prestaties voor grote CSV-bestanden die via tabcmd worden doorgegeven verbeteren](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm#improve-performance-large-csv) in het onderwerp Richtlijnen voor CSV-importbestanden voor meer informatie.

### Lokale verificatie

Als de server is geconfigureerd voor lokale verificatie, worden de gegevens in het .csv-bestand gebruikt om gebruikers aan te maken.

### Active Directory-verificatie

Als de server is geconfigureerd voor Active Directory-verificatie, worden gebruikersgegevens geïmporteerd uit Active Directory en worden wachtwoord- en beschrijvende naamgegevens in het .csv-bestand genegeerd. Als een gebruiker in het .csv-bestand is opgegeven, maar er geen overeenkomstige gebruiker in Active Directory bestaat, wordt de gebruiker niet toegevoegd aan Tableau Server. Voor Active Directory-gebruikers geldt dat de gebruikersnaam niet gegarandeerd uniek is binnen domeinen. U moet daarom het domein opnemen als onderdeel van de gebruikersnaam. U kunt dit opgeven als `domain\username` of `username@domain.com`. We raden echter aan om de indeling `domain\username` te gebruiken. Zie [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server/nl-nl/users_manage_ad.htm) voor meer informatie.

**Voorbeeld**

`tabcmd createsiteusers "users.csv" --role "Explorer"`

### Opties

`--admin-type`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--auth-type`

Stelt het verificatietype (`Local` of `SAML`) in voor alle gebruikers in het `.csv`\-bestand. Als dit niet is opgegeven, is de standaard `Local`.

**Opmerking:** om SAML-verificatie te gebruiken, moet de site worden geconfigureerd voor sitespecifieke SAML in Tableau Server instellingen. Zie [Sitespecifieke SAML configureren](https://help.tableau.com/current/server/nl-nl/saml_site_specific.htm) voor informatie.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## createusers _filename.csv_

Maak gebruikers aan in Tableau Server op basis van informatie uit een .csv-bestand (comma-separated values).

Het .csv-bestand moet een of meer gebruikersnamen bevatten en kan daarnaast (voor elke gebruiker) een wachtwoord, volledige naam, licentietype, beheerdersniveau, uitgever (ja/nee) en e-mailadres bevatten. Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm) voor informatie over de indeling van het .csv-bestand.

Als alternatief voor opnemen van beheerders- en uitgeversrechten in het .csv-bestand, kunt u informatie over het toegangsniveau doorgeven met de optie `--role` en de siterol op te geven die u wilt toewijzen aan de gebruikers in het .csv-bestand.

Als de server slechts één site heeft (de standaardsite), wordt de gebruiker aangemaakt en aan de site toegevoegd. Als de server meerdere sites heeft, wordt de gebruiker aangemaakt, maar niet aan een site toegevoegd. Om gebruikers aan een site toe te voegen, gebruikt u [`createsiteusers`](#createsiteusers).

Als u een serverinstallatie hebt op basis van gebruikers en als de opdracht een nieuwe gebruiker aanmaakt, maar u de limiet voor het aantal licenties voor uw gebruikers al hebt bereikt, wordt de gebruiker toegevoegd als een niet-gelicentieerde gebruiker.

### Lokale verificatie

Als de server is geconfigureerd voor lokale verificatie, worden de gegevens in het .csv-bestand gebruikt om gebruikers aan te maken.

### Active Directory-verificatie

Als de server is geconfigureerd voor Active Directory-verificatie, worden gebruikersgegevens geïmporteerd uit Active Directory en worden wachtwoord- en beschrijvende naamgegevens in het .csv-bestand genegeerd. Als een gebruiker in het .csv-bestand is opgegeven, maar er geen overeenkomstige gebruiker in Active Directory bestaat, wordt de gebruiker niet toegevoegd aan Tableau Server. Voor Active Directory-gebruikers geldt dat de gebruikersnaam niet gegarandeerd uniek is binnen domeinen. U moet daarom het domein opnemen als onderdeel van de gebruikersnaam. U kunt dit opgeven als `domain\username` of `username@domain.com`. We raden echter aan om de indeling `domain\username` te gebruiken. Zie [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server/nl-nl/users_manage_ad.htm) voor meer informatie.

**Voorbeeld**

`tabcmd createusers "users.csv" --role "ServerAdministrator"`

`tabcmd createusers "users.csv"`

### Opties

`--admin-type`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--[no-]complete`

Buiten gebruik gesteld. Standaard foutgedrag: als er meer dan 3 fouten binnen een periode van tien rijen optreden, mislukt de opdracht.

`--no-publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--nowait`

Niet wachten totdat asynchrone jobs zijn voltooid.

`--publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`-r`, `--role`

Geeft een siterol op voor alle gebruikers in het `.csv`\-bestand. Wanneer u siterollen wilt toewijzen met de optie --role, maakt u voor elke siterol een apart .csv-bestand.

Geldige waarden zijn: `ServerAdministrator`, `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer` en `Unlicensed`.

Op een server met meerdere sites wijst de opdracht de gebruiker niet aan een site toe. Daarom zijn de enige siterollen die de opdracht met succes kan toewijzen: `ServerAdministrator` en `Unlicensed`. Als u een andere siterol opgeeft, wijst deze opdracht de rol `Unlicensed` toe.

Op een server met één site wordt de gebruiker gemaakt en toegevoegd aan de standaardsite met de rol die u opgeeft.

Als u een serverinstallatie hebt op basis van gebruikers en als de opdracht een nieuwe gebruiker aanmaakt, maar u de limiet voor het aantal licenties voor uw gebruikers al hebt bereikt, wordt de gebruiker toegevoegd als een niet-gelicentieerde gebruiker.

`--silent-progress`

Geef geen voortgangsberichten voor de opdracht weer.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## decryptextracts

Ontsleutelt alle extracten op een site. Als er geen site is opgegeven, worden de extracten op de standaardsite ontsleuteld. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

Afhankelijk van het aantal en de grootte van de extracten kan deze bewerking een aanzienlijke hoeveelheid serverbronnen verbruiken. Overweeg om deze opdracht buiten de normale kantooruren uit te voeren.

**Voorbeeld**

`tabcmd decryptextracts "West Coast Sales"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `-r`. Om bijvoorbeeld een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" -r "Nested"`. Voor geneste projecten op meerdere niveaus: `--parent-project-path "Main\Nested\Nested2 -r "Nested3`.

`--workbook`

De naam van de werkmap die u wilt verwijderen.

`--datasource`

De naam van de databron die u wilt verwijderen.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deletesite _site-name_

Verwijdert de opgegeven site van de server.

**Voorbeeld**

`tabcmd deletesite "Development"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

Als de gebruiker is geïmporteerd vanuit Active Directory, wordt de gebruiker van de site en mogelijk ook van de server verwijderd. De gebruiker wordt echter niet uit Active Directory verwijderd.

**Voorbeeld**

`tabcmd deletesiteusers "users.csv"`

### Prestaties voor grote .csv-bestanden verbeteren

Een serverbeheerder kan de opdracht `tabadmin set` gebruiken om instellingen in te schakelen. Deze helpen prestaties bij grote .csv-bestanden te verbeteren. Zie [De prestaties voor grote CSV-bestanden die via tabcmd worden doorgegeven verbeteren](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm#improve-performance-large-csv) in het onderwerp Richtlijnen voor CSV-importbestanden voor meer informatie.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## deleteusers _filename.csv_

Verwijdert de gebruikers die zijn opgegeven in het door komma's gescheiden waarden (`.csv`)-bestand.

Het `.csv`\-bestand moet een eenvoudige lijst zijn met één gebruikersnaam per regel.

**Voorbeeld**

`tabcmd deleteusers "users.csv"`

### Opties

`--[no-]complete`

Wanneer ingesteld op `--complete`, vereist deze optie dat alle rijen geldig moeten zijn voordat een wijziging kan worden doorgevoerd. Indien niet opgegeven, wordt `--complete` gebruikt.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## editdomain

**Opmerking:** het is raadzaam om een back-up van Tableau Server te maken voordat u het domein bewerkt. Het domein wordt opgeslagen in de Tableau-opslagplaats. Als deze verkeerd wordt gewijzigd, kunnen beheerders zich mogelijk niet aanmelden.

Wijzigt de bijnaam of volledige domeinnaam van een Active Directory-domein op de server. Een domeinbijnaam is de Windows NetBIOS-domeinnaam.

U kunt de bijnaam wijzigen voor elk domein dat de server gebruikt. Over het algemeen kunt u de volledige domeinnaam wijzigen voor elk domein, behalve het domein waarmee u bent aangemeld. Als de gebruikersnaam waarmee u momenteel bent aangemeld echter in het huidige en in het nieuwe domein bestaat, kunt u de volledige naam voor het huidige domein wijzigen.

Om te zorgen dat Tableau Server verbinding kan maken met andere Active Directory-domeinen, moet u ook secundaire domeinen opgeven waarmee Tableau Server verbinding maakt via de optie `wgserver.domain.whitelist` met TSM. Zie [wgserver.domain.whitelist](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#wgserver-domain) voor meer informatie over secundaire domeinen en het configureren van de verbinding.

Raadpleeg [Gebruikersbeheer in implementaties met externe identiteitenarchieven](https://help.tableau.com/current/server/nl-nl/users_manage_ad.htm) om te begrijpen hoe meerdere domeinen, domeinnaamtoewijzingen en gebruikersnamen samenwerken met Tableau Server.

Gebruik [lijstdomeinen](#listdomains) om een lijst met domeinen te zien.

**Voorbeelden**

`tabcmd editdomain --id 2 --nickname "new-nickname"`

`tabcmd editdomain --id 3 --name "new-name"`

### Opties

`--id`

De ID van het domein dat u wilt wijzigen. Om een lijst met domein-ID's te bekijken, gebruikt u [lijstdomeinen](#listdomains).

`--name`

De nieuwe naam voor het domein.

`--nickname`

De nieuwe bijnaam voor het domein.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## editsite _site-name_

Wijzigt de naam van een site of de naam van de webmap. U kunt deze opdracht ook gebruiken om sitebeheerders de mogelijkheid te geven of te weigeren om gebruikers toe te voegen en te verwijderen, of om te voorkomen dat gebruikers bepaalde taken handmatig uitvoeren. Als sitebeheerders over machtigingen voor gebruikersbeheer beschikken, kunt u opgeven hoeveel gebruikers ze aan een site kunnen toevoegen.

**Voorbeelden**

`tabcmd editsite wc_sales --site-name "West Coast Sales"`

`tabcmd editsite wc_sales --site-id "wsales"`

`tabcmd editsite wsales --status ACTIVE`

`tabcmd editsite wsales --user-quota 50`

### Opties

`--site-name`

De naam van de site die wordt weergegeven.

`--site-id`

Wordt als unieke identificatiecode voor de site gebruikt in de URL.

`--user-quota`

Maximaal aantal gebruikers dat lid kan zijn van de site.

`--[no-]site-mode`

Toestaan of voorkomen dat sitebeheerders gebruikers aan de site toevoegen:

`--status`

Ingesteld op `ACTIVE` om een site te activeren, of op `SUSPENDED` een site opschorten.

`--storage-quota`

De hoeveelheid werkmappen, extracten en databronnen die in MB op de site kunnen worden opgeslagen.

`--extract-encryption-mode`

De modus voor extractversleuteling voor de site kan zijn: **afgedwongen**, **ingeschakeld** of **uitgeschakeld**. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie. Afhankelijk van het aantal en de grootte van de extracten kan deze bewerking een aanzienlijke hoeveelheid serverbronnen verbruiken.

`--run-now-enabled`

Geef gebruikers toestemming of blokkeer het handmatig uitvoeren van extractvernieuwingen, flows of schema's. **true** om gebruikers toe te staan taken handmatig uit te voeren of **false** om te voorkomen dat gebruikers taken handmatig uitvoeren. Zie [Serverinstellingen (algemeen en aanpassing)](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor meer informatie.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## encryptextracts

Versleutelt alle extracten op een site. Als er geen site is opgegeven, worden de extracten op de standaardsite versleuteld. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

Afhankelijk van het aantal en de grootte van de extracten kan deze bewerking een aanzienlijke hoeveelheid serverbronnen verbruiken. Overweeg om deze opdracht buiten de normale kantooruren uit te voeren.

**Voorbeeld**

`tabcmd encryptextracts "West Coast Sales"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## exporteren

Exporteert een weergave of werkmap van Tableau Server en slaat deze op in een bestand. Met deze opdracht kunt u ook alleen de data exporteren die voor een weergave zijn gebruikt. Weergavedata worden op samenvattingsniveau geëxporteerd. Als u data op detailniveau wilt exporteren, moet u de gebruikersinterface van Tableau Server gebruiken. Zie [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) voor details.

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
        
        **Opmerking:** de Tableau-werkmap met de [beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm) kan niet worden geëxporteerd.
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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## get _url_

Haalt de bron op van Tableau Server die wordt weergegeven door de opgegeven (gedeeltelijke) URL. Het resultaat wordt als bestand geretourneerd.

Let op het volgende wanneer u deze opdracht gebruikt:

- **Machtigingen**: om een bestand op te halen, moet u de machtiging Downloaden/opslaan op internet als hebben. Standaard is deze machtiging toegestaan of wordt deze overgenomen voor alle rollen. Maar machtigingen kunnen per werkmap of weergave worden ingesteld.
- **Een weergave of werkmap opgeven om op te halen**: u geeft een weergave op die u wilt gebruiken met de tekenreeks `"/views/<workbookname>/<viewname>.<extension>"` en een werkmap met de tekenreeks `"/workbooks/<workbookname>.<extension>"` Vervang `<workbookname>` en `<viewname>` door de namen van de werkmap en de weergave zoals deze in de URL worden weergegeven wanneer u de weergave in een browser opent. Vervang<extension> door het type bestand dat u wilt opslaan. Gebruik de sessie-ID (`?:iid=<n>`) of de beschrijvende naam van de werkmap of weergave niet aan het einde van de URL.
    
    Wanneer u bijvoorbeeld een weergave _Regional Totals_ opent in een werkmap genaamd _Metrics Summary_, dan ziet de URL er ongeveer als volgt uit:
    
    `/views/MetricsSummary_1/RegionalTotals?:iid=1`
    
    Gebruik de tekenreeks `/views/MetricsSummary_1/RegionalTotals.<extension>` om de weergave op te halen.
    
    Gebruik de tekenreeks `/workbooks/MetricsSummary_1.<extension>` om de werkmap op te halen.
    
    Bij het downloaden van werkmappen en weergaven uit Tableau Server, wordt de inhoud van het .twb- of .twbx-bestand opgeslagen als tekst zonder opmaak. Alle data, inclusief filterwaarden die semantische aanwijzingen over de data kunnen geven, zijn leesbaar voor iedereen die het bestand opent.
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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## initialuser

Maak de eerste beheerdersgebruiker voor de server aan op een server waarvoor nog geen initiële beheerder is gedefinieerd. Hiermee wordt een serverbeheerder aangemaakt. Hiermee wordt geen TSM-beheerder aangemaakt.

**Opmerking**: voor de opdracht **tabcmd initialuser** is geen verificatie bij Tableau Server vereist, maar u moet de opdracht wel uitvoeren op het initiële serverknooppunt.

**Opmerkingen**:

- Voor de opdracht **tabcmd initialuser** is geen verificatie bij Tableau Server vereist. Maar u moet de opdracht wel uitvoeren op het initiële serverknooppunt.
- In de `username`\-waarde mag geen apenstaartje (@) voorkomen, tenzij het achtervoegsel van de gebruikersnaam overeenkomt met het primaire domein van Tableau Server. Als Tableau Server bijvoorbeeld verbinding maakt met het domein 'myco.com', kan de gebruikersnaam 'user@example.com@myco.com' niet worden gebruikt.

**Voorbeelden**

`tabcmd initialuser --username "admin" --password "password" --server http://localhost`

`tabcmd initialuser --username "admin" --password "password" --friendly "Tableau Admin" --server http://localhost`

Als u in de shell om het wachtwoord wilt vragen, neemt u de opdracht `--password` niet op in de opdracht. Bijvoorbeeld:

`tabcmd initialuser --username "admin" --server http://localhost`

### Opties

`-f`, `--friendly`

Maakt de eerste beheerder van de server aan met de weergegeven naam.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## listdomains

Geeft een lijst weer van de Active Directory-domeinen die op de server worden gebruikt, samen met hun bijnamen en ID's. Als de server is geconfigureerd voor lokale verificatie, retourneert de opdracht alleen de domeinnaam `local`.

**Voorbeeld**

`tabcmd listdomains`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## listsites

Retourneert een lijst met sites waartoe de aangemelde gebruiker behoort.

**Voorbeeld**

`tabcmd listsites --username adam --password mypassword`

### Opties

`--get-extract-encryption-mode`

De modus voor extractversleuteling voor de site kan zijn: **afgedwongen**, **ingeschakeld** of **uitgeschakeld**. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## login

Meldt een Tableau Server\-gebruiker aan.

Gebruik de algemene opties `--server`, `--site`, `--username` en `--password` om een sessie te creëren.

**Opmerking**: wanneer u de opdracht **tabcmd login** gebruikt, kunt u eenmalige SAML-aanmelding (SSO) niet gebruiken. Zelfs als de server is geconfigureerd voor SAML. Om in te loggen, moet u de gebruikersnaam en het wachtwoord invoeren van een gebruiker die op de server is aangemaakt. U krijgt de machtigingen van de Tableau Server-gebruiker waarmee u bent aangemeld. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) en [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm) voor meer informatie.

Als u wilt inloggen met dezelfde informatie die u al hebt gebruikt om een sessie te maken, geeft u gewoon de optie `--password` op. Er wordt gebruik gemaakt van de server en de gebruikersnaam die in de cookie zijn opgeslagen.

Als de server een andere poort dan 80 (de standaardpoort) gebruikt, moet u de poort opgeven.

U hebt de optie `--site` (`-t`) alleen als de server meerdere sites verwerkt en u zich aanmeldt bij een andere site dan de standaardsite. Als u geen wachtwoord opgeeft, wordt u om een wachtwoord gevraagd. Als de optie `--no-prompt` is opgegeven en er geen wachtwoord wordt opgegeven, mislukt de opdracht.

Zodra u bent ingelogd, blijft de sessie doorlopen totdat deze op de server verloopt of totdat de opdracht `logout` wordt uitgevoerd.

**Voorbeeld**

Meldt gebruiker jsmith aan bij de Tableau Server die wordt uitgevoerd op de lokale computer van de gebruiker:

`tabcmd login -s http://localhost -u jsmith -p password`

Meldt de beheerder aan bij de site Sales op de sales-server:

`tabcmd login -s http://sales-server -t Sales -u administrator -p password`

`tabcmd login -s http://sales-server:8000 -t Sales -u administrator -p password`

Meldt de beheerder aan bij de site Sales op de sales-server met SSL, maar valideert het SSL-certificaat van de server niet:

`tabcmd login --no-certcheck -s https://sales-server -t Sales -u administrator -p password`

Stelt een forward proxy en poort in voor localhost:

`tabcmd login --proxy myfwdproxyserver:8888 -s http://localhost -u jsmith -p password`

Meldt gebruiker jsmith aan bij de reverse proxy met SSL:

`tabcmd login -s https://myreverseproxy -u jsmith -p password`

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

`--no-proxy`

Gebruik geen HTTP-proxyserver.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

Publiceert de opgegeven werkmap (.twb(x)), databron (.tds(x)) of het opgegeven extract (.hyper) naar Tableau Server.

Als u een werkmap publiceert, worden alle werkbladen in de werkmap standaard gepubliceerd zonder databasegebruikersnamen of -wachtwoorden.

De machtigingen die oorspronkelijk aan de werkmap of databron zijn toegewezen, worden gekopieerd uit het project waarnaar het bestand is gepubliceerd. De machtigingen voor de gepubliceerde bron kunnen worden gewijzigd nadat het bestand is gepubliceerd. 

Als de werkmap gebruikersfilters bevat, moet een van de miniatuuropties worden opgegeven.

**Opmerking:** het publiceren van uitgebreide of samengestelde databronnen met tabcmd wordt momenteel niet ondersteund. Als u een samengesteld werkmap- of databronbestand publiceert met tabcmd, wordt het niet correct gekoppeld aan de bovenliggende items op de server.

**Voorbeeld**

`tabcmd publish "analysis.twbx" -n "Sales_Analysis" --db-username "jsmith" --db-password "secret-password"`

`tabcmd publish "analysis_sfdc.hyper" -n "Sales Analysis"   --oauth-username "user-name" --save-oauth`

Als het bestand zich niet in dezelfde map bevindt als tabcmd, geef dan het volledige pad naar het bestand op.

**Voorbeeld**

`tabcmd publish "\\computer\volume\Tableau Workbooks\analysis.twbx" -n "Sales_Analysis" --db-username "jsmith" --db-password "secret-password"`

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

`--encrypt-extracts`

Versleutel extracten wanneer u een werkmap, databron of extract naar de server publiceert. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## publishsamples

### Beschrijving

Publiceert Tableau-voorbeeldwerkmappen in het gespecificeerde project. Alle bestaande voorbeelden worden overschreven.

### Syntaxis

`tabcmd publishsamples -n [project name] [Global options]`

**Voorbeeld**

Publiceer voorbeelden in het Inside Sales-project op de standaardsite, als gebruiker jsmith.

`tabcmd publishsamples -n "Inside Sales" -t "" -s localhost --username "jsmith" --password "secret-password"`

### Opties

`-n`, `--name`

Vereist. Publiceert de Tableau-voorbeelden in het opgegeven project. Als de projectnaam spaties bevat, plaatst u de volledige naam tussen aanhalingstekens.

`--parent-project-path`

Geeft de naam van het bovenliggende project voor het geneste project op, zoals opgegeven met de optie `-n`. Om bijvoorbeeld een project met de naam ’Nested’ op te geven dat al in een 'Hoofd'-project bestaat, gebruikt u de volgende syntaxis: `--parent-project-path "Main" -n "Nested"`.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## reencryptextracts

Versleutel alle extracten op een site opnieuw met nieuwe versleutelingssleutels. Met deze opdracht worden de sleutel- en de dataversleuteling opnieuw gegenereerd. U moet een site opgeven. Zie [Versleuteling van opgeslagen extracten](https://help.tableau.com/current/server/nl-nl/security_ear.htm) voor meer informatie.

Afhankelijk van het aantal en de grootte van de extracten kan deze bewerking een aanzienlijke hoeveelheid serverbronnen verbruiken. Overweeg om deze opdracht buiten de normale kantooruren uit te voeren.

**Voorbeelden**

`tabcmd reencryptextracts "Default"`

`tabcmd reencryptextracts "West Coast Sales"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

**Opmerking:** deze methode zal mislukken en resulteren in een fout als uw serverbeheerder de instelling **RunNow** voor de site heeft uitgeschakeld. Zie [Tableau Server-instellingen](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor meer informatie.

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

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## reset\_openid\_sub

Wist OpenID Connect-id's (subwaarden) die al aan Tableau Server-identiteiten zijn gekoppeld. Zie [IdP's wijzigen in Tableau Server voor OpenID Connect](https://help.tableau.com/current/server/nl-nl/openid_auth_changing_idp.htm).

**Voorbeeld**

`tabcmd reset_openid_sub --target-username jsmith`

### Opties

`--target-username`

Wist de subwaarde voor de opgegeven individuele gebruiker.

`--all`

Wist subwaarden voor alle gebruikers.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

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

Als u deze opdracht gebruikt met grote `.csv`\-bestanden in Tableau Server, kan een serverbeheerder instellingen inschakelen die de prestaties helpen verbeteren. Zie [De prestaties voor grote CSV-bestanden die via tabcmd worden doorgegeven verbeteren](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm#improve-performance-large-csv) voor informatie.

`--[no-]complete`

Vereist dat alle rijen geldig moeten zijn voordat een wijziging kan worden doorgevoerd. Indien niet opgegeven, wordt `--complete` gebruikt.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## runschedule _schedule-name_

Voert de taken uit volgens het opgegeven schema voor de site waarop u momenteel bent aangemeld. Met tabcmd kunt u dit niet voor alle sites uitvoeren. Om de taken in het schema voor alle sites uit te voeren, meldt u zich aan bij de webinterface. Selecteer dan op de pagina **Planningen** **Alle sites** en pas **Nu uitvoeren** dan toe op de planning.

Deze opdracht gebruikt de naam van de planning zoals deze is opgegeven op de server.

Deze opdracht is niet beschikbaar voor Tableau Cloud.

**Opmerking:** deze methode zal mislukken en resulteren in een fout als uw serverbeheerder de instelling **RunNow** voor de site heeft uitgeschakeld. Zie [Tableau Server-instellingen](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm) voor meer informatie.

**Voorbeeld**

`tabcmd runschedule "5AM Sales Refresh"`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## set _setting_

Schakelt de opgegeven instelling op de server in. Meer informatie over elke instelling vindt u op de onderhoudspagina op de server.

Gebruik een uitroepteken voor de naam van de instelling om de instelling uit te schakelen. U kunt de volgende instellingen in- of uitschakelen:

- `allow_scheduling`
- `embedded_credentials`
- `remember_passwords_forever`

**Voorbeeld**

`tabcmd set embedded_credentials`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## syncgroup _group-name_

Synchroniseert een Tableau Server-groep met een Active Directory-groep. Als de Tableau Server-groep nog niet bestaat, wordt deze gemaakt en gesynchroniseerd met de opgegeven Active Directory-groep.

Als de groepsnaam zelf een ‘@’ bevat (niet als scheidingsteken voor het domein), moet u naar het symbool verwijzen met de hexadecimale notatie ’\\0x40’.

**Voorbeeld**

`tabcmd syncgroup "Development"`

`tabcmd syncgroup "Dev\0x40West"`

**Opmerking:** als u een groep synchroniseert waarvan u lid bent, worden de wijzigingen die u met deze opdracht aanbrengt, niet doorgevoerd voor uw gebruiker. Als u deze opdracht bijvoorbeeld gebruikt om de beheerdersmachtiging te verwijderen van gebruikers in een groep waarvan u lid bent, bent u nog steeds beheerder wanneer de opdracht is voltooid.

### Opties

`--grant-license-mode <grant-license-mode>`

Geeft aan of een rol moet worden toegekend bij het aanmelden. Standaard is dit `on-sync`. Geldige waarden zijn `on-login` en `on-sync`. Als er geen waarde is opgegeven, wordt `on-sync` aangenomen en wordt de standaardrol toegepast wanneer de groep wordt gesynchroniseerd. Zie [Gebruikersrollen wijzigen met Rol verlenen bij aanmelding](https://help.tableau.com/current/server/nl-nl/grant_role.htm#GrantRoleOnSignin) voor meer informatie.

`--no-publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`--overwritesiterole`

Staat toe dat de siterol van een gebruiker wordt overschreven door een rol met minder machtigingen bij het gebruik van`--role`. Standaard kan een siterol als gebruiker worden gepromoveerd bij gebruik van `--role`, maar niet gedegradeerd. Omdat de optie `--overwritesiterole` siterollen van gebruikers verlaagt, dient u deze met de nodige voorzichtigheid te gebruiken.

`--publisher`

Buiten gebruik gesteld. Gebruik in plaats daarvan de optie `--role`.

`-r`, `--role`

Geeft een siterol op voor gebruikers in de groep. De standaard is `Unlicensed`.

Geldige waarden zijn: `SiteAdministratorCreator`, `SiteAdministratorExplorer`, `SiteAdministrator`, `Creator`, `ExplorerCanPublish`, `Publisher`, `Explorer`, `Interactor`, `Viewer` en `Unlicensed`.

`--silent-progress`

Geef geen voortgangsberichten voor de opdracht weer.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## upgradethumbnails

Start en stopt de job Miniaturen upgraden. Zie [Job Miniaturen upgraden](https://help.tableau.com/current/server/nl-nl/adminview_backgrounder_upgrade_thumbnails.htm) voor meer informatie.

**Voorbeelden**

Om de job Miniaturen upgraden te starten:

`tabcmd upgradethumbnails --server <serverURL>`

Om de lopende job Miniaturen upgraden te stoppen:

`tabcmd upgradethumbnails --server <serverURL> --stop`

### Opties

`--stop`

Wanneer opgegeven, wordt de lopende job Miniaturen upgraden gestopt. Als deze optie niet is opgegeven, wordt de job Miniaturen upgraden gestart.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## validateidpmetadata

Identificeert Tableau Server-sites die zijn geconfigureerd met IdP's die het onveilige digest-algoritme SHA-1 gebruiken. Deze opdracht identificeert ook IdP's die certificaten gebruiken met een ontoereikende RSA-sleutellengte of elliptische curvegrootte.

**Opmerking:** deze opdracht is alleen beschikbaar voor sitespecifieke SAML. Zie [Sitespecifieke SAML configureren](https://help.tableau.com/current/server/nl-nl/saml_site_specific.htm) voor meer informatie.

### Opties

`--digest-algorithms <ALGORITHMS>`

Een met spaties gescheiden lijst met digest-algoritmes. Juridische waarden zijn `sha1` en `sha256`. Als niets wordt opgegeven, gebruikt de server waarden van de instelling voor serverconfiguratie: [wgserver.saml.blocklisted\_digest\_algorithms](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#wgserver5).

`--min-allowed-elliptic-curve-size <SIZE>`

Als niets wordt opgegeven, gebruikt de server waarden van de instelling voor serverconfiguratie: [wgserver.saml.min\_allowed.elliptic\_curve\_size](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#wgserver2).

`--min-allowed-rsa-key-size <SIZE>`

Als niets wordt opgegeven, gebruikt de server waarden van de instelling voor serverconfiguratie: [wgserver.saml.min\_allowed.rsa\_key\_size](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#wgserver4).

`--site-names <SITENAMES>`

Een met spaties gescheiden lijst met sitenamen waarop de certificaatvalidatie uitgevoerd moet worden. Als er niets is opgegeven, worden alle sites geïnspecteerd.

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

## version

Geeft de versie-informatie weer voor de huidige installatie van het hulpprogramma tabcmd.

**Voorbeeld**

`tabcmd version`

Algemene opties

De volgende opties worden door alle `tabcmd`\-opdrachten gebruikt. De opties `--server`, `--user` en `--password` zijn minstens één keer vereist om een sessie te starten. Er wordt een verificatietoken opgeslagen, zodat volgende opdrachten kunnen worden uitgevoerd zonder deze opties op te nemen. Dit token blijft vijf minuten geldig na de laatste opdracht waarbij het werd gebruikt.

`-h`, `--help`

Toont de online Help voor de opdracht.

`-c`, `--use-certificate`

Gebruik een clientcertificaat om aan te melden. Vereist als wederzijds SSL is ingeschakeld.

Voor informatie over het configureren van het certificaat begint u met het volgende onderwerp dat geschikt is voor uw Tableau Server-besturingssysteem:

- **Windows:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")
- **Linux:** [Wederzijdse SSL configureren](https://help.tableau.com/current/server-linux/nl-nl/ssl_config_mutual.htm "Onderwerp openen in nieuw browsertabblad")

`-s`, `--server`

De Tableau Server\-URL, die minstens één keer vereist is om de sessie te starten.

`-u`, `--user`

De Tableau Server\-gebruikersnaam, die minstens één keer vereist is om de sessie te starten.

`-p`, `--password`

Het Tableau Server\-wachtwoord, dat minstens één keer vereist is om de sessie te starten.

`--password-file`

Hiermee kan het wachtwoord worden opgeslagen in het opgegeven `.txt`\-bestand in plaats van de opdrachtregel voor meer veiligheid.

`-t`, `--site`

Geeft aan dat de opdracht van toepassing is op de site opgegeven middels de Tableau Server\-site-ID, tussen enkele aanhalingstekens of dubbele aanhalingstekens. Om de standaardsite op te geven, gebruikt u een lege tekenreeks met enkele of dubbele aanhalingstekens ('' of "") of gebruikt u Default tussen dubbele aanhalingstekens ("Default"). Site-ID is hoofdlettergevoelig bij gebruik van een in cache opgeslagen verificatietoken. Als de hoofdletters niet overeenkomen, wordt u mogelijk om een wachtwoord gevraagd, zelfs als het token nog geldig is.

`-x`, `--proxy`

Host:Poort

Gebruikt de opgegeven HTTP-proxy.

`--no-prompt`

Indien opgegeven, zal de opdracht niet om een wachtwoord vragen. Als er geen geldig wachtwoord wordt opgegeven, mislukt de opdracht.

`--no-proxy`

Indien opgegeven, wordt er geen HTTP-proxy gebruikt.

`--no-certcheck`

Indien opgegeven, valideert tabcmd (de client) het SSL-certificaat van de server niet.

`--[no-]cookie`

Indien opgegeven, wordt de sessie-ID bij het inloggen opgeslagen, zodat bij volgende opdrachten niet hoeft te worden ingelogd. Gebruik het voorvoegsel `no-` om de sessie-ID niet op te slaan. Standaard wordt de sessie opgeslagen.

`--timeout`

Wacht het opgegeven aantal seconden tot de server klaar is met het verwerken van de opdracht. Standaard moet het proces wachten tot de server reageert.

`--`

Specificeert het einde van opties op de opdrachtregel. U kunt `--` gebruiken om aan `tabcmd` aan te geven dat alles wat volgt op `--` niet mag worden geïnterpreteerd als een optie-instelling en in plaats daarvan kan worden geïnterpreteerd als een waarde voor de opdracht. Dit is handig als u in de opdracht een waarde moet opgeven die een koppelteken bevat. Het volgende voorbeeld laat zien hoe u `--` kunt gebruiken in een `tabcmd`\-opdracht, waarbij `-430105/Sheet1` een vereiste waarde is voor de `export`\-opdracht.

`tabcmd export --csv -f "D:\export10.csv" -- -430105/Sheet1`

**Tip**: zie [tabcmd-opdrachten](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm) voor Tabcmd 1.0-opdrachten die beschikbaar zijn voor Tableau Cloud.