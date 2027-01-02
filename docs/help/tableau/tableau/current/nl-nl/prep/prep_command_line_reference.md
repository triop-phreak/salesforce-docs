---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 493d4a3a9426a9d5cb7cdf83e7287ec901e6f11aa1844703598053118b699980
title: Tableau Prep-opdrachtregelreferentie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_command_line_reference.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_command_line_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7759a21a37b19d0f502cb4d60b583f4f65e385c40a49974e4ac1d924dc7a5119
description: Reference for interacting with Tableau Prep through the command line.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep-opdrachtregelreferentie

U kunt met gebruik van de opdrachtregel met Tableau Prep communiceren via de hoofdtoepassing (Tableau Prep.exe) of via de opdrachtregelinterface (tableau-prep-cli.bat).

- Tableau Prep.exe: wordt gebruikt om te configureren hoe de toepassing zichzelf initialiseert.Dus bijvoorbeeld voor installatie, activering, licentieverlening, het instellen van directory's met gebruikersdata of het oplossen van problemen met de Electron-shell.
- Tableau-prep-cli.bat: wordt gebruikt voor het uitvoeren van flows.Bijvoorbeeld voor het doorgeven van referenties en parameters en voor het vernieuwen van data-uitvoer zonder de visuele interface te openen.

In dit document worden alle opties voor de opdrachtregelsyntaxis beschreven die door Tableau Prep worden ondersteund en die beschikbaar zijn voor klanten. De opties worden vermeld voor elk hulpprogramma waarin ze beschikbaar zijn.

De aanvullende ondersteunde opdrachtregelsyntaxis die door de Tableau-ontwikkelaars en -ondersteuning wordt gebruikt, is niet opgenomen in dit document.

## Tableau Prep-toepassing

De volgende acties kunnen vanaf de opdrachtregel worden uitgevoerd voor de toepassing Tableau Prep.exe.

### Installeren

Installeer Tableau Prep door het .exe-installatiebestand als beheerder uit te voeren vanaf de opdrachtregel van de computer.Zie [Installeren via de opdrachtregel](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm) voor meer informatie.

**Opmerking:** deze optie is alleen beschikbaar voor Windows.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col style="width: 875px;"></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>tableau_&lt;product_installer_name&gt;.exe /option1 /option2 PROPERTY1 PROPERTY2</code></td><td><p>Voer de opdracht als beheerder uit vanuit de directory waarin het .exe-bestand zich bevindt of geef een volledig pad op naar de locatie van het .exe-bestand op de computer.Voer de opdracht niet uit vanuit een gedeelde directory.Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#installer-options" target="_blank">Opties voor installatieprogramma</a> voor een lijst met ondersteunde opties voor installatieprogramma's.Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_cli_ref.htm#installer-properties" target="_blank">Eigenschappen installatieprogramma</a> voor een lijst met ondersteunde eigenschappen voor installatieprogramma's.</p><ul><li><p><code>tableau_&lt;product_installer_name&gt;.exe</code> is het Tableau-installatieprogramma voor het product dat en de versie die u installeert.</p></li><li><p><code>option1, option2</code>, enz. geeft hoe u het installatieproces wilt laten verlopen.</p></li><li><p>Met <code>PROPERTY1, PROPERTY2</code> enz. geeft u de  configuratie-instellingen op die het installatieprogramma moet aanbrengen tijdens het installatieproces.</p></li></ul><p>Voorbeeld:</p><p><code>tableauPrepBuilder-64bit-2026-2-0.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"</code></p><p>Met deze opdracht wordt Tableau versie 2026.2 geïnstalleerd in de stille modus (zonder dat prompts, de gebruikersinterface en het licentiedialoogvenster worden weergegeven).De installatie wordt voltooid zonder de computer opnieuw op te starten, de licentieovereenkomst voor eindgebruikers (EULA) wordt geaccepteerd en de rapportage over fouten en gebruik wordt uitgeschakeld.</p></td></tr></tbody></table>

### Activering, licentie en registratie

