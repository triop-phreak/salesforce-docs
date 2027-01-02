---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6948dd922a084c16257372c7f5e9925fbeb12657264bf4cf4b233b1b775d10d8
title: Ändra Bridge-klientinställningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_sync_change_computer_site.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 469f74fc3c4f872bc0eefbbf3fbde29b8a494b72ca34628bd6fd1777bbb434ed
description: Change Tableau Bridge client settings using the configuration file.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra Bridge-klientinställningar

Det finns flera Bridge-klientinställningar som webbplatsadministratören kan konfigurera för att ändra hur en klient körs.

## Windows-klienter

För Windows-klienter är standardplatsen för konfigurationsfilen `C:\Users\jsmith\Documents\My Tableau Bridge Repository\Configuration\TabBridgeClientConfiguration.txt`.Klienten måste startas om för att eventuella ändringar i konfigurationsfilen ska träda i kraft.

## Bridge för Linux för behållare

Filen `TabBridgeClientConfiguration.txt` genereras med standardkonfigurationer första gången du kör Bridge-klienten.

Om du vill göra ändringar i konfigurationsinställningarna redigerar du filen `TabBridgeClientConfiguration.txt` och skapar en ny Docker-behållare med den uppdaterade filen.Mer information om hur du skapar och uppdaterar en behållare finns i [Containerize an application](https://docs.docker.com/get-started/02_our_app/) (på engelska).

## Äldre Bridge-scheman

I vissa fall kan en datakällas ägare vara ansvarig för några av de uppgifter som beskrivs i det här ämnet, om hen underhåller sin egen klient för att köra äldre Bridge-scheman.

## Inställningar för Bridge-klienten

### serviceConnectionSettings

Konfiguration: `serviceConnectionSettings`

Alternativ:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>serviceUrl</code></td><td>Tableau-platsens URL.<p><i>Kan inte konfigureras.</i></p></td></tr><tr><td><code>proxyServer</code></td><td>Proxyserver och port.<p><i>Kan konfigureras</i></p></td></tr></tbody></table>

#### Exempel

Klienten måste startas om för att eventuella ändringar i konfigurationsfilen ska träda i kraft.

```
"serviceConnectionSettings" : {
	"serviceUrl" : "https://online.tableau.com",
	"proxyServer" : {
	"serverName" : "http://localhost",
	"serverPort" : 8888
	}
```

### connection

Konfiguration: `connection`

Alternativ:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>connectTimeout</code></td><td>Väntetiden för Bridge-klienten när du försöker ansluta till Tableau Cloud.<p>Standardvärde:&nbsp;1 minut</p><p><i>Kan konfigureras.</i></p></td></tr><tr><td><code>operationTimeout</code></td><td>Väntetiden för Bridge-klienten för varje servers (såsom VizPortal) API-anrop efter framgångsrik anslutning till Tableau Cloud.<p>Standardvärde:&nbsp;15 minuter</p><p><i>Kan konfigureras</i>.</p></td></tr><tr><td><code>maxAttemptsToRedirectHttpRequests</code></td><td>Ett API-anrop till en server kan omdirigeras från POD till POD.Detta nummer anger det maximala antalet omdirigeringar per server-API-anrop.Standardvärde: 20<p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

#### Exempel

```
"connection" : {
	"connectTimeout" : "00:01:00",
	"operationTimeout" : "00:15:00",
	"maxAttemptsToRedirectHttpRequests" : 20
	}
```

### dataSourceRefreshSettings

Konfiguration: `dataSourceRefreshSettings`

Alternativ:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>shutdownTimeoutInSeconds</code></td><td><i>Kan inte konfigureras.</i></td></tr><tr><td><code>downloadDataSourcesInterval</code></td><td>Tidsintervallet för att temporärt ladda ner namnen på livedatakällor och extraktdatakällor som är tilldelade klienten för äldre Bridge-scheman.<p>Standardvärde:&nbsp;30 minuter.<br></p><p><i>Kan konfigureras</i>.<br></p></td></tr><tr><td><code>checkRefreshDataSourcesInterval</code></td><td>Tidsintervallet för Bridge-klienten att kontrollera datakällor som är tilldelade till klienten för att fastställa om en uppdatering behövs för äldre Bridge-scheman.<p>Standardvärde: 5 sekunder</p><p><i>Kan konfigureras</i>.</p></td></tr><tr><td><code>extractRefreshTimeout</code></td><td>Upprätthåller en tidsgräns för uppdateringar som utförs av klienten.Tidsgränsen är den längsta tillåtna tiden för ett enskilt extrakt att slutföra en uppdatering innan det avbryts av klienten.Om en uppdatering av extrakt avbryts som ett resultat av att tidsgränsen har uppnåtts, ser du ett meddelande i klienten och en e-postvarning skickas till datakällans ägare.<p>Standardvärde: 24 timmar.</p><p>För virtuella anslutningar är standardtidsgränsen för extraktuppdateringar 2&nbsp;timmar och styrs av Tableau Cloud. Tidsgränsen kan inte påverkas av Bridge-klienten.</p><p><i>Kan konfigureras</i>.</p></td></tr><tr><td><code>maxRemoteJobConcurrency</code></td><td>Anger det maximala antalet samtidiga fjärruppdateringsjobb (publicerade datakällsextrakt) som tillåts för en enskild klient.<p>Standardvärde: 10</p><p>Minst: 1</p><p>Max: 90</p><p><i>Kan konfigureras</i>.</p><p>Så här använder du den här inställningen:</p><ol><li value="1"><p>Ta bort länken till klienten.</p></li><li value="2"><p>Länka om klienten och logga in.</p></li><li value="3"><p>Tilldela klienten till en namngiven pool.</p></li></ol><p><b>Obs!</b> För Windows-användare: Om programmet visar ett annat, missvisande felmeddelande, som kräver en annan åtgärd efter att du har ändrat den här inställningen, rensar du inloggningsuppgifterna för Bridge manuellt från Windows Secure Storage.</p></td></tr><tr><td><code>JSONLogForExtractRefresh</code></td><td>När det är satt till sant genererar klienten ytterligare en loggfil i JSON-format.Loggen registrerar mätvärdena från extraktuppdateringar, både för äldre Bridge-uppdateringar och fjärruppdateringar, med en rad per extrakt.<p>Formatet på JSON-loggfilen kan läsas av <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och användas som en datakälla för att skapa livevyer.Mer information finns i avsnittet <a href="https://help.tableau.com/current/pro/desktop/sv-se/examples_json.htm">JSON-fil</a>.</p><p>Ett exempel på loggfilen är: <code>
							ExtractRefreshMetrics_&lt;timestamp&gt;.json</code><br>Om du ändrar värdet på det här konfigurationsalternativet måste Bridge-klienten startas om.</p><p>Konfigurationsalternativen <code>loggerSettings </code>gäller för JSON-loggfilen.</p><p>Standardvärde: falskt</p><p><i>Kan konfigureras</i>.</p></td></tr><tr><td><code>dataSources</code></td><td>Gäller för äldre Bridge-schemauppdateringar.Ej redigerbara av användaren.<br>Tillhandahåller en lista över mappade lokala filplatser för filbaserade datakällor.<p><i>Kan inte konfigureras</i></p></td></tr></tbody></table>

#### Exempel

För att förhindra missbruk av extrakt eller uppdateringar kan du genomdriva en tidsgräns med hjälp av `extractRefreshTimeout`, som även kallas en timeout-gräns, för uppdateringar som utförs av en klient.Tidsgränsen är den längsta tillåtna tiden för ett enskilt extrakt att slutföra en uppdatering innan det avbryts av klienten.

**Obs!** För extrakt från virtuella anslutningar är standardgränsen för `extractRefreshTimeout` 2 timmar och detta kan inte påverkas via Bridge-klienten.Som ett alternativ kan du ändra den virtuella anslutningen så att den uppdateras inom standardgränsen på 2 timmar eller byta till en publicerad datakälla.

Som standard är tidsgränsen för en klient satt till 24 timmar.Du kan ändra tidsgränsen för en klient genom konfigurationsfilen Bridge.Om en uppdatering av extrakt avbryts som ett resultat av att tidsgränsen har uppnåtts, ser du ett meddelande i klienten och en e-postvarning skickas till datakällans ägare.

Klienten måste startas om för att eventuella ändringar i konfigurationsfilen ska träda i kraft.

```
"dataSourceRefreshSettings" : {
	"shutdownTimeoutInSeconds" : "00:00:30",
	"downloadDataSourcesInterval" : "00:30:00",
	"checkRefreshDataSourcesInterval" : "00:00:05",
	"extractRefreshTimeout" : "24:00:00",
	"maxRemoteJobConcurrency" : 10,
	"JSONLogForExtractRefresh" : false,
	"dataSources" : [
	]
}
```

### loggerSettings

Konfiguration: `loggerSettings`

Alternativ:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>maxLogFileSizeInMB</code></td><td>Maximal storlek på loggfilerna i MB.När en loggfil överskrider storleksgränsen skapas en ny loggfil.<p>Standardvärde: 25&nbsp;MB.</p><p><i>Kan konfigureras</i>.</p></td></tr><tr><td><code>maxBackupLogFileCount</code></td><td>Maximalt antal tillåtna Bridge-loggfiler.När antalet loggfiler överskrider gränsen raderas den äldsta loggfilen.<p>Standard är 40.<br></p><p><i>Kan konfigureras</i>.<br></p></td></tr><tr><td><code>remoteRequestLogFileLifeSpan</code></td><td>För varje Bridge-uppdateringsjobb som skickas till klienten skapas en ny uppsättning loggfiler:<p><code>tabbridgeclijob_&lt;process_id, and if the data source is JDBC-based: fjprotocolserver_&lt;process_id&gt;, and stdout_jprotocolserver_&lt;process_id&gt;</code>.</p><p>Som standard är den maximala tid som loggfilerna finns kvar i loggkatalogen innan de tas bort 8&nbsp;timmar, om antalet loggfiler överstiger <code>maxBackupLogFileCount</code>.I annat fall förblir dessa loggfiler obegränsade medan antalet loggfiler är mindre än eller lika med <code>maxBackupLogFileCount</code>.</p><p><code>&lt;process_id&gt;</code> representerar process-ID:er i Windows.</p><p>Standardvärde: 8 timmar</p><p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

#### Exempel

Klienten skapar aktivitetsloggar som en del av den normala driften.Du kan använda dessa loggar för att övervaka uppdateringar, felsöka problem med Bridge eller om Tableau Support begär loggar från dig för att hjälpa till att lösa ett problem.

Du kan hantera storleken på Bridge-loggfiler eller öka den tid loggfiler finns kvar innan de tas bort i filen TabBridgeClientConfiguration.txt.

Obs! Loggfiler med namnet tabprotosrv\* skiljer sig från andra Bridge-loggfiler.Maximal storlek är 1 MB och maximalt antal tillåtna loggfiler är 8 192.Dessa värden kan inte heller konfigureras.

```
"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
	"maxBackupLogFileCount" : 40,
	"remoteRequestLogFileLifeSpan" : "00:00:00"
}
```

### dataSyncRestartInterval

Konfiguration: `dataSyncRestartInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Anger omstartsintervall för datasynkroniseringen.</p><p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

### internetConnectionMonitorInterval

Konfiguration: `internetConnectionMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Intervall med vilket Bridge kan pinga internet för att avgöra om det finns en giltig anslutning.</p><p>Standardvärde: 30 sekunder</p><p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

### secureStorageMonitorInterval

Konfiguration: `secureStorageMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Intervall för Bridge för att fastställa säker lagring.<p><i>Kan inte konfigureras.</i></p></td></tr></tbody></table>

#### cleanUpTempDirOnStartUp

Konfiguration: `cleanUpTempDirOnStartUp`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Fastställer om de tillfälliga filerna ska tas bort när Bridge-klienten startar.</p><p>Standardvärde: sant</p><p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

#### JSONLogForLiveQuery

Konfiguration: `JSONLogForLiveQuery`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>När det är satt till sant genererar klienten ytterligare en loggfil i JSON-format.Loggen registrerar mätvärdena för livefrågan med en rad per extrakt.<p>Formatet på JSON-loggfilen kan läsas av <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och användas som en datakälla för att skapa livevyer.Mer information finns i avsnittet JSON-fil.</p><p>Om du ändrar värdet på det här konfigurationsalternativet måste Bridge-klienten startas om.</p><p>Standardvärde: sant</p><p><i>Kan konfigureras</i>.</p></td></tr></tbody></table>

#### Exempel

```
"dataSyncRestartInterval" : "24:00:00",
"internetConnectionMonitorInterval" : "00:00:30",
"secureStorageMonitorInterval" : "00:00:30",
"cleanUpTempDirOnStartUp" : true,,
"JSONLogForLiveQuery" : true
}
```

## Standardkonfigurationsfil

Om du vill kopiera standardkonfigurationsfilen klickar du på ikonen **Kopiera till urklipp** i det övre högra hörnet.

```
{
	"serviceConnectionSettings" : {
		"serviceUrl" : "https://online.tableau.com/",
		"connection" : {
			"connectTimeout" : "00:01:00",
			"operationTimeout" : "00:15:00",
			"maxAttemptsToRedirectHttpRequests" : 20
		},
	},
	"dataSourceRefreshSettings" : {
		"shutdownTimeoutInSeconds" : "00:00:30",
		"downloadDataSourcesInterval" : "00:30:00",
		"checkRefreshDataSourcesInterval" : "00:00:05",
		"extractRefreshTimeout" : "24:00:00",
		"maxRemoteJobConcurrency" : 10,
		"JSONLogForExtractRefresh" : false,
		"dataSources" : [
		]
	},
	"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
		"maxBackupLogFileCount" : 40,
		"remoteRequestLogFileLifeSpan" : "08:00:00"
	},
	"dataSyncRestartInterval" : "24:00:00",
	"internetConnectionMonitorInterval" : "00:00:30",
	"secureStorageMonitorInterval" : "00:00:30",
	"cleanUpTempDirOnStartUp" : true,
	"JSONLogForLiveQuery" : true
}
```

## Andra artiklar i det här avsnittet