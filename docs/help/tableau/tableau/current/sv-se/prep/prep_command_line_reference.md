---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64ffb4f7edfdc605798c1ca5283b88cbe6784c4bd38c381fbb4ea3193e4a6f86
title: Kommandoradsreferens för Tableau Prep
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_command_line_reference.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_command_line_reference.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0990e417b37ed4e21be368ac57ea2aaa095fbc94323a06c77853ea874c7f7848
description: Reference for interacting with Tableau Prep through the command line.
---
[Hoppa till huvudinnehåll](#main-content)

# Kommandoradsreferens för Tableau Prep

Du kan interagera med Tableau Prep med hjälp av kommandoraden via antingen huvudprogrammet (Tableau Prep.exe) eller kommandoradsgränssnittet (tableau-prep-cli.bat).

- Tableau Prep.exe: Används för att konfigurera hur programmet initieras.Exempel: installera, aktivera, licensiera, ställa in kataloger för användardata eller felsöka Electron-skalet.
- Tableau-prep-cli.bat: Används för att köra flöden.Exempel: skicka inloggningsuppgifter och parametrar samt uppdatera utdata utan att öppna det visuella gränssnittet.

I det här dokumentet beskrivs alla kommandoradssyntaxer som stöds i Tableau Prep och är tillgängliga för kunderna, sorterat efter det verktyg där de är tillgängliga.

Ytterligare kommandoradssyntaxer som stöds och som används av Tableau-utvecklare och Tableaus support ingår inte i det här dokumentet.

## Programmet Tableau Prep

Följande åtgärder kan utföras från kommandoraden för programmet Tableau Prep.exe.

### Installation

Installera Tableau Prep genom att köra .exe-installationsfilen som administratör från datorns kommandorad.Mer information finns i [Installera från kommandoraden](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm).

**Obs!** Det här alternativet finns bara i Windows.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col style="width: 875px;"></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>tableau_&lt;product_installer_name&gt;.exe /option1 /option2 PROPERTY1 PROPERTY2</code></td><td><p>Kör kommandot som administratör från den mapp där .exe-filen finns eller ange den fullständiga sökvägen till .exe-filen på datorn.Kör inte från en delad katalog.En lista över de installationsalternativ som stöds finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_cli_ref.htm#installer-options" target="_blank">Installationsalternativ</a>.En lista över de installationsegenskaper som stöds finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_cli_ref.htm#installer-properties" target="_blank">Installationsegenskaper</a>.</p><ul><li><p><code>tableau_&lt;product_installer_name&gt;.exe</code> är Tableau-installationsprogrammet för den produkt och den version som du installerar.</p></li><li><p><code>option1, option2</code> o.s.v. anger hur du vill att installationsprocessen ska köras.</p></li><li><p><code>PROPERTY1, PROPERTY2</code> o.s.v. anger konfigurationsinställningar som ska ställas in under installationen.</p></li></ul><p>Exempel:</p><p><code>tableauPrepBuilder-64bit-2026-2-0.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"</code></p><p>Det här kommandot installerar Tableau version&nbsp;2026.2 i tyst läge (visar inga uppmaningar, inget användargränssnitt och ingen licensdialogruta).Installationen slutförs utan omstart, slutanvändaravtalet (EULA) godkänns och felrapportering samt användningsrapportering stängs av.</p></td></tr></tbody></table>

### Aktivering, licensiering och registrering

Använd de här kommandona för att kontrollera licensen, aktivera produkten under eller efter installationen och registrera produkten.Du hittar mer information i [Aktivera Tableau Desktop och Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#activate-tableau-desktop-and-tableau-prep-builder).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>--activate &lt;key&gt;</code></td><td><p>Aktivera produkten med den medföljande produktnyckeln.Avslutar med koden&nbsp;0 när det lyckas.Avslutar i annat fall med en felkod.Accepterar även enkelt bindestreck (-activate).</p><p>Om du vill aktivera produkten under installationen lägger du till en enda kommandorad som innehåller installationsalternativet ACTIVATE_KEY ”&lt;key&gt;” och anger produktnyckeln inom citattecken.</p></td></tr><tr><td><code>--register </code></td><td><p>Registrera produkten.Accepterar även enkelt bindestreck (-register).Om du vill registrera Tableau från kommandoraden måste du fylla i värdena i registret (Windows) eller .plist (Mac) först på alla datorer som ska köra Tableau Prep Builder.</p><p>I Windows kan du registrera produkten under installationen genom att lägga till en enda kommandorad som innehåller installationsalternativet REGISTER=”1”.</p><p>Mer information finns i <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm#register-tableau-desktop-and-tableau-prep-builder" target="_blank">Registrera <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och Tableau Prep Builder</a>.</p></td></tr><tr><td><code>--check-license </code></td><td>Visa aktiveringsgränssnittet om olicensierad.</td></tr><tr><td><code>--refresh</code></td><td><p>Uppdaterar licenser med det datum då deras aktuella underhållsperiod löper ut och stoppar förfallomeddelanden.Avslutar med koden&nbsp;0 när det lyckas.Accepterar även enkelt bindestreck (-refresh).</p><p><b>Windows</b>: Kör tableau.exe med alternativet <code>--refresh</code> och en produktnyckel.</p><p><b>MacOS</b>: Kör alternativet <code>-refresh</code> på Tableau-objektet i /Applications-sökvägen.</p></td></tr><tr><td><code>--return &lt;key&gt;</code></td><td><p>Inaktivera den medföljande produktnyckeln så att den kan återanvändas.Accepterar även enkelt bindestreck (-return).</p><p><b>Windows</b>: Kör tableau.exe med alternativet <code>-return</code> och en produktnyckel.</p><p><b>MacOS</b>: Kör alternativet <code>-return</code> på Tableau-objektet i /Applications-sökvägen.</p></td></tr></tbody></table>

### Konfiguration och lagring

Använd de här kommandona för att konfigurera filinställningar och lagringsplatser.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>--settings-file &lt;file location&gt;</code></td><td><p>Läs in programmets konfigurationsinställningar från den angivna filen.Kan anges flera gånger för att stödja konfigurationer med flera lager, som när du har en global proxyserverkonfiguration som används av alla och en specifik databaskonfiguration som används för ett flöde.</p><p>Exempel på JSON-fil:</p><pre xml:space="preserve">{
 "connection-sources":[
  {
	"endpoint":"prod-db-server.company.com",
	"username":"service_account_admin",
	"password":"secure_password_123"
	}
 ]
}</pre><p>Exempelkommando:</p><p><b>Windows</b>: <code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --settings-file "C:\ProgramData\Tableau\global-proxy-config.json" --settings-file  "C:\Users\jsmith\AppData\Roaming\Tableau\db-config.json"</code></p><p><b>MacOS</b><code>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --settings-file "/Library/Tableau/global-proxy-config.json" --settings-file "/Users/jsmith/Library/Application Support/Tableau/db-config.json"</code></p></td></tr><tr><td><code>--repository-location &lt;file path&gt; </code></td><td><p>Ange lagringsplatsens katalog.Som standard skapar Tableau Prep under installationen en mapp i mappen Dokument som heter Min Tableau Prep-lagringsplats.Den här mappen innehåller mappar för flöden, datakällor, anslutningar såväl som loggfiler och en tillfällig cache.I servermiljöer eller automatiserade miljöer kan du använda det här kommandot för att ange en alternativ lagringsplats och rikta flödeskörningen mot den.</p><p>Exempel:</p><p><b>Windows</b>: "<code>C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --repository-location "D:\Tableau_Data\My_Prep_Repo"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --repository-location "/Users/jsmith/Documents/My Tableau Prep Repository"</code></p></td></tr><tr><td><code>--user-data-directory &lt;location&gt;</code></td><td><p>Katalog som används för att lagra Electron-programdata.</p><p>Medan <code>--repository-location</code> hanterar affärsresurser (loggar och data), så hanterar <code>--user-data-directory</code> programmets interna motor.</p><p>Som administratör använder du den här flaggan om du kör Tableau Prep Builder i en miljö med en hög grad av samtidighet, där flera processer behöver isolerade programtillstånd, eller vid felsökning av beständiga sessionslåsfel på en oberoende server.</p><p class="note"><b>Obs!</b> När du kör kommandot skapas automatiskt den mapp som anges i <code>--user-data-directory</code>.Det användarkonto som kör skriptet måste dock ha skrivbehörighet till den överordnade katalogen.</p><p>Exempel:</p><p><b>Windows</b>: <code> "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --user-data-directory "D:\Tableau_Data\Prep_AppData"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --user-data-directory "/Users/jsmith/Library/Application Support/Tableau Prep"</code></p></td></tr></tbody></table>

### Öppna filer

Använd de här kommandona för att öppna Tableau Prep-flödesfiler i formaten .tfl och .tflx.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>--tfl&lt;file&gt;</code></td><td><p>Öppna den angivna .tfl-flödesfilen.Använd dubbla citattecken om filsökvägen innehåller blanksteg.</p><p>Exempel:</p><p><b>Windows</b>: "C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" -tfl "C:\Users\jsmith\Documents\My Flows\Clean_Sales_Data.tfl"</p><p><b>MacOS</b>: /Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder -tfl "/Users/jsmith/Documents/My Flows/Clean_Sales_Data.tfl"</p></td></tr><tr><td><code>--tflx&lt;file&gt; </code></td><td><p>Öppna den angivna paketerade .tflx-flödesfilen.</p><p>Exempel:</p><p><b>Windows</b>:<code>"C:\Program Files\Tableau\Tableau Prep Builder 2026.2\Tableau Prep Builder.exe" --tflx "C:\Users\jsmith\Desktop\Quarterly_Report.tflx"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ 2026.2.app/Contents/MacOS/Tableau\ Prep\ Builder --tflx "/Users/jsmith/Desktop/Quarterly_Report.tflx"</code></p></td></tr></tbody></table>

## Kommandoradsgränssnittet i Tableau Prep

Du kan köra följande kommandon med hjälp av Tableau Preps kommandoradsgränssnitt (tableau-prep-cli.bat).

### Uppdatera flödesutdata

Använd de här alternativen för att köra flödet från kommandoraden för att uppdatera flödesutdata.Med den här metoden kan du bara köra ett flöde i taget.Mer information och begränsningar finns i [Uppdatera flödesutdatafiler från kommandoraden](https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>-c, --connections &lt;path&gt;</code></td><td><p>Sökvägen till den .json-fil som innehåller inloggningsuppgifterna för datakällorna och servrarna.</p><p>Tableau Prep Builder använder information från flödesfilen och från .json-inloggningsfilen för att köra flödet vid fjärranslutningar.Mer information finns i avsnittet <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Krav på .json-inloggningsfilen</a>.</p><p>Om du ansluter till en Snowflake-databas ser du till att inkludera eventuella specifika parametrar som roll, lager och ibland OAuth-token eller autentisering via extern webbläsare.</p><p>Exempel på .json-inställningsfil – Snowflake:</p><pre xml:space="preserve">{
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
}						</pre><p>Exempel:</p><p><b>Windows</b>:<code> "\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -c "path\to\[your credential file name].json" -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>:<code> /Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>- p,  - - parameters</code></td><td><p>Sökvägen till en .json-fil som åsidosätter standardparametervärdena i flödet.Detta är en annan fil än credentials.json-filen och den innehåller dina parameternamn och värden.</p><p>Mer information finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm#credentials-json-file-requirements" target="_blank">Krav på .json-inloggningsfilen</a>.</p><p>Exempel:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat -t "path\to\[your flow file name].tfl" -p|--parameters parameters.override.json</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -t path/to/[your flow file name].tfl -p|--parameters parameters.override.json</code></p></td></tr><tr><td><code>-t,--tflFile &lt;file path&gt;</code></td><td>Sökvägen till Tableau Prep-flödesfilen.</td></tr><tr><td><code>-inc, --incrementalRefresh </code></td><td><p>Om du inte har Tableau Prep Conductor aktiverat på servern för att schemalägga flödeskörningar kan du använda det här kommandot för att köra flödena med inkrementell uppdatering.Mer information finns i Kör flödet med inkrementell uppdatering aktiverad.</p><p>Exempel:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --incrementalRefresh -t "path\to\[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --incrementalRefresh -t path/to/[your flow file name].tfl</code></p></td></tr></tbody></table>

### Diverse kommandon

Använd de här kommandona för att skriva ut Tableau Prep-versionen, aktivera felsökningsläget för att felsöka en flödesprocess, inaktivera SSL-validering och mycket annat.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 276px;"><col></colgroup><tbody><tr><th>Syntax</th><th>Beskrivning</th></tr><tr><td><code>--version</code></td><td>Anger den aktuella versionen av kommandoradsgränssnittet för Tableau Prep Builder och avslutar omedelbart processen.</td></tr><tr><td><code>-d, --debug </code></td><td><p>Aktiverar felsökningsläget.Genererar detaljerade loggar i den mapp som angetts för att lagra felsökning.Loggfiler lagras i: My Tableau Prep Builder Repository\Command Line Repository\Logs</p><p>Exempel:</p><p><b>Windows</b>: <code>"\[Tableau Prep Builder install location]\Tableau Prep Builder &lt;version&gt;\scripts"\tableau-prep-cli.bat --debug -t "[your flow file name].tfl"</code></p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli --debug -t “[your flow file name]”.tfl</code></p></td></tr><tr><td><code>-dsv, --disableSslValidation </code></td><td><p>Inaktiverar kontroll av SSL-certifikat (användbart för vissa interna servermiljöer).När du kör det här alternativet på MacOS kan det visas en dialogruta som frågar efter nyckelringens användare och lösenord.</p><p>Från och med Tableau Prep Builder version 2019.3.2 kan du gå in i denna ytterligare parameter för att inaktivera denna dialogruta för nyckelkedja.</p><p>Exempel:</p><p><b>MacOS</b>: <code>/Applications/Tableau\ Prep\ Builder\ [Tableau Prep Builder version].app/Contents/scripts/./tableau-prep-cli -dsv -c path/to/[your credential file name].json -t path/to/[your flow file name].tfl</code></p></td></tr><tr><td><code>-h, --help</code></td><td><p>Visar hjälpmenyn för kommandoradsalternativen.</p></td></tr></tbody></table>