Gebruik deze opdrachten om uw licentie te controleren, het product tijdens of na de installatie te activeren en het product te registreren.Zie [Tableau Desktop en Tableau Prep Builder activeren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm#activate-tableau-desktop-and-tableau-prep-builder) voor meer informatie.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>--activate &lt;key&gt;</code></td><td><p>Activeer het product met behulp van de meegeleverde productcode.Na geslaagde uitvoering wordt afgesloten met code 0.In alle andere gevallen wordt afgesloten met een foutcode.Ook het afbreekstreepje wordt geaccepteerd (-activate).</p><p>Als u het product tijdens de installatie wilt activeren, voegt u één opdrachtregel toe die de installatieprogrammaoptie ACTIVATE_KEY "&lt;key&gt;" bevat en voert u de productcode in tussen aanhalingstekens.</p></td></tr><tr><td><code>--register </code></td><td><p>Registreer het product.Ook het afbreekstreepje wordt geaccepteerd (-register).Als u Tableau vanaf de opdrachtregel wilt registreren, moet u de registerwaarden (Windows) of .plist-waarden (Mac) vooraf invullen op elke computer waarop Tableau Prep Builder wordt uitgevoerd.</p><p>In Windows kunt u het product tijdens de installatie registreren door één opdrachtregel toe te voegen die de installatieprogrammaoptie REGISTER="1" bevat.</p><p>Zie <a href="https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm#register-tableau-desktop-and-tableau-prep-builder" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en Tableau Prep Builder registreren</a> voor meer informatie.</p></td></tr><tr><td><code>--check-license </code></td><td>Geef de activeringsinterface weer als u geen licentie hebt.</td></tr><tr><td><code>--refresh</code></td><td><p>Werkt licenties bij met de datum waarop de huidige onderhoudsperiode afloopt, zodat berichten over aflopende licenties niet meer worden weergegeven.Na geslaagde uitvoering wordt afgesloten met code 0.Ook het afbreekstreepje wordt geaccepteerd (-refresh).</p><p><b>Windows</b>: voer tableau.exe uit met de optie <code>--refresh</code> en een productcode.</p><p><b>MacOS</b>: voer de optie <code>-refresh</code> uit op het Tableau-object op het pad /Applications.</p></td></tr><tr><td><code>--return &lt;key&gt;</code></td><td><p>Deactiveer de meegeleverde productcode zodat deze opnieuw kan worden gebruikt.Ook het afbreekstreepje wordt geaccepteerd (-return).</p><p><b>Windows</b>: voer tableau.exe uit met de optie <code>-return</code> en een productcode.</p><p><b>MacOS</b>: voer de optie <code>-return</code> uit op het Tableau-object op het pad /Applications.</p></td></tr></tbody></table>

### Configuratie en opslag

Gebruik deze opdrachten om de bestandsinstellingen en opslagplaatslocaties te configureren.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>--settings-file &lt;file location&gt;</code></td><td><p>Laad de configuratie-instellingen van de toepassing uit het opgegeven bestand.Kan meerdere keren worden opgegeven in geval van gelaagde configuraties, bijvoorbeeld wanneer u een globale proxyserverconfiguratie hebt die door iedereen wordt gebruikt en een specifieke databaseconfiguratie die voor een flow wordt gebruikt.</p><p>Voorbeeld met een .json-bestand:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"prod-db-server.company.com",
	"username":"service_account_admin",
	"password":"secure_password_123"
	}
 ]
}</pre><p>Voorbeeldopdracht:</p><p><b>Windows</b>: <code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --settings-file "C:\ProgramData\Tableau\global-proxy-config.json" --settings-file  "C:\Users\jsmith\AppData\Roaming\Tableau\db-config.json"</code></p><p><b>MacOS</b><code>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --settings-file "/Library/Tableau/global-proxy-config.json" --settings-file "/Users/jsmith/Library/Application Support/Tableau/db-config.json"</code></p></td></tr><tr><td><code>--repository-location &lt;file path&gt; </code></td><td><p>Stel de opslagplaatsdirectory in.Tijdens de installatie wordt in Tableau Prep standaard een map met de naam Mijn Tableau Prep-opslagplaats gemaakt in uw map Documenten.Deze map bevat mappen voor flows, databronnen en verbindingen, maar ook logboekbestanden en een tijdelijke cache.In automatiserings- of serveromgevingen kunt u deze opdracht gebruiken om een alternatieve opslagplaatslocatie op te geven en de flowuitvoering hiernaartoe te verwijzen.</p><p>Voorbeeld:</p><p><b>Windows</b>: "<code>C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --repository-location "D:\Tableau_Data\My_Prep_Repo"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --repository-location "/Users/jsmith/Documents/My Tableau Prep Repository"</code></p></td></tr><tr><td><code>--user-data-directory &lt;location&gt;</code></td><td><p>Directory die wordt gebruikt voor het opslaan van Electron-toepassingsdata.</p><p>Waar <code>--repository-location</code> de assets van uw bedrijf beheert (zoals logboeken en data), beheert <code>--user-data-directory</code> de interne engine van de toepassing.</p><p>Gebruik deze vlag als u als beheerder Tableau Prep Builder uitvoert in een omgeving met hoge gelijktijdigheid waar meerdere processen geïsoleerde toepassingsstatussen nodig hebben, of bij het oplossen van hardnekkige sessievergrendelingsfouten op een headless server.</p><p class="note"><b>Opmerking</b>: wanneer u de opdracht uitvoert, wordt automatisch de map gemaakt die is opgegeven in <code>--user-data-directory</code>.Het gebruikersaccount waarop het script wordt uitgevoerd, moet echter wel schrijfmachtigingen hebben voor die bovenliggende directory.</p><p>Voorbeeld:</p><p><b>Windows</b>: <code> "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --user-data-directory "D:\Tableau_Data\Prep_AppData"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --user-data-directory "/Users/jsmith/Library/Application Support/Tableau Prep"</code></p></td></tr></tbody></table>

### Bestanden openen

Gebruik de volgende opdrachten om Tableau Prep-flowbestanden met de extensie .tflx en .tfl te openen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>--tfl&lt;file&gt;</code></td><td><p>Open het opgegeven .tfl-flowbestand.Gebruik dubbele aanhalingstekens als uw bestandspad spaties bevat.</p><p>Voorbeeld:</p><p><b>Windows</b>: "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" -tfl "C:\Users\jsmith\Documents\My Flows\Clean_Sales_Data.tfl"</p><p><b>MacOS</b>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder -tfl "/Users/jsmith/Documents/My Flows/Clean_Sales_Data.tfl"</p></td></tr><tr><td><code>--tflx&lt;file&gt; </code></td><td><p>Open het opgegeven, in een pakket opgenomen .tflx-flowbestand.</p><p>Voorbeeld:</p><p><b>Windows</b>:<code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --tflx "C:\Users\jsmith\Desktop\Quarterly_Report.tflx"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --tflx "/Users/jsmith/Desktop/Quarterly_Report.tflx"</code></p></td></tr></tbody></table>

## Tableau Prep-opdrachtregeltoepassing

De volgende opdrachten kunnen worden uitgevoerd via de Tableau Prep-opdrachtregelinterface (tableau-prep-cli.bat).

### Flowuitvoer vernieuwen

Gebruik deze opties om de flow vanaf de opdrachtregel uit te voeren om de flowuitvoer te vernieuwen.Met deze methode kunt u slechts één flow tegelijk uitvoeren.Zie [Uitvoerbestanden van een flow vernieuwen vanaf de opdrachtregel](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm) voor meer informatie en beperkingen.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>-c, --connections &lt;path&gt;</code></td><td><p>Het pad naar het .json-bestand met de referenties voor uw databronnen en servers.</p><p>Tableau Prep Builder gebruikt informatie uit het flowbestand en uit het .json-bestand met referenties om de flow uit te voeren wanneer u externe verbindingen hebt.Zie <a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Vereisten voor het .json-bestand voor referenties</a> voor meer informatie.</p><p>Als u verbinding maakt met een Snowflake-database, zorg er dan voor dat u specifieke parameters opneemt, zoals Rol en Magazijn en soms ook OAuth-tokens of Verificatie via externe browser.</p><p>Voorbeeld van .json-instellingenbestand - Snowflake:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"company_account.snowflakecomputing.com",
	"username":"SVC_TABLEAU_PREP",
	"password":"EncryptedPassword123",
	"attributes":{
	 "warehouse": "DATA_LOAD_WH",
	 "role": "TRANSFORM_ROLE"
	}
  }
 ]
}						</pre><p>Voorbeeld:</p><p><b>Windows</b>:<code> "\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>:<code> /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>- p,  - - parameters</code></td><td><p>Het pad naar een .json-bestand dat de standaard parameterwaarden in uw flow overschrijft.Dit is een afzonderlijk bestand van uw credentials.json-bestand met de namen en waarden van uw parameters.</p><p>Zie Flows uitvoeren die parameterwaarden bevatten in<a href="https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Vereisten voor het .json-bestand voor referenties</a> voor meer informatie.</p><p>Voorbeeld:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json</code></p></td></tr><tr><td><code>-t,--tflFile &lt;file path&gt;</code></td><td>Het pad naar uw Tableau Prep-flowbestand.</td></tr><tr><td><code>-inc, --incrementalRefresh </code></td><td><p>Als Tableau Prep Conductor niet is ingeschakeld op uw server om uw flowuitvoeringen te plannen, kunt u deze opdracht gebruiken om uw flow uit te voeren met behulp van incrementele vernieuwing.Zie De flow uitvoeren met incrementeel vernieuwen ingeschakeld voor meer informatie.</p><p>Voorbeeld:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl</code></p></td></tr></tbody></table>

### Diverse opdrachten

Gebruik deze opdrachten om de Tableau Prep-versie af te drukken, de foutopsporingsmodus in te schakelen om fouten in een flowproces op te sporen, SSL-validatie uit te schakelen en meer.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntaxis</th><th>Beschrijving</th></tr><tr><td><code>--version</code></td><td>Voert de huidige versie van de Tableau Prep Builder CLI uit en beëindigt het proces onmiddellijk.</td></tr><tr><td><code>-d, --debug </code></td><td><p>Schakelt de foutopsporingsmodus in.Genereert gedetailleerde logboeken in de map Opslagplaats voor probleemoplossing.Logboekbestanden worden opgeslagen in: Mijn Tableau Prep Builder Repository\Command Line Repository\Logs</p><p>Voorbeeld:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --debug -t "[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --debug -t “[your flow file name]”.tfl</code></p></td></tr><tr><td><code>-dsv, --disableSslValidation </code></td><td><p>Schakelt SSL-certificaatvalidatie uit (handig voor bepaalde interne serveromgevingen).Wanneer u deze optie uitvoert op MacOS, kan er een dialoogvenster verschijnen waarin u wordt gevraagd om de gebruikersnaam en het wachtwoord van de sleutelketen in te voeren.</p><p>Vanaf Tableau Prep Builder versie 2019.3.2 kunt u deze extra parameter doorgeven om dit dialoogvenster uit te schakelen.</p><p>Voorbeeld:</p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>-h, --help</code></td><td><p>Het Help-menu voor de opdrachtregelopties wordt weergegeven.</p></td></tr></tbody></table>