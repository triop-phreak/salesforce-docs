---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41d7c3a58b0aaac049973c3d577900aa2b77c375774d2d1f0186e9f09030eda0
title: Tableau Server-Funktion „Suchen und Durchsuchen“
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_search-n-browse.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_search-n-browse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1aa262d6a110d7afbb9307cb9088f18a166debccaa342dad4917f0a2968ba89b
description: Understand the retired Tableau Server Search and Browse process.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Funktion „Suchen und Durchsuchen“

**Hinweis:** Mit Version 2023.3 wird „Suchen und Durchsuchen“ eingestellt (nicht mehr installiert). Sie wird durch den [Indizierungs- und Suchserver](https://help.tableau.com/current/server-linux/de-de/server_process_index-and-search.htm) ersetzt.  
  
Ab Version 2022.3 ist die Funktion „Suchen und Durchsuchen“ veraltet (zwar installiert, aber von Tableau Server nicht mehr verwendet). Wenn Sie Tableau Server Version 2022.3 oder 2023.1 ausführen, _sollten Sie für jede Installation nicht mehr als eine Instanz von "Suchen und Durchsuchen" konfigurieren_. Die Konfiguration mehrerer Instanzen kann in seltenen Fällen zu Stabilitätsproblemen führen.

Der "Suchen & Durchsuchen"-Prozess, der auf Apache SOLR basiert (in Tableau Server\-Versionen-2020.4 und früher) und der auch als Suchserver bezeichnet wird, verarbeitet schnelle Such-, Filter-, Abfrage- und Anzeigevorgänge von Inhaltsmetadaten in Ihrer Tableau Server\-Site. Konfigurieren Sie den Prozess auf mehreren Knoten, um hohe Verfügbarkeit für den Dienst "Suchen und durchsuchen" zu konfigurieren. Ab Tableau Server Version 2021.1 wird die Funktionalität des Such- und Browse-Prozesses durch den Content Exploration Service erweitert. Weitere Informationen finden Sie unter [Neuer Server Content Exploration-Service](https://help.tableau.com/current/server-linux/de-de/server_process_content-exploration.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Search &amp; Browse</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Search &amp; Browse-Prozesses ist auf der Seite „Status“ sichtbar. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Search &amp; Browse-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>searchserver</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

Was geschieht, wenn ein Dienst "Suchen und durchsuchen“ fehlschlägt? Benutzer können sich weiterhin bei Tableau Server anmelden, der Inhalt der Arbeitsmappe scheint jedoch nicht vorhanden zu sein. Der Inhalt fehlt in Wirklichkeit nicht. Stattdessen wird der Inhalt nicht in den Suchergebnissen zurückgegeben, sondern nur nach einem Neustart des Dienstes "Suchen und durchsuchen"

Falls mehrere Dienste "Suchen und durchsuchen" konfiguriert sind und auf mehreren Knoten ausgeführt werden, wenn der Fehler auftritt, werden an einen fehlgeschlagenen Dienst "Suchen und durchsuchen" gesendete Anforderungen ebenfalls fehlschlagen. Nachfolgende Anforderungen werden jedoch zu den funktionierenden Diensten "Suchen und durchsuchen“ weitergeleitet. Jeder Dienst "Suchen und durchsuchen" indiziert alle Knoten im Cluster. Wenn alle Dienste "Suchen und durchsuchen" außer einem fehlschlagen, werden also die Ergebnisse weiterhin über alle Knoten hinweg zurückgegeben.

## Anpassung des Search & Browse-Prozesses

Es gibt mehrere Möglichkeiten, wie Sie die Funktionsweise des Search & Browse-Prozesses in Tableau Server ändern können. In den meisten Fällen sollten Sie nichts ändern müssen, aber hier sind einige Konfigurationsänderungen, die Sie vornehmen können.

### Search & Browse des maximalen Heap-Speichers

Sie können die Search & Browse-Optionen mit dem `searchserver.javamemopts`\-Konfigurationsschlüssel konfigurieren. Die wichtigste Einstellung, die Sie konfigurieren können, ist die Einstellung, die steuert, wie groß der maximale Heap-Speicher sein soll, und die durch die `-Xmx`\-Option angegeben wird. Standardmäßig wird dies von Tableau festgelegt, basierend auf dem verfügbaren physischen Speicher für den Serverknoten, auf dem der Search & Browse-Dienst ausgeführt wird. Der Wert sollte auf der Grundlage des verfügbaren physischen Speichers und der Speicherauslastung so hoch wie möglich eingestellt werden, jedoch nicht höher als 24 GB.

Wenn Sie die maximale Heap-Speichermenge ändern, müssen Sie alle anderen Dienste auf dem System berücksichtigen. Wenn auf dem Computer, auf dem Tableau Server ausgeführt wird, nicht mehr ausreichend Arbeitsspeicher zur Verfügung steht, sollten Sie erwägen, mehr Arbeitsspeicher hinzuzufügen oder die Topologie auf dem Computer herabzuskalieren. Wenn Sie Search & Browse auf einem Knoten mit wenigen anderen Prozessen oder mit einer großen Menge an physischem Speicher ausführen, können Sie die vom Suchdienst verwendete Menge erhöhen. Wenn Sie Search & Browse auf einem Knoten mit mehr als der Standardanzahl von Prozessen ausführen, sollten Sie die maximale Heap-Speicherzuweisung verringern, um zu vermeiden, dass der Dienst versucht, mehr Arbeitsspeicher zu verwenden, als verfügbar ist.

#### Standardmäßige maximale Heap-Speicherzuweisungen

Die folgende Tabelle zeigt die _Standardmenge_ an Heap-Speicher, den Tableau Search & Browse auf einem Serverknoten auf Basis des verfügbaren Speichers zuweist:

| Systemspeicher | SOLR-Heap-Speicher |
| --- | --- |
| <= 16 GB | 1 GB |
| <= 32 GB | 2 GB |
| <= 64 GB | 4 GB |
| <= 128 GB | 8 GB |
| \> 128 GB | 16 GB |

Um den Wert des maximalen Heap-Speichers zu ändern, legen Sie den `-Xmx`\-Wert von `searchserver.javamemopts` unter Verwendung des `tsm configuration set`\-Befehls fest.

Zuerst erhalten Sie die aktuellen Werte:

**C:\\WINDOWS\\system32>**tsm configuration get -k searchserver.javamemopts
-Xmx512m -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData

Ändern Sie als Nächstes den Wert der `-Xmx`\-Option. Schließen Sie alle anderen Optionen ein, ändern Sie diese jedoch nicht:

tsm configuration set -k searchserver.javamemopts -v "**\-Xmx8g** -Xms512m -XX:+ExitOnOutOfMemoryError -XX:-UsePerfData"

Weitere Informationen zum `searchserver.javamemopts`\-Konfigurationsschlüssel finden Sie unter [searchserver.javamemopts](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#searchserver_javamemopts).

### Zeitüberschreitungen bei Clientsitzungen

Sie können konfigurieren, wie lange Search & Browse-Clients warten sollen, um eine Verbindung zum Search & Browse-Server und zum Koordinationsdienst (Zookeeper) herzustellen. Beide Zeitüberschreitungswerte sind auf einen relativ hohen Wert festgelegt, aber wenn beim Durchsuchen von Serverinhalten Probleme auftreten und Vizportal- und Hintergrundprotokolle Zeitüberschreitungen bei der Verbindungsherstellung mit SOLR auslösen, sollten Sie diese Einstellungen erhöhen. Wenn dies keine Auswirkungen hat, kann es sein, dass Ihnen auf dem Tableau Server-Computer nur begrenzte Ressourcen zur Verfügung stehen.

searchserver.connection\_timeout\_milliseconds

searchserver.zookeeper\_session\_timeout\_milliseconds

Zum Ändern der Werte verwenden Sie den Befehl `tsm configuration set`:

tsm configuration set -k searchserver.connection\_timeout\_milliseconds -v 

Weitere Informationen zum `searchserver.connection_timeout_milliseconds`\-Konfigurationsschlüssel finden Sie unter [searchserver.connection\_timeout\_milliseconds](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#searchserver_cx_timeout_ms).

### Zeitüberschreitung beim Start der Zookeeper-Verbindung für die Zustandsprüfung

Beim Start von Tableau Server ist die Ressourcenauslastung hoch, insbesondere bei der CPU-Auslastung. Wenn Search & Browse keine Verbindung zum Koordinationsdienst (Zookeeper) herstellt, kann es nicht gestartet werden. Um dies zu berücksichtigen, führt Tableau Server eine Zustandsprüfung des Koordinationsdienstes durch, bevor Search & Browse gestartet wird.

Wenn Ihr Tableau Server-Computer besonders stark ausgelastet ist oder Search & Browse nicht gestartet werden kann, erhöhen Sie diesen Zeitüberschreitungswert.

Es wird ein Fehler in die Datei "control-searchserver.log" geschrieben, wenn diese Zustandsprüfung fehlschlägt: `Failed zookeeper health check. Refusing to start SOLR.`

Um die Zeit zu verlängern, die Tableau Server auf eine erfolgreiche Zustandsprüfung wartet, legen Sie den Wert von `searchserver.startup.zookeeper_healthcheck_timeout_ms` mit dem `tsm configuration set`\-Befehl fest.

tsm configuration set -k searchserver.startup.zookeeper\_healthcheck\_timeout\_ms -v <nnnnnn>

Weitere Informationen zum `searchserver.startup.zookeeper_healthcheck_timeout_ms`\-Konfigurationsschlüssel finden Sie unter [searchserver.startup.zookeeper\_healthcheck\_timeout\_ms](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#searchserver_zk_healthchk).