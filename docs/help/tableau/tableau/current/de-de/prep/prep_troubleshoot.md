---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd34e227a2a0401e1cea37f9c4acc5ee324462364e56755cfa21211fa240d773
title: Fehlerbehebung für Tableau Prep Builder
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a56739d8212c86909a88131c7a5e82f1c7a4fbe3fc774b85abf1866dc2fe7668
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Zum Hauptinhalt springen](#main-content)

# Fehlerbehebung für Tableau Prep Builder

In diesem Artikel werden mögliche Probleme bei der Verwendung von Tableau Prep Builder und entsprechende Lösungsvorschläge aufgelistet.

Bei der Fehlerbehebung Ihres Schemas – ob selbstständig oder beim Kontakt mit dem Support – müssen Sie in der Regel die Protokolldateien und Absturzabbilddateien für die Analyse sammeln sowie die Schritte zum Reproduzieren des Fehlers dokumentieren. Die Angabe der genauen Schritte, die Sie vor dem Auftreten des Fehlers durchgeführt haben, sowie die Bereitstellung der Schemadatei ist die beste Möglichkeit, dem Entwickler oder Supportteam bei der Diagnose des Problems zu helfen.

## Sammeln von Protokoll- und Absturzabbilddateien

Die Tableau Prep-Protokolldateien werden im Ordner „My Tableau Prep Repository“ gespeichert. Standardmäßig ist der Speicherort:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

Um das Problem richtig diagnostizieren zu können, müssen Sie alle Protokolldateien sammeln. Wenn Sie Tableau Prep Builder ausführen, befinden sich alle im Ordner „My Tableau Prep Repository/Logs“. Wenn Sie Tableau Prep über die Befehlszeile ausführen, sammeln Sie auch die Protokolldateien von „My Tableau Prep Repository/Command Line Repository/Logs.

Die folgende Tabelle enthält eine Beschreibung der erstellten Protokolldateien.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Name der Protokolldatei</th><th>Prozess, durch den die Protokolldatei erstellt wird</th><th>Beschreibung</th></tr><tr><td>app.log</td><td>Tableau Prep.exe</td><td>Protokolldatei der Benutzeroberfläche. Sie wird durch den JavaScript-Code erzeugt, der im Electron-Prozess ausgeführt wird.</td></tr><tr><td>backendProcessManager.log</td><td>Tableau Prep.exe</td><td>Sie wird durch den JavaScript-Code erzeugt, der den Java-Prozess startet und überwacht.</td></tr><tr><td><p>preprestapi.log</p></td><td><p>Java.exe</p></td><td><p>Dies ist die vom Java-Code erzeugte Protokolldatei. Protokolleinträge zur REST-API-Nutzung, zur Kompilierung, zur Cache-Verwaltung und zum Starten und Herunterfahren des tabminerva-Prozesses (früher prepservice) sollten hier zu finden sein.</p></td></tr><tr><td>log.txt</td><td><p>prepservice.exe</p><p>tabminerva.exe</p></td><td><p>Dieses Protokoll wird vom C++ Code erzeugt.</p><p>Dieses Protokoll umfasst alle Interaktionen mit dem gemeinsam genutzten Technologie-Stack von Tableau, einschließlich Verbindungen zu Datenbanken, Abfragen, Ausführung, externes Caching, Abfrage-Pipeline, Protokolle und mehr.</p></td></tr><tr><td>tdeserver.txt</td><td>tdeserver64.exe</td><td><p>Dies ist die Protokolldatei, die von der alten Tableau Data Engine erstellt wurde. Tableau Prep verwendet weiterhin die Tableau Data Engine.</p></td></tr><tr><td>tabprotosrv.txt</td><td>tabprotosrv.exe</td><td><p>Das Protokoll des Protokollservers. Alle Vorgänge, bei denen ein gehosteter Datenbanktreiber verwendet wird, erzeugen Protokolleinträge in dieser Datei.</p></td></tr><tr><td>hyperd.log</td><td>hyperd.exe</td><td><p>Das Hyper-Protokoll. Hier finden Sie Abfragen und Fehler bei Abfragen.</p></td></tr></tbody></table>

### Aktivieren der Abfrageprotokollierung

Ab Tableau Prep Builder Version 2026.2 können Sie die Einstellung Abfrageprotokollierung aktivieren im Menü Hilfe > Einstellungen und Leistung aktivieren, ohne die Anwendung neu starten zu müssen. Wenn diese Einstellung aktiviert ist, wird für jede Abfrage, die Tableau Prep Builder ausführt, eine XML-Abfragedatei generiert. Dies kann bei der Fehleranalyse Ihres Schemas hilfreich sein. Die Protokolle werden erzeugt und im Abfrageordner gespeichert.

![Hilfemenü in Tableau Prep mit den Menüoptionen in „Einstellungen und Leistung“.](/tableau/current/de-de/prep/de-de/Img/prep_enable_query_logging.png)

Diese Abfrageprotokolle befinden sich in den folgenden Verzeichnissen:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### Ausführen von LogShark

LogShark ist ein kostenloses Open Source-Dienstprogramm für die Befehlszeile, mit dem Sie Informationen aus Prep-Protokolldateien extrahieren können, um Fehler zu beheben und Einblicke in Fehler und Nutzung zu gewinnen. Mit dem LogShark-Plug-in `Prep.twbx` können Sie Arbeitsmappen mit einem Fehler- und Schema-Dashboard generieren, das Ihnen beim Analysieren und Visualisieren von Problemen in Prep hilft.

Informationen über das Installieren und Ausführen von LogShark finden Sie unter [Get your Computer Set Up for LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc) (So richten Sie Ihren Computer für LogShark ein).

### Erstellen von Absturzabbilddateien

Sammeln Sie zusätzlich zu den Protokolldateien auch die Absturzabbilddateien. Alles, was nicht in den Protokolldateien enthalten ist, könnte hier detailliert aufgeführt sein. Dies hilft Ihnen bei der Fehlerbehebung beim Anwendungsstart, bei Ausnahmen oder bei Problemen bei der Abfrage von .hyper-Dateien.

Absturzabbilddateien sollten für die folgenden Prozesse erstellt werden.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Prozess</th><th>Beschreibung</th></tr><tr><td>tabminerva.exe (vorher prepservice.exe)</td><td>Dies ist der native Prozess, der den Rest der Tableau Prep-Geschäftslogik hostet. Dieser Prozess beinhaltet auch die gemeinsam genutzte native Tableau-Technologie, einschließlich Datenbank-Connectoren.</td></tr><tr><td>hyperd.exe</td><td>Dies ist der Hyper-Datenbankprozess. Jedes Mal, wenn eine Abfrage fehlschlägt. Absturzabbilder von Hyper können nützlich sein, wenn ein Fehler auftritt, da viele Tableau Prep-Aktionen Hyper-Abfragen beinhalten.</td></tr></tbody></table>

Gehen Sie zum Erstellen von Absturzabbilddateien je nach Betriebssystem wie folgt vor.

#### Windows

1. Öffnen Sie den Task-Manager.
2. Klicken Sie mit der rechten Maustaste auf die Spaltenüberschrift und wählen Sie Prozessname (Process name) und Befehlszeile (Command line) aus. Dadurch werden die verschiedenen Prozesse angezeigt, und Sie können den Prozess auswählen, den Sie zum Erstellen einer Absturzabbilddatei verwenden möchten.
3. Klicken Sie mit der rechten Maustaste auf den Prozess tabminerva.exe (zuvor prepservice.exe).
4. Wählen Sie „Speicherabbilddatei erstellen“ (Create dump file) aus.
    
    Daraufhin wird ein Dialogfeld geöffnet, in dem der Speicherort der Absturzabbilddatei auf Ihrem System angezeigt wird.

#### MacOS

Unter MacOS gibt es zwei Arten von Diagnosedateien, die für die Fehlerbehebung in Tableau Prep nützlich sind:

- Absturzbericht – Zeichnet den Aufruf-Stack zum Zeitpunkt des Absturzes auf, ähnlich wie bei einem Stack-Trace.
- Core-Datei – ein vollständiger Snapshot des Prozess-Speichers zum Zeitpunkt des Absturzes.

In beiden Fällen muss der Tableau Prep-Prozess beendet werden. Nach der Erfassung dieser Dateien müssen Sie Tableau Prep neu starten.

**Voraussetzung**: Für die Sammlung der Core-Dateien ist Administratorzugriff erforderlich.

**Schritt 1**: Erstellen Sie einen Absturzbericht

1. Öffnen Sie das Terminal.
2. Führen Sie den folgenden Befehl aus: `pgrep tabminerva | xargs kill -SEGV`
    
    Dadurch wird der tabminerva.exe Prozess beendet. Ein Segmentierungsfehler-Signal wird gesendet, durch das MacOS automatisch einen Absturzbericht generiert.
3. Den gespeicherten Absturzbericht finden Sie unter: `~/Library/Logs/DiagnosticReports/`
    
    Der Dateiname hat das Format tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.crash oder tabminerva\_YYYY-MM-DD-HHMMSS\_machinename.ips.

Wenn Sie diese Datei an den Tableau-Support oder an das Entwicklungsteam senden, geben Sie an, dass Sie absichtlich ein Segmentierungsfehler-Signal gesendet haben, um diesen Bericht zu generieren. Das unterscheidet diesen Vorgang von einem echten Crash.

**Schritt 2**: Erstellen Sie eine Core-Datei

Erstellen Sie die Core-Datei mit einer der folgenden Optionen.

**Erstellen einer Core-Datei und Beenden der Tableau Prep-Sitzung**

1. Öffnen Sie das Terminal.
2. Führen Sie den Befehl `sudo chmod 1777 /cores` aus, um Schreibzugriff auf das Verzeichnis der Core-Dateien zu gewähren.
3. Führen Sie den Befehl `ulimit -c unlimited` aus, um die Größenbeschränkung der Core-Datei für die aktuelle Terminalsitzung aufzuheben.
4. Führen Sie den Befehl `pgrep tabminerva | xargs kill -SEGV` aus, um den Prozess zu beenden und die Core-Datei zu generieren.
5. Suchen Sie die Core-Datei in `/cores/`. Sie hat die Bezeichnung `core.<process_id>`.

**Erstellen einer Core-Datei und Fortführen von Tableau Prep**

Diese Option verwendet ein gcore-Dienstprogramm, um eine Absturzabbilddatei eines laufenden Prozesses zu erfassen, ohne ihn zu beenden. Für diesen Vorgang muss das Xcode-Befehlszeilentool installiert sein. Um zu überprüfen, ob Sie diese Option installiert haben, öffnen Sie Ihr Terminal und führen Sie `Bash xcode-select --install` aus.

1. Öffnen Sie das Terminal.
2. Führen Sie den folgenden Befehl aus: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    Dadurch wird die Core-Datei unter `/tmp/tabminerva.core` gespeichert. Tableau Prep wird weiterhin normal ausgeführt.

## Häufige Fehler bei der Schemaausführung über die Befehlszeile

Statt Tableau Prep Builder zu öffnen und die einzelnen Schemas manuell auszuführen, können Sie Schemas auch über die Befehlszeile ausführen, um Ihre Ausgabedateien zu aktualisieren. Obwohl dieser Vorgang für Effizienz in Ihrem Schemaprozess sorgt, erhalten Sie bei der Ausführung dieses Prozesses Fehler, wenn Ihre Syntax falsch ist oder wenn Anmeldeinformationen für Ihre Verbindungen oder Ausgabespeicherorte fehlen.

Eine Liste aller in Tableau Prep unterstützten Befehlszeilenoptionen finden Sie in der [Tableau Prep-Befehlszeilenreferenz](https://help.tableau.com/current/prep/de-de/prep_command_line_reference.htm).

In der folgenden Tabelle werden häufige Fehler und deren Behebung beschrieben. Informationen zum Ausführen von Schemata über die Befehlszeile finden Sie unter [Aktualisieren von Schema-Ausgabedateien über die Befehlszeile](https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Fehler</th><th>Ursache</th><th>Behebung</th></tr><tr><td>"Fehlende Argumente"</td><td>Eines der erforderlichen Befehlszeilenargumente fehlt.</td><td>Verwenden Sie "tableau-prep-cli-help", um eine Liste mit Argumenten für die Befehlszeile anzuzeigen.</td></tr><tr><td>"Die Verbindungsdatei kann nicht gelesen werden."</td><td>Die Datei "credentials.json" für die Eingabeverbindungen enthält Fehler in der Syntax oder im Format.</td><td>Überprüfen Sie in der JSON-Datei die Syntax für die Eingangsverbindungen. Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" target="_blank" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</td></tr><tr><td><p>"Das Schema enthält Fehler. Das Schema kann nicht ausgeführt werden.</p><p>Überprüfen Sie, ob die Datei 'credentials.json' alle erforderlichen Anmeldeinformationen enthält. Öffnen Sie das Schema in Tableau Prep Builder, um Fehlerdetails anzuzeigen."</p></td><td><p>In der Datei "credentials.json" fehlen Anmeldeinformationen für die Eingangsverbindungen, oder das Schema enthält Fehler.</p></td><td><p>Überprüfen Sie, ob die JSON-Datei die Anmeldeinformationen für alle Verbindungen enthält, und öffnen Sie die Schemadatei in Tableau Prep Builder, um zu überprüfen, ob das Schema Fehler enthält.</p><p>Wenn das Schema Fehler enthält, müssen Sie sie korrigieren und das Schema erneut in Tableau Server veröffentlichen. Versuchen Sie dann, den Vorgang erneut auszuführen.</p></td></tr><tr><td>"Es konnte keine Übereinstimmung für &lt;Hostname der Eingangsverbindungen&gt; gefunden werden"</td><td>In der Datei "credentials.json" fehlt ein Eintrag für den Hostnamen (Servername).</td><td><p>Stellen Sie sicher, dass die Datei "credentials.json" die korrekten Anmeldeinformationen für den Hostnamen (Servername) enthält.</p><p>Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" target="_blank" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</p></td></tr><tr><td>"Es liegen nicht für alle Verbindungen in der TFL/TFLX-Datei Anmeldeinformationen vor. Die folgenden Verbindungen wurden nicht gefunden: &lt;Hostname der Eingangsverbindungen&gt;"</td><td>Die Datei "credentials.json" fehlt oder enthält falsche Anmeldeinformationen für den Hostnamen (Servername), der in der Fehlermeldung angegeben ist.</td><td><p>Stellen Sie sicher, dass die Datei "credentials.json" die korrekten Anmeldeinformationen für den Hostnamen (Servername) enthält, der in der Fehlermeldung aufgelistet ist.</p><p>Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</p></td></tr><tr><td>"Fehler beim Anmelden des Servers &lt;serverUrl&gt; als &lt;userName&gt;. Überprüfen Sie die Anmeldeinformationen."</td><td>Die Datei "credentials.json" enthält die falschen Anmeldeinformationen für Tableau Server.</td><td><p>Stellen Sie sicher, dass die Datei "credentials.json" alle korrekten Anmeldeinformationen und Elemente für die Ausgangsverbindung enthält.</p><p>Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</p></td></tr><tr><td>"Sie konnten nicht erfolgreich als &lt;userName&gt; bei dem Server &lt;serverUrl&gt;(&lt;contentUrl&gt;) angemeldet werden."</td><td>Die Datei "credentials.json" enthält die falschen Anmeldeinformationen für Tableau Server.</td><td><p>Stellen Sie sicher, dass die Datei "credentials.json" alle korrekten Anmeldeinformationen und Elemente für die Ausgangsverbindung enthält.</p><p>Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</p></td></tr><tr><td>"Uns liegen keine Anmeldeinformationen für Tableau Server vor, um den Extrakt für einen oder mehrere Ausgabeknoten in der TFL/TLX-Datei zu veröffentlichen."</td><td>Die Datei "credentials.json" wurde nicht als Befehlszeilenargument eingereicht, oder es fehlen die Anmeldeinformationen für die Ausgabeverbindung darin.</td><td><p>Stellen Sie sicher, dass der Pfad zu der Datei "credentials.json" in der Befehlszeile enthalten ist, und stellen Sie sicher, dass die Datei "credentials.json" alle korrekten Anmeldeinformationen und Elemente für die Ausgabeverbindung enthält.</p><p>Weitere Informationen und Beispiele finden Sie unter <a href="https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm" class="xref">Aktualisieren von Schema-Ausgabedateien über die Befehlszeile</a>.</p></td></tr><tr><td>"Loom-Rest-API-Server nicht gestartet"</td><td>Die Installation oder Umgebungseinrichtung ist falsch.</td><td><p>Stellen Sie sicher, dass Tableau Prep Builder korrekt installiert ist und Sie den Befehl als Administrator ausführen.</p><p>Informationen zur Installation von Tableau Prep Builder finden Sie unter <a href="https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_download_and_install.htm" target="_blank">Installieren von Tableau Desktop oder Tableau Prep Builder über die Benutzeroberfläche</a>.</p></td></tr><tr><td>"Fehler. Schemadatei ist nicht vorhanden."</td><td>Der Pfad zu der Schemadatei ist falsch.</td><td>Stellen Sie sicher, dass der richtige Pfad zu der Schemadatei in der Befehlszeile enthalten ist.</td></tr><tr><td>"Fehler. Verbindungsdatei ist nicht vorhanden."</td><td>Der Pfad zu der Datei "credentials.json" ist falsch.</td><td>Stellen Sie sicher, dass der richtige Pfad zu der Datei "credentials.json" in der Befehlszeile enthalten ist.</td></tr><tr><td>"Keine Übereinstimmung für &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt; gefunden"</td><td>Sie müssen beim Herstellen einer Verbindung mit Apache Drill via ZooKeeper eine bestimmte ID angeben.</td><td>Fügen Sie eine credentials.json-Datei in die Befehlszeile ein, die "port" angibt: 31010 für die Anmeldeinformationen.</td></tr></tbody></table>

## Häufige Tableau Prep-Fehler

In der folgenden Tabelle werden einige häufige Fehler, die bei der Verwendung von Tableau Prep auftreten können, zusammen mit Lösungen beschrieben, die Sie ausprobieren können.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Fehler</th><th>Ursache</th><th>Behebung</th><th>Knowledge-Artikel</th></tr><tr><td>Herstellen einer Verbindung zu Tableau Server nicht möglich. Stellen Sie sicher, dass der Server ausgeführt wird und die URL korrekt ist. <code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td><td>Ein Proxy oder eine Firewall verhindert, dass der eingebettete Browser von Tableau Prep Builder den Handshake für die Anmeldung bei Tableau Cloud durchführt.</td><td><p>Ersuchen Sie die IT-Abteilung, Tableau Cloud-URLs über den Proxy in die Zulassungsliste aufzunehmen.</p><p>Melden Sie sich in Tableau Prep Builder ab und wieder an.</p><p>Wenn ein automatisches Proxy-Konfigurationsskript vorhanden ist, überprüfen Sie, ob es die Authentifizierung durchführt, ohne zur Eingabe von Anmeldeinformationen aufzufordern.</p></td><td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment?lang=de-de" target="_blank">Anmeldung bei Tableau Online über Tableau Prep Builder in einer Proxyumgebung mit erforderlicher Authentifizierung nicht möglich</a></td></tr><tr><td><p>Das erforderliche SSL-Zertifikat fehlt oder entspricht nicht dem Tableau Server-Zertifikat für [serverhostname].</p><p>Wird auch als „Der angeforderte Zertifikatpfad für die Schema-ID wurde nicht gefunden“ (Unable to find requested certificate path for flow ID) angezeigt, wenn Schemas auf dem Server ausgeführt werden.</p></td><td>Die SSL-Zertifikatkettendatei in Tableau Server fehlt oder die Kettendatei ist auf dem Computer, auf dem Tableau Prep Builder ausgeführt wird, nicht installiert. In einigen Fällen wird das Problem durch einen AWS-Lastenausgleich verursacht, der eine inkompatible TLS-Richtlinie verwendet.</td><td><p>Stellen Sie sicher, dass die SSL-Zertifikatkettendatei in Tableau Server hochgeladen ist.</p><p>Installieren Sie das Zertifikat auf dem Computer, auf dem Prep Builder ausgeführt wird (wenn Sie doppelklicken und bei der Auswahl von „Install Certificate“ (Zertifikat installieren) die Meldung „The file is invalid for use as the following: Security Certificate“ (Die Datei ist ungültig für die Verwendung als: Sicherheitszertifikat) erscheint, könnte die Zertifikatdatei selbst fehlerhaft sein. Ersuchen Sie die IT-Abteilung um Hilfe, um eine gültige Kettendatei zu exportieren.</p><p>Wenn sich das System hinter einem AWS-Lastenausgleich befindet, führen Sie ein Downgrade der Richtlinie auf ELBSecurityPolicy-TLS-1-2-2017-01 durch.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=de-de" target="_blank">Fehler – Das erforderliche SSL-Zertifikat fehlt oder stimmt nicht mit dem Tableau Server-Zertifikat überein – Anmelden über Tableau Prep</a></td></tr><tr><td><p>Die Ausführung von Tableau Prep Builder wurde angehalten, da ein zugrunde liegender Prozess unerwartet gestoppt wurde. Falls das Problem weiterhin besteht, versuchen Sie, das Produkt neu zu installieren.</p></td><td><p>Dies kann durch mehrere Faktoren ausgelöst werden: VPN-/Netzwerkkonfiguration (bestätigt durch Cato Network VPN, das die lokale Host-Kommunikation blockiert), Störungen durch Antivirenprogramme oder eine beschädigte Portdatei beim Öffnen einer bestimmten .tfl-Datei.</p><p><b>Hinweis</b>: Tableau Prep Builder darf niemals auf einem Tableau Server-Knoten installiert werden. Dies ist eine bekannte Ursache für diesen Fehler.</p></td><td><p>Neu installieren, die Ausnahmen im Antivirenprogramm prüfen und die IPv4-/IPv6-Kommunikation über localhost überprüfen</p><p>Falls VPN-spezifisch, mit einem alternativen VPN testen, um die Ursache einzugrenzen; das Netzwerkteam einbeziehen, um zu prüfen, ob die lokale (localhost) Kommunikation blockiert wird</p><p>Wenn es an einer bestimmten .tfl-Datei liegt, die Prep-Protokolle und IPS-Dumps sammeln, um Abstürze des tabminerva-Prozesses zu untersuchen</p><p>Stellen Sie sicher, dass Tableau Prep Builder auf keinem Tableau Server-Knoten installiert ist.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=de-de" target="_blank">Fehler: Die Ausführung von Tableau Prep wurde angehalten, da ein zugrunde liegender Prozess beim Starten von Tableau Prep unerwartet gestoppt wurde</a></td></tr><tr><td>AqlProcessor-Evaluierung fehlgeschlagen: Abgebrochen – Schema schlägt nach einem Pivot-Schritt fehl</td><td>Bekanntes Problem beim Ändern des Werts einer pivotierten Spalte nach dem Pivot-Schritt.</td><td><p>Hinweis: Diese Fehlerbehebung gilt für die Versionen&nbsp;ab 2022.2.</p><p>Führen Sie ein Upgrade auf eine Version durch, die die Fehlerbehebung enthält.</p><p>Vermeiden Sie als Problemumgehung für ältere Versionen das Ändern von pivotierten Spaltenwerten in Schritten, die dem Pivot nachgelagert sind.</p></td><td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=de-de" target="_blank">Fehler: Systemfehler – Beim Ändern des Werts einer pivotierten Spalte nach dem Pivot-Schritt tritt ein Fehler bei der Kommunikation mit der Datenquelle (LoomDataSource) auf</a></td></tr><tr><td>Dieses Schema benötigt mehr Arbeitsspeicher als aktuell zugewiesen, um diese Aktion durchzuführen. Erwägen Sie, Ihre Daten zu filtern oder das Schema in kleinere Teile aufzuteilen.</td><td>Aufgrund der Größe oder Komplexität des Schemas ist mehr Arbeitsspeicher als verfügbar erforderlich, um den Schemaauftrag in Tableau Cloud fertigzustellen.</td><td><p>Vereinfachen Sie das Schema. Versuchen Sie, nicht verwendete Felder zu entfernen, Filter anzuwenden, Filter oder Aggregationen vor einer Verknüpfung zu verschieben, um die Tabelle zu verkleinern.</p><p>Versuchen Sie, das Schema in kleinere Schemas aufzuteilen und dabei die Schemaausgaben als Eingaben für ein finales Schema zu verwenden.</p><p>Weitere Ideen finden Sie unter <a href="https://www.tableau.com/de-de/blog/best-practices-authoring-data-preparation-flow" target="_blank">Best Practices to Improve the Performance of Your Data Preparation Flows</a> (Best Practices zur Verbesserung der Leistung von Datenvorbereitungsschemas).</p></td><td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">Fehler "###### Bytes des Speichers können nicht zugewiesen werden: Das globale Speicherlimit von ###### Bytes wurde überschritten" beim Versuch, ein Schema auszuführen</a></td></tr><tr><td>Die Datenquelle kann nicht veröffentlicht werden – Das Schema wird lokal oder bei der Ausgabe in eine .hyper-Datei erfolgreich ausgeführt, schlägt jedoch beim Veröffentlichen in Tableau Cloud fehl.</td><td>Das Schema schlägt fehl, da die Größe der temporären Datei die Grenzwerte von Tableau Cloud überschreitet. Wird auch angezeigt, wenn ein Schema mit speicherbezogenen SQL-Fehlern (z. B. umfangreiche JOIN-Vorgänge) fehlschlägt, die nur in Tableau Cloud und nicht lokal auftreten.</td><td><p>Ändern Sie die Ausgabe in eine lokale .hyper-Datei, um überprüfen, ob das Problem Cloud-spezifisch ist.</p><p>Reduzieren Sie die Schema-Komplexität, unterteilen Sie sie in kleinere Schemas, entfernen Sie nicht verwendete Spalten oder verwenden Sie Direktverbindungen.</p></td><td>k.&nbsp;A.</td></tr><tr><td>Prep Builder kann unter Windows nicht geöffnet werden. Debug-Protokolle zeigen einen Fehler an, der sich auf einen relativen temporären Ordnerpfad bezieht.</td><td><p>Die Windows TEMP-Umgebungsvariable ist auf einen relativen Pfad (z. B. <code>%USERPROFILE%\AppData\Local\Temp</code>) festgelegt oder enthält einen doppelten Pfadeintrag.</p><p>Tableau Prep Builder erfordert einen absoluten Pfad.</p></td><td><p>Stellen Sie sicher, dass die Windows TEMP-Umgebungsvariable auf einen absoluten Pfad festgelegt ist (z.&nbsp;B. <code>C:\Users[username]\AppData\Local\Temp</code>).</p><p>Entfernen Sie alle doppelten Einträge aus der TEMP-Variablen.</p></td><td>k.&nbsp;A.</td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt