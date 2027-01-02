---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cadb8328918d196b2a4d3be2cb320b537f8a0f78d0209eb8db7492ff5b2dc18
title: Tableau-opdrachtregelhulpprogramma voor data-extractie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/extracting_TDE.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/extracting_TDE.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 855fe8e588a4b7a04fe3afef8fead43b93c4da40a06d109069bf6172b3d4f4cf
description: Automate extract refresh tasks using the Tableau Data Extract Command-Line Utility.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau-opdrachtregelhulpprogramma voor data-extractie

U kunt extractvernieuwingstaken automatiseren met behulp van het Tableau-opdrachtregelhulpprogramma voor data-extractie. Dit is een opdrachtregelhulpprogramma dat bij Tableau Desktop wordt geleverd en waarmee u gepubliceerde extractdatabronnen kunt vernieuwen of data uit een bestand kunt toevoegen.

Vereisten voor het gebruik van het Tableau-opdrachtregelhulpprogramma voor data-extractie zijn onder meer:

- Het is beschikbaar voor Tableau Desktop in Windows en kan alleen op een Windows-systeem worden uitgevoerd.
- Het is niet beschikbaar in de proefversie van Tableau Desktop.
- U kunt het programma gebruiken voor extractdatabronnen die geen OAuth gebruiken.
- U kunt deze alleen gebruiken om databronnen met één verbinding te vernieuwen. Het werkt niet voor databronnen met meerdere verbindingen.

