---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a94ae26421ec5bdeabc291a1fb59167aadf0eea9f0763e51834650a5bd8d352
title: Installieren von Switches und Eigenschaften für tabcmd (Windows)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/de-de/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa3816e61d27d911eb0f186b5e73319b8a9f9107d43daf05337f9af7f898128d
description: Reference for install switches and properties for tabcmd on Windows.
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Switches und Eigenschaften für tabcmd (Windows)

**Wichtig:** Zwischen August 2024 und März 2025 wurden Tableau Cloud-Sites auf [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) von Salesforce migriert. Infolge dieser Migration wird tabcmd 1.0 nicht mehr unterstützt. Planen Sie Ihre Migration auf tabcmd 2.0 so bald wie möglich, um sicherzustellen, dass Sie davon nicht betroffen sein werden. Auf Tableau Server hat diese Außerbetriebnahme keine Auswirkungen.

**Hinweis:** In den meisten Fällen müssen Sie das tabcmd-Befehlszeilendienstprogramm der Version 2.0 (tabcmd 2.0) mit Tableau Cloud verwenden. Tabcmd 2.0 ist bei [Tableau tabcmd](https://tableau.github.io/tabcmd) verfügbar. Diese neue Version ermöglicht es Ihnen, tabcmd-Befehle unter MacOS und Linux auszuführen, sich mit persönlichen Zugriffstoken (PATs) zu authentifizieren und erlaubt es Ihnen, MFA-kompatibel (Multi-Faktor-Authentifizierung) zu sein. Version 2.0 basiert auf öffentlichen Endpunkten, die im Python-basierten Tableau Server Client (TSC) verfügbar sind.

Sie können die folgenden Switches verwenden, wenn Sie das Tableau Server-Befehlszeilenprogramm (tabcmd) Version 2019.4.0 oder höher über die Befehlszeile unter Windows installieren.

**Hinweis:** Es gibt keine entsprechenden Switches für die Linux-Version des "tabcmd"-Installationsprogramms.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Switch</td><td>Beschreibung</td><td>Kommentare</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Führen Sie Setup aus, um tabcmd entweder zu installieren, zu reparieren oder zu deinstallieren, oder erstellen Sie mit <code>/layout</code> eine vollständige lokale Kopie des Installationspakets im angegebenen Verzeichnis.</p></td><td>Standardmäßig ist die Installation, bei der die Benutzeroberfläche und aller Eingabeaufforderungen angezeigt werden. Wenn bei einer Neuinstallation kein Verzeichnis angegeben wird, wird<code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code> verwendet.</td></tr><tr><td><code>/passive</code></td><td><p>Setup mit minimaler Benutzeroberfläche und ohne Eingabeaufforderungen ausführen.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Setup im unbeaufsichtigten und vollständig automatischen Modus ausführen. Es werden weder Benutzeroberfläche noch Eingabeaufforderungen angezeigt.</p></td><td><p class="note"><b>Hinweis:</b> Verwenden Sie entweder <code>/silent</code> oder <code>/quiet</code>, nicht jedoch beides.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Setup ausführen, ohne Windows neu zu starten, auch wenn ein Neustart erforderlich ist.</p></td><td><p class="note"><strong>Hinweis:</strong>&nbsp;In bestimmten seltenen Fällen kann ein Neustart nicht unterdrückt werden, auch wenn diese Option verwendet wird. Dies ist am wahrscheinlichsten, wenn ein früherer System-Neustart übersprungen wurde, z.&nbsp;B. bei der Installation anderer Software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Die Informationen werden in der angegebenen Datei und unter dem angegebenen Pfad gespeichert.</p><p>Standardmäßig werden Protokolldateien im Benutzerordner unter <code>%TEMP%</code> gemäß der Benennungskonvention <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code> gespeichert.</p></td><td><p>Wenn kein Speicherort angegeben wird, wird die Protokolldatei in den Ordner "TEMP" des Benutzers (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>) geschrieben. Überprüfen Sie diese Protokolldatei nach der Installation auf Fehler.</p><p>Beispiel: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Eigenschaften</td><td>Beschreibung</td><td>Kommentare</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Die Lizenzvereinbarung für Endbenutzer akzeptieren. Für stille, automatische und passive Installation erforderlich. 1 = EULA akzeptieren, 0 = EULA nicht akzeptieren.</td><td><p>Wenn dieser Parameter bei der Installation im Modus <code>/passive</code>, <code>/silent</code> oder <code>/quiet</code> fehlt, schlägt die Installation ohne Rückmeldung fehl.</p><p>Wenn er enthalten, aber auf 0 gesetzt ist, schlägt Setup fehl.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>tabcmd in einem angegebenen, nicht standardmäßigen Installationsort installieren.</td><td><p>Gibt den Speicherort für tabcmd an. Wird diese Option nicht genutzt, wird tabcmd unter folgendem Pfad installiert: <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Beispiel: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>