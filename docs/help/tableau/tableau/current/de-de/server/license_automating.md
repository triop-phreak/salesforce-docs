---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae2fb6b3b8056b04dc453714b5c402124822f4342a56a3193b5da3d10398ec7a
title: Automatisieren von Lizenzierungsaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/de-de/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac8d1f5684d7a279e1f3bbcb0a6b9c67ee03f603fef82ce7483b0054afdc877b
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Lizenzierungsaufgaben

Mithilfe von verschiedenen Befehlszeilenoptionen und automatisierten Skripten können Sie allgemeine Lizenzierungsaufgaben für Tableau Server durchführen.

Wenn Sie diese Lizenzierungsaufgaben für Tableau Desktop mithilfe von automatisierten Skripten durchführen möchten, finden Sie weitere Informationen unter [Bereitstellen von Tableau Desktop](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_automate.htm).

## Optionen des Befehlszeilentools und bessere Skriptautomatisierung

Mithilfe des Dienstprogramms `tabinstallck.exe` können Sie ein Skript für die Aktivierung, Aktualisierung und Deaktivierung von Server-Product Keys erstellen.`tabinstallck.exe` wird im \\bin-Verzeichnis von Tableau Server auf dem Ausgangsknoten installiert.Standardmäßig ist das:

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

Zudem können Sie `tsm licenses` verwenden, um Lizenzierungsaufgaben durchzuführen, beispielsweise die Online- oder Offline-Aktivierung bzw. -Deaktivierung eines Tableau Server\-Produktschlüssels und das Abrufen der zugehörigen Dateien für die Offline-Aktivierung oder -Deaktivierung.Tableau Server muss jedoch bereits bereitgestellt und konfiguriert sein.Sie können diese Lizenzierungsaufgaben mit der [Tableau Services Manager-API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/de-de/index.htm) automatisieren.Zusätzlich kann in `tabinstallck.exe` der Lizenzierungsschritt für eine neue Tableau Server\-Installation, die noch nicht vollständig konfiguriert ist, in einem Skript codiert werden.

Um `tabinstallck.exe` verwenden zu können, müssen Sie die Befehle oder Skripts als Administrator auf dem primären Tableau Server\-Knoten ausführen.

**Hinweis**: `tabinstallck.exe` unterstützt keine Offline-(De-)Aktivierung.Weitere Informationen finden Sie unter [Offline-Aktivieren von Tableau Server](https://help.tableau.com/current/server/de-de/activate_off.htm).

## Product Key-Vorgänge mit Forward-Proxyservern

Wenn der Computer, auf dem Sie Tableau Server ausführen, so konfiguriert wurde, dass er die Verbindung zum Internet über einen Forward-Proxy herstellt, führen Sie vor dem Aktivieren, Aktualisieren oder Deaktivieren von Product Keys die im Abschnitt [Konfigurieren von Product Key-Vorgängen mit Forward-Proxy](https://help.tableau.com/current/server/de-de/activate_proxy.htm) beschriebenen Schritte aus.

## Aktivieren

Aktivieren Sie eine Tableau Server\-Lizenz mithilfe der Option `-activate`:

start/wait tabinstallck.exe -activate <product\_key>

## Aktualisieren

Aktualisieren Sie eine Tableau Server\-Lizenz mithilfe der Option `-refresh`:

start/wait tabinstallck.exe -refresh <product\_key>

## Deaktivieren

Deaktivieren Sie eine Tableau Server\-Lizenz mithilfe der Option `-return`:

start/wait tabinstallck.exe -return <product\_key>

## Beispiel

Ein Beispiel eines Skripts zum Aktivieren von Tableau Server kann wie folgt aussehen:

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Fehlerbehebung

Wenn Sie `tabinstallck.exe` zum Automatisieren von Tableau Server\-Lizenzierungsaufgaben verwenden, werden in der Umgebungsvariable ERRORLEVEL Statusinformationen als Exit-Code zurückgegeben.Bei erfolgreicher Aktivierung lautet der Exit-Code `0` (null).In der folgenden Tabelle werden Exit-Codes aus dem Aktivierungsvorgang und deren Bedeutung aufgeführt.Die Datei `tabinstallck.log` enthält ebenfalls Fehlerinformationen.Diese Protokolldatei befindet sich standardmäßig im Ordner "Tableau Server \\logs":

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

Der Ordner "ProgramData" ist standardmäßig ausgeblendet.

Im folgenden Beispielskript werden die Aktivierung von Tableau Server und die Überprüfung auf bestimmte Fehler, z. B. auf einen ungültigen Product Key (536871018), sowie allgemeine Lizenzierungsprobleme (536871012) veranschaulicht.

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Exitcode</th><th>Meldung</th><th>Wert</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Unbekannter Fehler beim Lizenzierungsvorgang</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>Das Produkt kann aufgrund eines internen Lizenzierungsfehlers nicht gestartet werden.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>Das Produkt kann aufgrund eines internen Lizenzierungsfehlers nicht gestartet werden.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Fehler beim Kontaktieren des Tableau-Lizenzservers</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Fehler beim Aktivieren von ASR</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>Aktivierung fehlerhaft. Versuchen Sie es erneut.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Ungültiger Produktschlüssel</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>Offline-Aktivierung kann nicht abgeschlossen werden.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>Vom Lizenzserver wurde ein Fehler zurückgegeben.Prüfen Sie die Tableau-Protokolldatei, um weitere Informationen zu erhalten.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>Fehler beim Deaktivieren der Lizenz, da Sie den Grenzwert an Deaktivierungen für diese Lizenz erreicht haben.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>Fehler beim Aktivieren der Lizenz, da Sie den Grenzwert an Aktivierungen für diese Lizenz erreicht haben.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Unbekannter Fehler beim Rückgängigmachen der Lizenzierung.Prüfen Sie Ihren Product Key, oder wenden Sie sich an den Support.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>Keine Lizenzen gefunden</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Es wurden nur abgelaufene Product Keys gefunden.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>Ihr Testzeitraum für diese Version ist zu Ende.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>Der Product Key ist abgelaufen.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>Wartung ist abgelaufen.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Ihre Product Keys konnten nicht synchronisiert werden.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Fehler bei der Produktregistrierung</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Unbekannter Fehler während der Lizenzierungsvorgänge</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Unbekannter Fehler während der Lizenzierungsvorgänge</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>Der FLEXnet-Lizenzierungsdienst ist auf dem System nicht vorhanden.</td></tr></tbody></table>