**Verouderd oktober 2022:** Dit hulpprogramma is niet beschikbaar in hogere releases vanwege de [meervoudige verificatie](https://help.tableau.com/current/online/nl-nl/to_security_mfa.htm)vereiste in Tableau Cloud. Als u databronnen of virtuele verbindingen wilt vernieuwen waar Tableau Cloud niet rechtstreeks bij kan, kunt u in plaats daarvan Tableau Bridge gebruiken. Zie [Een Bridge-vernieuwingsschema instellen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) voor meer informatie.  
  
Om vernieuwingstaken te starten met behulp van een script, gebruikt u tabcmd [refreshextracts](https://help.tableau.com/current/server/nl-nl/tabcmd_cmd.htm#refreshextracten-workbookname-or-datasourcename) of REST API [Extractvernieuwingstaak uitvoeren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#run_extract_refresh_task).

## Het hulpprogramma uitvoeren

1. Open de opdrachtprompt als beheerder en ga naar de bin directory van Tableau Desktop. Bijvoorbeeld:
    
    `cd C:\Program Files\Tableau\Tableau 2022.4\bin`
2. Gebruik een van de volgende opdrachten en voeg daarbij de parameters toe die in de onderstaande tabellen worden beschreven.
    
    - `tableau refreshextract`
    - `tableau addfiletoextract`

**Opmerking:** Geef bij het gebruik van het hulpprogramma altijd `tableau` op in de opdrachtregel of in scripts, nooit `tableau.exe`.

**Opmerking:** Om problemen op te lossen, controleert u de logboeken in het bestand tableaucom.txt in de map \\My Tableau Repository\\Logs.

**Opmerking:** Geef in een omgeving met meerdere sites de site op waarop de opdracht van toepassing is.

## Syntaxis en parameters voor de opdracht tableau refreshextract

Gebruik `tableau refreshextract` om een extract op Tableau Server of Tableau Cloud te vernieuwen. Wanneer u een extract vernieuwt, worden alle wijzigingen die sinds de laatste verversing in de databron zijn aangebracht, in een bestaand extract bijgewerkt.

Voor hulp bij deze opdracht typt u de volgende opdracht bij de opdrachtprompt van Windows:

`tableau help refreshextract`

### Parameters gebruiken

- Alle opties hebben een volledige vorm die u gebruikt met een dubbel streepje (bijvoorbeeld `--server`).
- Sommige opties hebben ook een korte vorm die u gebruikt met een enkel streepje (bijvoorbeeld `-s`).
- Als de waarde voor een optie spaties bevat, plaatst u deze tussen aanhalingstekens.
- De bron die wordt vernieuwd, moet de oorspronkelijke databron zijn, geen extract (`.hyper`).

### tableau refreshextract-opdrachtopties

<table><colgroup><col style="width: 25%;"><col style="width: 30%;"><col style="width: 45%;"></colgroup><tbody><tr><td><b>Korte vorm</b></td><td><b>Volledige vorm</b></td><td><b>Beschrijving</b></td></tr><tr><td>&nbsp;</td><td><code>--source-username &lt;user name&gt;</code></td><td><p>Een geldige gebruikersnaam voor de databronverbinding.</p><p>Gebruik deze optie met <code>--source-password</code>, of gebruik</p><p><code>--original-file</code> in plaats van de gebruikersnaam- en wachtwoordopties.</p><p class="note"><b>Opmerking</b>: U moet de gebruikersnaam en het wachtwoord opgeven wanneer u een gepubliceerd extract vernieuwt, zelfs als de databron oorspronkelijk met ingesloten referenties is gepubliceerd.</p></td></tr><tr><td>&nbsp;</td><td><code>--source-password "&lt;password&gt;"</code></td><td><p>Het wachtwoord voor de gebruiker van de databron.</p></td></tr><tr><td>&nbsp;</td><td><p><code>--original-file &lt;path and file name&gt;</code></p><p>of</p><p><code>--original-file&nbsp;&lt;path and folder name&gt;</code></p></td><td><p>Pad en bestandsnaam voor de databron die op de server moet worden vernieuwd. Bijvoorbeeld: <code>--original-file c:\folder\file.csv</code></p><p>Als u een databron met meerdere bestanden wilt vernieuwen, geeft u het pad door naar een map die de databestanden bevat. Bijvoorbeeld: <code>--original-file c:\folder</code>.</p><p>Als het bestand zich op een netwerkshare bevindt, gebruikt u de UNC-notatie voor het pad: <code>\\server\path\filename.csv</code></p></td></tr><tr><td>&nbsp;</td><td><code>--force-full-refresh</code></td><td><p>Als de databron is ingesteld voor incrementele vernieuwingen, gebruikt u deze optie om een volledige extractvernieuwing af te dwingen. Als deze optie niet is opgenomen, wordt een incrementele vernieuwing uitgevoerd. Niet alle databronnen ondersteunen incrementele vernieuwing.</p></td></tr><tr><td><code>-s &lt;server http address&gt;</code></td><td><code>--server  &lt;URL&gt;</code></td><td><p>De URL voor de Tableau Server waarop de data worden gepubliceerd.</p><p>Voor Tableau Cloud geeft u <code>https://online.tableau.com</code> op.</p></td></tr><tr><td><code>-t &lt;site id&gt;</code></td><td><code>--site &lt;siteid&gt;</code></td><td><p>In een omgeving met meerdere sites geeft u de site op waarop de opdracht van toepassing is. Gebruik dit argument voor Tableau Cloud als uw gebruikersnaam aan meer dan één site is gekoppeld. Als u voor Tableau Server geen site opgeeft, wordt uitgegaan van de standaardsite.</p><p>De site-ID is onafhankelijk van de sitenaam en wordt aangegeven in de URL wanneer u de site in een browser bekijkt. Als bijvoorbeeld de URL voor de pagina die u ziet nadat u zich hebt aangemeld bij Tableau Cloud</p><pre xml:space="preserve">https://online.tableau.com/t/vernazza/views</pre><p>is, dan is de site-ID <i>vernazza</i>.</p></td></tr><tr><td>&nbsp;</td><td><code>--datasource &lt;datasource&gt;</code></td><td><p>De naam van de databron, zoals gepubliceerd op Tableau Server of Tableau Cloud.</p></td></tr><tr><td>&nbsp;</td><td><code>--project &lt;projectname&gt;</code></td><td><p>Het project waartoe de databron behoort. Als deze optie niet is opgenomen, wordt uitgegaan van het standaardproject.</p><p>Als het project dat u wilt opgeven een onderliggend project is dat is genest binnen een projecthiërarchie, moet u deze parameter gebruiken samen met de <code>--parent-project-path</code>-parameter.</p></td></tr><tr><td>&nbsp;</td><td><code>--parent-project-path path/to/project</code></td><td><p>Als een project waarnaar de databron is gepubliceerd zich niet op het hoogste niveau van een projecthiërarchie bevindt, gebruikt u deze parameter samen met de <code>--project</code>-parameter om het pad naar een genest project op te geven.</p><p>Gebruik het slash-teken (<code>/</code>) om projectniveaus in de hiërarchie af te bakenen. Gebruik de backslash (<code>\</code>), om te voorkomen dat er schuine strepen of slashes in projectnamen voorkomen.</p><p>Bijvoorbeeld, voor een project met de naam Sandbox, in project Social, onder Marketing op het hoogste niveau:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr><td><code>-u &lt;user name&gt;</code></td><td><code>--username &lt;username&gt;</code></td><td><p>Geldige Tableau Server- of Tableau Cloud-gebruiker.</p></td></tr><tr><td><code>-p "&lt;password&gt;"</code></td><td><code>--password  "&lt;password&gt;"</code></td><td><p>Het wachtwoord voor de opgegeven Tableau Server- of Tableau Cloud-gebruiker.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-username &lt;username&gt;</code></td><td><p>De gebruikersnaam voor een proxyserver.</p></td></tr><tr><td>&nbsp;</td><td><code>--proxy-password "&lt;password&gt;"</code></td><td><p>Het wachtwoord voor een proxyserver.</p></td></tr><tr><td><code>-c "&lt;path and file name&gt;"</code></td><td><code>--config-file  "&lt;path and file name&gt;"</code></td><td><p>Pad- en bestandsnaaminformatie voor een bestand met configuratieopties voor de opdracht. Plaats het pad altijd tussen dubbele aanhalingstekens. Zie <a href="#Using" class="xref">Een configuratiebestand gebruiken</a> hieronder voor meer informatie.</p></td></tr></tbody></table>

### Voorbeeld van de opdracht tableau refreshextract

Met de volgende opdracht vernieuwt u een extract met de naam CurrentYrOverYrStats dat on-premises is gepubliceerd op Tableau Server. Met deze opdracht wordt het volgende gespecificeerd:

- De naam van uw Tableau Server.
- Gebruikersnaam en wachtwoord van de server.
- Projectnaam.
- De naam van de databron die u wilt vernieuwen, samen met de gebruikersnaam en het wachtwoord van de databron.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username OurDatabaseSignIn --source-password "OurDatabasePassword"   `

De volgende opdracht vernieuwt een extract met de naam CurrentYrOverYrStats dat is gepubliceerd naar Tableau Cloud. Met deze opdracht wordt het volgende gespecificeerd:

- Tableau Cloud-gebruikersnaam en wachtwoord.
- Site- en projectnamen van Tableau Cloud.
- De databron, die in dit geval wordt gehost door een cloudgebaseerde databronprovider (bijvoorbeeld Salesforce.com), en de gebruikersnaam en het wachtwoord om aan te melden bij de gehoste databron.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --source-username database_user@hosted_datasource_provider.com --source-password "db_password"`

Om een extract van een op een bestand gebaseerde databron te vernieuwen, geeft u het pad op naar het oorspronkelijke bestand waarvan u het extract hebt gemaakt. Als het bestand zich op een netwerkshare bevindt, gebruikt u de UNC-indeling in plaats van een toegewezen station.

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --original-file "\\server\path\filename.csv"`

## Syntaxis voor tableau addfiletoextract

Gebruik `tableau addfiletoextract` om bestandsinhoud toe te voegen aan een extract dat is gepubliceerd op Tableau Server of Tableau Cloud. Met deze opdracht worden de twee bestanden gecombineerd.

Als u een bestaand extract eenvoudigweg wilt bijwerken met de laatste wijzigingen, gebruikt u in plaats daarvan de opdracht `refreshextract`. Als u `addfiletoextract` gebruikt om een bestaand extract bij te werken, wordt de data niet bijgewerkt maar gedupliceerd.

Voor hulp bij deze opdracht typt u de volgende opdracht bij de opdrachtprompt van Windows:

`tableau help addfiletoextract`

Alle opties hebben een volledige vorm die u gebruikt met een dubbel streepje (bijvoorbeeld `--server`). Sommige opties hebben ook een korte vorm die u gebruikt met een enkel streepje (bijvoorbeeld `-s`). Als de waarde voor een optie spaties bevat, plaatst u deze tussen aanhalingstekens.

### Opties van de opdracht tableau addfiletoextract

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Korte vorm</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Volledige vorm</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Beschrijving</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--file &lt;path and file name&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Pad- en bestandsnaaminformatie voor het databestand met de toe te voegen data. Het bestand kan afkomstig zijn uit Excel, Access, een Tableau-dataextract of een tekstbestand met scheidingstekens. Er kan geen wachtwoordbeveiliging worden toegepast. Gebruik UNC-indeling als het bestand zich op een netwerkshare bevindt. Bijvoorbeeld: <code>\\server\path\filename.csv</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-s &lt;server http address&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--server  &lt;URL&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>De URL voor de Tableau Server waarop de data worden gepubliceerd.</p><p>Voor Tableau Cloud geeft u <code>https://online.tableau.com</code> op.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-t &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--site &lt;site id&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>In een omgeving met meerdere sites geeft u de site op waarop de opdracht van toepassing is. Voor Tableau Cloud moet u dit argument opnemen als uw gebruikersnaam aan meer dan één site is gekoppeld. Als u voor Tableau Server geen site opgeeft, wordt uitgegaan van de standaardsite.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--datasource &lt;datasource&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>De naam van de databron, zoals gepubliceerd op Tableau Server of Tableau Cloud.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--project &lt;projectname&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Het project waartoe de databron behoort. Als deze optie niet is opgenomen, wordt uitgegaan van het standaardproject.</p><p>Als het project dat u wilt opgeven een onderliggend project is dat is genest binnen een projecthiërarchie, moet u deze parameter gebruiken samen met de <code>--parent-project-path</code>-parameter.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--parent-project-path path/to/project</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Als een project waarnaar de databron is gepubliceerd zich niet op het hoogste niveau van een projecthiërarchie bevindt, gebruikt u deze parameter samen met de <code>--project</code>-parameter om het pad naar een genest project op te geven.</p><p>Gebruik het slash-teken (<code>/</code>) om projectniveaus in de hiërarchie af te bakenen. Gebruik de backslash (<code>\</code>), om te voorkomen dat er schuine strepen of slashes in projectnamen voorkomen.</p><p>Bijvoorbeeld, voor een project met de naam Sandbox, in project Social, onder Marketing op het hoogste niveau:</p><p><code>--project Sandbox --parent-project-path Marketing/Social</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-u &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Geldige Tableau Server- of Tableau Cloud-gebruiker.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>-p "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--password  "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Het wachtwoord voor de opgegeven Tableau Server- of Tableau Cloud-gebruiker.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-username &lt;username&gt;</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>De gebruikersnaam voor een proxyserver.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>--proxy-password "&lt;password&gt;"</code></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Het wachtwoord voor een proxyserver.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>-c "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>--config-file "&lt;path and filename&gt;"</code></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Pad- en bestandsnaaminformatie voor een bestand met configuratieopties voor de opdracht. Plaats het pad altijd tussen dubbele aanhalingstekens. Zie <a href="#Using" class="xref">Een configuratiebestand gebruiken</a> hieronder voor meer informatie.</p></td></tr></tbody></table>

### Voorbeeld van de opdracht tableau addfiletoextract

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://our_server_name --username OurServerSignIn --password "OurServerPwd" --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user1\Documents\DataUploadFiles\AprMay.csv"`

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau addfiletoextract --server https://online.tableau.com --username email@domain.com --password "OurServerPwd" --site vernazza --project "New Animations" --datasource "CurrentYrOverYrStats" --file "C:\Users\user2\Documents\DataUploadFiles\AprMay.csv"`

## Een configuratiebestand gebruiken

U kunt een gewone teksteditor gebruiken, zoals Kladblok of Text Edit, om een configuratiebestand te maken dat u kunt gebruiken met `tableau refreshextract` of `tableau addfiletoextract`. Een configuratiebestand kan handig zijn als u verwacht dat u in de loop van de tijd regelmatig dezelfde databron moet bijwerken. In plaats van dat u telkens dezelfde opties moet typen wanneer u een opdracht uitvoert, geeft u het configuratiebestand op. Een configuratiebestand heeft als bijkomend voordeel dat gebruikersnamen en wachtwoorden niet op de opdrachtregel worden weergegeven.

### Het configuratiebestand maken

Stel bijvoorbeeld dat u een bestand met de naam config.txt hebt gemaakt en dit hebt opgeslagen in uw map Documenten. In het bestand hebt u de onderstaande parametergegevens opgenomen.

Voor een extract dat gepubliceerd is op Tableau Server:

`server=https://our_server_name   username=OurServerSignIn   password=OurServerPwd   project=New Animations   datasource=CurrentYrOverYrStats`

Voor een extract uit een gehoste databron, dat gepubliceerd is naar Tableau Cloud, waarbij de **server** **https://online.tableau.com** is:

`server=https://online.tableau.com   site=vernazza   username=email@domain.com   password=OurPassword   project=New Animations   datasource=CurrentYrOverYrStats   source-username=database_user@hosted_datasource_provider.com   source-password=db_password`

### Naar het configuratiebestand vanaf de opdrachtregel verwijzen

Nadat u het configuratiebestand hebt gemaakt, voert u de opdracht `tableau refreshextract` of `tableau addfiletoextract` uit, waarbij u naar het configuratiebestand verwijst als de enige optie die u op de opdrachtregel kunt gebruiken, en waarbij u het pad naar het configuratiebestand tussen dubbele aanhalingstekens plaatst. De syntaxis is als volgt:

`tableau refreshextract --config-file "<path>"`

Om bijvoorbeeld het in het voorbeeld opgegeven extract in de sectie [Het configuratiebestand maken](#Create) te vernieuwen, voert u de volgende opdracht uit (zorg er daarbij voor dat u in de bin directory voor uw versie van Tableau Desktop werkt):

`C:\Program Files\Tableau\Tableau 2022.4\bin>tableau refreshextract --config-file "C:\Users\user1\Documents\config.txt"`

### Syntaxisverschillen voor configuratiebestanden

De syntaxis voor het opgeven van opties in een configuratiebestand verschilt op de volgende manieren van de syntaxis die u op de opdrachtregel gebruikt:

- Optienamen beginnen niet met koppeltekens of streepjes.
- U gebruikt een gelijkteken (zonder spaties) om optienamen van optiewaarden te scheiden.
- Aanhalingstekens zijn niet nodig (of toegestaan) rond waarden, zelfs niet als ze spaties bevatten (zoals bij de optie `project` in het eerder getoonde voorbeeld).

## Windows Taakplanner gebruiken om extracten te vernieuwen

U kunt Windows Taakplanner in combinatie met het Tableau-opdrachtregelhulpprogramma voor data-extractie gebruiken om regelmatige updates naar Tableau Desktop\-databronnen binnen uw bedrijfsfirewall te automatiseren. U kunt configureren dat een taak eenmaal per dag, week, maand of na een specifieke systeemgebeurtenis uit wordt gevoerd. U kunt bijvoorbeeld instellen dat de taak wordt uitgevoerd wanneer de computer opstart.

Zie de [Taakplannerhandleiding](http://technet.microsoft.com/en-us/library/cc766428.aspx) (in het Engels) in de Microsoft TechNet-bibliotheek voor meer informatie.