---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c48ee4f366704caa04db51fdad8b90d38759f64d4a3d0b154135e4efd279680
title: Ändern der Bridge-Clienteinstellungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_sync_change_computer_site.md
canonical_url: https://help.tableau.com/current/online/de-de/to_sync_change_computer_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 181fa7181d9193a15e88c7143ec29d4eac12e85dcc9cbe92a842cee82aa75341
description: Change Tableau Bridge client settings using the configuration file.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Ändern der Bridge-Clienteinstellungen

Es gibt mehrere Bridge-Clienteinstellungen, die der Site-Administrator konfigurieren kann, um die Funktionsweise eines Clients zu ändern.

## Windows-Client

Für Windows-Clients ist der Standardspeicherort der Konfigurationsdatei `C:\Users\jsmith\Documents\My Tableau Bridge Repository\Configuration\TabBridgeClientConfiguration.txt`.Der Client muss neu gestartet werden, damit die an der Konfigurationsdatei vorgenommenen Änderungen wirksam werden.

## Bridge für Linux für Container

Die Datei `TabBridgeClientConfiguration.txt` wird mit Standardkonfigurationen generiert, wenn Sie den Bridge-Client zum ersten Mal ausführen.

Um Änderungen an den Konfigurationseinstellungen vorzunehmen, bearbeiten Sie die Datei `TabBridgeClientConfiguration.txt` und erstellen Sie einen neuen Docker-Container mit der aktualisierten Datei.Weitere Informationen zum Erstellen und Aktualisieren eines Containers finden Sie unter [Containerisieren einer Anwendung](https://docs.docker.com/get-started/02_our_app/).

## Bridge-Legacy-Zeitpläne

In einigen Fällen kann ein Datenquellenbesitzer für einige der in diesem Thema beschriebenen Aufgaben verantwortlich sein, wenn er seinen eigenen Client für die Ausführung von Bridge-Legacy-Zeiplänen verwendet.

## Bridge-Client-Einstellungen

### serviceConnectionSettings

Konfiguration: `serviceConnectionSettings`

Optionen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>serviceUrl</code></td><td>Tableau-Site-URL.<p><i>Nicht konfigurierbar</i>.</p></td></tr><tr><td><code>proxyServer</code></td><td>Proxyserver und -port.<p><i>Konfigurierbar</i></p></td></tr></tbody></table>

#### Beispiel

Der Client muss neu gestartet werden, damit die an der Konfigurationsdatei vorgenommenen Änderungen wirksam werden.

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

Optionen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>connectTimeout</code></td><td>Die Wartezeit des Bridge-Clients beim Versuch, eine Verbindung zu Tableau Cloud herzustellen.<p>Standardwert: 1&nbsp;Minute</p><p><i>Konfigurierbar.</i></p></td></tr><tr><td><code>operationTimeout</code></td><td>Die Wartezeit des Bridge-Clients für jeden Server-API-Aufruf (z.&nbsp;B. VizPortal) nach erfolgreicher Verbindung mit Tableau Cloud.<p>Standardwert: 15&nbsp;Minuten</p><p><i>Konfigurierbar</i>.</p></td></tr><tr><td><code>maxAttemptsToRedirectHttpRequests</code></td><td>Ein API-Aufruf an einen Server kann von POD zu POD umgeleitet werden.Diese Zahl gibt die maximale Anzahl von Umleitungen pro Server-API-Aufruf an.Standardwert:&nbsp;20<p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

#### Beispiel

```
"connection" : {
	"connectTimeout" : "00:01:00",
	"operationTimeout" : "00:15:00",
	"maxAttemptsToRedirectHttpRequests" : 20
	}
```

### dataSourceRefreshSettings

Konfiguration: `dataSourceRefreshSettings`

Optionen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>shutdownTimeoutInSeconds</code></td><td><i>Nicht konfigurierbar</i>.</td></tr><tr><td><code>downloadDataSourcesInterval</code></td><td>Das Zeitintervall für das temporäre Herunterladen der Namen von Live-Datenquellen und Extraktdatenquellen, die dem Client für Brindge-Legacy-Zeitpläne zugewiesen sind.<p>Standardwert: 30&nbsp;Minuten.<br></p><p><i>Konfigurierbar</i>.<br></p></td></tr><tr><td><code>checkRefreshDataSourcesInterval</code></td><td>Das Zeitintervall, in dem der Bridge-Client die dem Client zugewiesenen Datenquellen überprüft, um festzustellen, ob eine Aktualisierung für Bridge-Legacy-Zeitpläne erforderlich ist.<p>Standardwert: 5 Sekunden</p><p><i>Konfigurierbar</i>.</p></td></tr><tr><td><code>extractRefreshTimeout</code></td><td>Erzwingt ein Zeitlimit für vom Client durchgeführte Aktualisierungen.Das Zeitüberschreitungslimit ist die längste verfügbare Zeit für einen einzelnen Extrakt, um eine Aktualisierung abzuschließen, bevor sie vom Client abgebrochen wird.Wenn eine Extraktaktualisierung wegen Erreichen der Zeitüberschreitung abgebrochen wird, wird Ihnen im Client eine Meldung angezeigt, und es wird eine E-Mail-Benachrichtigung an den Eigentümer der Datenquelle gesendet.<p>Standardwert: 24 Stunden.</p><p>Für virtuelle Verbindungen beträgt das standardmäßige Zeitüberschreitungslimit für eine Extraktaktualisierung 2&nbsp;Stunden und wird von Tableau Cloud gesteuert. Vom Bridge-Client kann dieses Zeitlimit nicht gesteuert werden.</p><p><i>Konfigurierbar</i>.</p></td></tr><tr><td><code>maxRemoteJobConcurrency</code></td><td>Gibt die maximale Anzahl gleichzeitiger Remote-Aktualisierungsaufträge (PDS-Extrakte) an, die für einen einzelnen Client zulässig sind.<p>Standardwert:&nbsp;10</p><p>Minimum:&nbsp;1</p><p>Maximum:&nbsp;90</p><p><i>Konfigurierbar</i>.</p><p>So wenden Sie diese Einstellung an:</p><ol><li value="1"><p>Heben Sie die Verknüpfung des Clients auf.</p></li><li value="2"><p>Verknüpfen Sie den Client erneut, und melden Sie sich an.</p></li><li value="3"><p>Weisen Sie den Client einem benannten Pool zu.</p></li></ol><p><b>Hinweis:</b> Für Windows-Benutzer: Wenn die Anwendung nach dem Ändern dieser Einstellung fälschlicherweise einen Fehler meldet, der eine andere Aktion verlangt, löschen Sie die Bridge-Anmeldeinformationen manuell aus dem sicheren Windows-Speicher.</p></td></tr><tr><td><code>JSONLogForExtractRefresh</code></td><td>Wenn der Wert auf „true“ gesetzt ist, generiert der Client eine zusätzliche Protokolldatei im JSON-Format.Das Protokoll erfasst die Metriken der Extraktaktualisierungen sowohl für Bridge-Legacy- als auch Remote-Aktualisierungen mit einer Zeile pro Extrakt.<p>Das Format der JSON-Protokolldatei ist mit <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> lesbar und kann als Datenquelle zum Erstellen von Live-Visualisierungen verwendet werden.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/pro/desktop/de-de/examples_json.htm">JSON-Datei</a>.</p><p>Ein Beispiel für die Protokolldatei ist: <code>
							ExtractRefreshMetrics_&lt;timestamp&gt;.json</code><br>Zum Ändern des Werts dieser Konfigurationsoption ist ein Neustart des Bridge-Clients erforderlich.</p><p>Die <code>loggerSettings</code>-Konfigurationsoptionen gelten für die JSON-Protokolldatei.</p><p>Standardwert: false</p><p><i>Konfigurierbar</i>.</p></td></tr><tr><td><code>dataSources</code></td><td>Gilt für Bridge-Legacy-Zeitplan-Aktualisierungsaufträge.Nicht vom Benutzer bearbeitbar.<br>Stellt eine Liste zugeordneter lokaler Dateispeicherorte für dateibasierte Datenquellen bereit.<p><i>Nicht konfigurierbar</i></p></td></tr></tbody></table>

#### Beispiel

Um den missbräuchliche Nutzung von Extrakten oder Aktualisierungen zu verhindern, können Sie mithilfe von `extractRefreshTimeout` ein Zeitlimit für Extrakte und Aktualisierungen erzwingen, die von einem Client durchgeführt werden.Das Zeitüberschreitungslimit ist die längste verfügbare Zeit für einen einzelnen Extrakt, um eine Aktualisierung abzuschließen, bevor sie vom Client abgebrochen wird.

**Hinweis**: Für Extrakte von virtuellen Verbindungen beträgt der Standardwert für `extractRefreshTimeout` 2 Stunden, was vom Bridge-Client auch nicht gesteuert werden kann.Alternativ können Sie die virtuelle Verbindung so ändern, dass sie innerhalb des standardmäßigen 2-Stunden-Fensters aktualisiert wird, oder zu einer veröffentlichten Datenquelle wechseln.

Standardmäßig beträgt das Zeitüberschreitungslimit für einen Client 24 Stunden.Sie können das Zeitüberschreitungslimit für einen Client über die Bridge-Konfigurationsdatei ändern.Wenn eine Extraktaktualisierung wegen Erreichen der Zeitüberschreitung abgebrochen wird, wird Ihnen im Client eine Meldung angezeigt, und es wird eine E-Mail-Benachrichtigung an den Eigentümer der Datenquelle gesendet.

Der Client muss neu gestartet werden, damit die an der Konfigurationsdatei vorgenommenen Änderungen wirksam werden.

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

Optionen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"><col></colgroup><tbody><tr><td><code>maxLogFileSizeInMB</code></td><td>Maximale Größe der Protokolldateien in MB.Wenn eine Protokolldatei diese Größe überschreitet, wird eine neue Protokolldatei erstellt.<p>Standardwert: 25&nbsp;MB.</p><p><i>Konfigurierbar</i>.</p></td></tr><tr><td><code>maxBackupLogFileCount</code></td><td>Maximale Anzahl der zulässigen Bridge-Protokolldateien.Wenn die Anzahl der Protokolldateien diesen Grenzwert überschreitet, wird die älteste Protokolldatei gelöscht.<p>Standard ist 40.<br></p><p><i>Konfigurierbar</i>.<br></p></td></tr><tr><td><code>remoteRequestLogFileLifeSpan</code></td><td>Für jeden Bridge-Aktualisierungsauftrag, der an den Client gesendet wird, wird ein neuer Satz von Protokolldateien erstellt:<p><code>tabbridgeclijob_&lt;process_id, and if the data source is JDBC-based: fjprotocolserver_&lt;process_id&gt;, and stdout_jprotocolserver_&lt;process_id&gt;</code>.</p><p>Wenn die Anzahl der Protokolldateien <code>maxBackupLogFileCount</code> überschreitet, bleiben die Protokolldateien standardmäßig für maximal 8&nbsp;Stunden im „Logs“-Ordner aufbewahrt, bevor sie gelöscht werden.Andernfalls bleiben diese Protokolldateien auf unbestimmte Zeit erhalten, solange die Anzahl der Protokolldateien kleiner oder gleich <code>maxBackupLogFileCount</code> ist.</p><p><code>&lt;process_id&gt;</code> stellt die Windows-Prozess-ID dar.</p><p>Standardwert: 8 Stunden</p><p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

#### Beispiel

Der Client erstellt im Rahmen des normalen Betriebs Protokolle zu Aktivitäten.Sie können diese Protokolle verwenden, um Aktualisierungen zu überwachen, Probleme mit Bridge zu beheben oder um Protokolle für die Lösung eines Problems an den Tableau-Support zu übermitteln.

In der Datei "TabBridgeClientConfiguration.txt" können Sie die Größe der Bridge-Protokolldateien verwalten oder die Zeitdauer erhöhen, nach deren Ablauf Protokolldateien gelöscht werden.

Hinweis: Protokolldateien mit dem Namen „tabprotosrv\*“ unterscheiden sich von anderen Bridge-Protokolldateien.Die maximale Größe beträgt 1 MB und die maximale Anzahl der zulässigen Protokolldateien 8.192.Diese Werte sind ebenfalls nicht konfigurierbar.

```
"loggerSettings" : {
	"maxLogFileSizeInMB" : 25,
	"maxBackupLogFileCount" : 40,
	"remoteRequestLogFileLifeSpan" : "00:00:00"
}
```

### dataSyncRestartInterval

Konfiguration: `dataSyncRestartInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Legt das Neustartintervall der Datensynchronisierung fest.</p><p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

### internetConnectionMonitorInterval

Konfiguration: `internetConnectionMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Intervall, in dem Bridge mithilfe von Ping-Befehlen überprüft, ob eine gültige Verbindung besteht.</p><p>Standardwert: 30&nbsp;Sekunden</p><p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

### secureStorageMonitorInterval

Konfiguration: `secureStorageMonitorInterval`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Intervall für Bridge zum Bestimmen einer sicheren Speichermöglichkeit.<p><i>Nicht konfigurierbar</i>.</p></td></tr></tbody></table>

#### cleanUpTempDirOnStartUp

Konfiguration: `cleanUpTempDirOnStartUp`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td><p>Legt fest, ob die temporären Dateien entfernt werden sollen, wenn der Bridge-Client gestartet wird.</p><p>Standardwert: „true“</p><p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

#### JSONLogForLiveQuery

Konfiguration: `JSONLogForLiveQuery`

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 210px;"></colgroup><tbody><tr><td>Wenn der Wert auf „true“ gesetzt ist, generiert der Client eine zusätzliche Protokolldatei im JSON-Format.Das Protokoll erfasst die Metriken einer Live-Abfrageanforderung mit einer Zeile pro Extrakt.<p>Das Format der JSON-Protokolldatei ist mit <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> lesbar und kann als Datenquelle zum Erstellen von Live-Visualisierungen verwendet werden.Weitere Informationen finden Sie unter „JSON-Datei“.</p><p>Zum Ändern des Werts dieser Konfigurationsoption ist ein Neustart des Bridge-Clients erforderlich.</p><p>Standardwert: „true“</p><p><i>Konfigurierbar</i>.</p></td></tr></tbody></table>

#### Beispiel

```
"dataSyncRestartInterval" : "24:00:00",
"internetConnectionMonitorInterval" : "00:00:30",
"secureStorageMonitorInterval" : "00:00:30",
"cleanUpTempDirOnStartUp" : true,,
"JSONLogForLiveQuery" : true
}
```

## Standardkonfigurationsdatei

Um die Standardkonfigurationsdatei zu kopieren, klicken Sie auf das Symbol **In Zwischenablage kopieren** in der oberen rechten Ecke.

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

## Andere Artikel in diesem Abschnitt