---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 711978b537651903e13a0beee6bdb01a03f294a685b9053918d46bad69d8d5ec
title: De Bridge client-instellingen wijzigen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_sync_change_computer_site.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cdf6b1ad9c958e675faa810a9b8f629b66105a57cb0fcbb8955729ed6c2aea8
description: Change Tableau Bridge client settings using the configuration file.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Bridge client-instellingen wijzigen

De sitebeheerder kan verschillende Bridge-clientinstellingen configureren om de manier waarop een client wordt uitgevoerd te wijzigen.

## Windows-client

Voor Windows-clients is `C:\Users\jsmith\Documents\My Tableau Bridge Repository\Configuration\TabBridgeClientConfiguration.txt` de standaardlocatie van het configuratiebestand.De client moet opnieuw worden opgestart om eventuele wijzigingen in het configuratiebestand door te voeren.

## Bridge voor Linux voor containers

Het bestand `TabBridgeClientConfiguration.txt` wordt gegenereerd met standaardconfiguraties wanneer u de Bridge-client voor het eerst uitvoert.

Als u wijzigingen wilt aanbrengen in de configuratie-instellingen, bewerkt u het bestand `TabBridgeClientConfiguration.txt` en maakt u een nieuwe Docker-container met het bijgewerkte bestand.Zie [Een toepassing in containers plaatsen](https://docs.docker.com/get-started/02_our_app/) (in het Engels) voor meer informatie over het maken en bijwerken van een container.

## Verouderde Bridge-planningen

In bepaalde gevallen kan de eigenaar van een databron verantwoordelijk zijn voor een aantal taken die in dit onderwerp worden besproken, als deze eigenaar zelf de eigen client onderhoudt om verouderde Bridge-planningen uit te voeren.

## Instellingen voor de Bridge-client

### serviceConnectionInstellingen

Configuratie: `serviceConnectionSettings`

Opties:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>serviceUrl</code></td><td>URL van Tableau-site.<p><i>Niet configureerbaar</i>.</p></td></tr><tr><td><code>proxyServer</code></td><td>Proxyserver en poort.<p><i>Configureerbaar</i></p></td></tr></tbody></table>

#### Voorbeeld

De client moet opnieuw worden opgestart om eventuele wijzigingen in het configuratiebestand door te voeren.

```
"serviceConnectionSettings" : {
	"serviceUrl" : "https://online.tableau.com",
	"proxyServer" : {
	"serverName" : "http://localhost",
	"serverPort" : 8888
	}
```

### connection

Configuratie: `connection`

Opties:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>connectTimeout</code></td><td>De wachttijd van de Bridge-client bij verbindingspogingen met Tableau Cloud.<p>De standaardwaarde: 1 minuut</p><p><i>Configureerbaar.</i></p></td></tr><tr><td><code>operationTimeout</code></td><td>De wachttijd van de Bridge-client voor elke API-aanroep naar de server (zoals VizPortal) nadat een verbinding tot stand is gebracht met Tableau Cloud.<p>De standaardwaarde: 15 minuten</p><p><i>Configureerbaar</i>.</p></td></tr><tr><td><code>maxAttemptsToRedirectHttpRequests</code></td><td>Een API-oproep naar een server kan van POD naar POD worden omgeleid.Dit aantal verwijst naar het maximumaantal omleidingen per API-aanroep naar de server.Standaardwaarde: 20<p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

#### Voorbeeld

```
"connection" : {
	"connectTimeout" : "00:01:00",
	"operationTimeout" : "00:15:00",
	"maxAttemptsToRedirectHttpRequests" : 20
	}
```

### dataSourceRefreshInstellingen

Configuratie: `dataSourceRefreshSettings`

Opties:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>shutdownTimeoutInSeconds</code></td><td><i>Niet configureerbaar</i>.</td></tr><tr><td><code>downloadDataSourcesInterval</code></td><td>Het tijdsinterval voor het tijdelijk downloaden van de namen van livedatabronnen en extractdatabronnen die aan de client zijn toegewezen voor verouderde Bridge-planningen.<p>De standaardwaarde: 30 minuten.<br></p><p><i>Configureerbaar</i>.<br></p></td></tr><tr><td><code>checkRefreshDataSourcesInterval</code></td><td>Het tijdsinterval voor de Bridge-client om databronnen te controleren die aan de client zijn toegewezen om vast te stellen of een vernieuwing nodig is voor verouderde Bridge-planningen.<p>Standaardwaarde: 5 seconden</p><p><i>Configureerbaar</i>.</p></td></tr><tr><td><code>extractRefreshTimeout</code></td><td>Dwingt een tijdslimiet af voor vernieuwingen die door de client worden uitgevoerd.De time-outlimiet is de langst toegestane tijd voor één extract om een vernieuwing te voltooien voordat deze wordt geannuleerd door de client.Als een extractvernieuwing wordt geannuleerd omdat de time-outlimiet is bereikt, ziet u een bericht in de client en wordt er een e-mailwaarschuwing naar de eigenaar van de databron verzonden.<p>Standaardwaarde:&nbsp;24 uur.</p><p>Voor virtuele verbindingen is de standaard time-outlimiet voor extractvernieuwing 2 uur en deze limiet wordt bepaald door Tableau Cloud. De tijdslimiet kan niet worden beheerd door de Bridge-client.</p><p><i>Configureerbaar</i>.</p></td></tr><tr><td><code>maxRemoteJobConcurrency</code></td><td>Geeft het maximumaantal gelijktijdige externe vernieuwingsjobs (PDS-extracten) op dat is toegestaan voor één client.<p>Standaardwaarde: 10</p><p>Minimum: 1</p><p>Maximum: 90</p><p><i>Configureerbaar</i>.</p><p>Deze instelling toepassen:</p><ol><li value="1"><p>Koppel de client los.</p></li><li value="2"><p>Koppel de client opnieuw en meld u aan.</p></li><li value="3"><p>Wijs de client toe aan een pool met een naam.</p></li></ol><p><b>Opmerking:</b> Windows-gebruikers dienen de Bridge-referenties handmatig uit Windows Secure Storage te wissen als de toepassing na het wijzigen van deze instelling ten onrechte een melding weergeeft voor een fout waarvoor een andere actie vereist is.</p></td></tr><tr><td><code>JSONLogForExtractRefresh</code></td><td>Wanneer deze optie op waar is ingesteld, genereert de client een extra logbestand in de JSON-indeling.In het logbestand worden de statistieken voor extractvernieuwingen vastgelegd, voor zowel verouderde als externe Bridge-vernieuwingen, met één regel per extract.<p>De indeling van het JSON-logbestand kan door <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> worden gelezen en kan worden gebruikt als databron voor het maken van live visualisaties.Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/examples_json.htm">JSON-bestand</a> voor meer informatie.</p><p>Een voorbeeld van het logbestand is: <code>
							ExtractRefreshMetrics_&lt;timestamp&gt;.json</code><br>Als u de waarde van deze configuratieoptie wilt wijzigen, moet u de Bridge-client opnieuw opstarten.</p><p>De configuratieopties voor <code>loggerSettings </code>zijn van toepassing op het JSON-logbestand.</p><p>Standaardwaarde: onwaar</p><p><i>Configureerbaar</i>.</p></td></tr><tr><td><code>dataSources</code></td><td>Is van toepassing op verouderde geplande Bridge-vernieuwingstaken.Kan niet door de gebruiker worden bewerkt.<br>Verschaft een lijst met toegewezen lokale bestandslocaties voor op bestanden gebaseerde databronnen.<p><i>Niet configureerbaar</i></p></td></tr></tbody></table>

#### Voorbeeld

Om misbruik van uittreksels of vernieuwingen te beheren, kunt u voor vernieuwingen die door een client worden uitgevoerd een tijdslimiet afdwingen met behulp van `extractRefreshTimeout`, ook wel een time-outlimiet genoemd.De time-outlimiet is de langst toegestane tijd voor één extract om een vernieuwing te voltooien voordat deze wordt geannuleerd door de client.

**Opmerking**: Voor extracten van virtuele verbindingen is de standaardwaarde voor `extractRefreshTimeout` 2 uur. Deze waarde kan niet worden beheerd door de Bridge-client.Als alternatief kunt u de virtuele verbinding aanpassen, zodat deze binnen het standaardvenster van 2 uur wordt vernieuwd. U kunt ook overschakelen naar een gepubliceerde databron.

Standaard is de time-outlimiet voor een client ingesteld op 24 uur.U kunt de time-outlimiet voor een client wijzigen via het Bridge-configuratiebestand.Als een extractvernieuwing wordt geannuleerd omdat de time-outlimiet is bereikt, ziet u een bericht in de client en wordt er een e-mailwaarschuwing naar de eigenaar van de databron verzonden.

De client moet opnieuw worden opgestart om eventuele wijzigingen in het configuratiebestand door te voeren.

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

Configuratie: `loggerSettings`

Opties:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>maxLogFileSizeInMB</code></td><td>Maximale grootte van de logbestanden, uitgedrukt in MB.Wanneer een logbestand de maximale bestandsgrootte overschrijdt, wordt er een nieuw logbestand gemaakt.<p>Standaardwaarde: 25 MB.</p><p><i>Configureerbaar</i>.</p></td></tr><tr><td><code>maxBackupLogFileCount</code></td><td>Maximumaantal toegestane Bridge-logbestanden.Wanneer het aantal logbestanden de limiet overschrijdt, wordt het oudste logbestand verwijderd.<p>De standaardwaarde is 40.<br></p><p><i>Configureerbaar</i>.<br></p></td></tr><tr><td><code>remoteRequestLogFileLifeSpan</code></td><td>Voor elke Bridge-vernieuwingsjob die naar de client wordt verzonden, wordt een nieuwe set logbestanden gemaakt:<p><code>tabbridgeclijob_&lt;process_id, and if the data source is JDBC-based: fjprotocolserver_&lt;process_id&gt;, and stdout_jprotocolserver_&lt;process_id&gt;</code>.</p><p>Standaard bedraagt de maximale tijd dat de logbestanden in de map Logboekbestanden blijven staan voordat ze worden verwijderd acht uur als het aantal logbestanden groter is dan <code>maxBackupLogFileCount</code>.Anders blijven deze logbestanden voor onbepaalde tijd bestaan zolang het aantal logbestanden kleiner is dan of gelijk is aan <code>maxBackupLogFileCount</code>.</p><p><code>&lt;process_id&gt;</code> vertegenwoordigt de Windows-proces-ID.</p><p>Standaardwaarde:&nbsp;8 uur</p><p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

#### Voorbeeld

De client neemt activiteiten standaard op in een logboek.U kunt deze logboeken gebruiken om vernieuwingen te monitoren, problemen met Bridge op te lossen of om een probleem op te lossen als de Tableau-ondersteuning u om de logboeken vraagt.

In het bestand TabBridgeClientConfiguration.txt kunt u de grootte van Bridge-logbestanden beheren of logbestanden langer laten bewaren voordat ze worden verwijderd.

Let op: Logbestanden met de naam tabprotosrv\* verschillen van andere Bridge-logbestanden.De maximale grootte is 1 MB en het maximumaantal toegestane logbestanden is 8192.Deze waarden kunnen bovendien niet worden geconfigureerd.

```
"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
	"maxBackupLogFileCount" : 40,
	"remoteRequestLogFileLifeSpan" : "00:00:00"
}
```

### dataSyncRestartInterval

Configuratie: `dataSyncRestartInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Hiermee stelt u het interval voor opnieuw starten van de datasynchronisatie in.</p><p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

### internetConnectionMonitorInterval

Configuratie: `internetConnectionMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Interval waarmee Bridge internet pingt om te bepalen of er sprake is van een geldige verbinding.</p><p>Standaardwaarde: 30 seconden</p><p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

### secureStorageMonitorInterval

Configuratie: `secureStorageMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Interval waarmee Bridge veilige opslag bepaalt.<p><i>Niet configureerbaar</i>.</p></td></tr></tbody></table>

#### cleanUpTempDirOnStartUp

Configuratie: `cleanUpTempDirOnStartUp`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Bepaalt of de tijdelijke bestanden moeten worden verwijderd wanneer de Bridge-client wordt gestart.</p><p>Standaardwaarde: waar</p><p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

#### JSONLogForLiveQuery

Configuratie: `JSONLogForLiveQuery`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Wanneer deze optie op waar is ingesteld, genereert de client een extra logbestand in de JSON-indeling.In het logboek worden de statistieken van live query-aanvragen vastgelegd, met één regel per extract<p>De indeling van het JSON-logbestand kan door <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> worden gelezen en kan worden gebruikt als databron voor het maken van live visualisaties.Zie JSON-bestand voor meer informatie.</p><p>Als u de waarde van deze configuratieoptie wilt wijzigen, moet u de Bridge-client opnieuw opstarten.</p><p>Standaardwaarde: waar</p><p><i>Configureerbaar</i>.</p></td></tr></tbody></table>

#### Voorbeeld

```
"dataSyncRestartInterval" : "24:00:00",
"internetConnectionMonitorInterval" : "00:00:30",
"secureStorageMonitorInterval" : "00:00:30",
"cleanUpTempDirOnStartUp" : true,,
"JSONLogForLiveQuery" : true
}
```

## Bestand met standaardconfiguratie

Klik op het pictogram **Kopiëren naar klembord** in de rechterbovenhoek om het bestand met de standaardconfiguratie te kopiëren.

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

## Andere artikelen in deze sectie