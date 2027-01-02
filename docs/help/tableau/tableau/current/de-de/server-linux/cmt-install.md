---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62683a305acf5d5843b996ad7b854730109cb196da779db664b31d50d21e11f
title: Installieren von Content Migration Tool von Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdfc61016b27c6b6fb203334020569216f85b02dab71d7c2da55bfaa22d56a16
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Content Migration Tool von Tableau

Die Installation von Content Migration Tool von Tableau ist einfach und unkompliziert.

## Installationsanforderungen

Das Content Migration Tool\-Tool wird auf einem Windows-Computer ausgeführt und kann mit einer gültigen Advanced Management\-Lizenz eine Verbindung zu Tableau Cloud\-Sites und Tableau Server 19.3 und höher herstellen. Weitere Informationen zu kompatiblen Versionen finden Sie unter [Erste Schritte mit Content Migration Tool von Tableau](https://help.tableau.com/current/server-linux/de-de/cmt-getting-started.htm).

Der Computer, auf dem Sie Content Migration Tool installieren, muss die folgenden Anforderungen erfüllen:

- Microsoft Windows 10 oder neuer (x64)
- Intel Core i3 oder AMD Ryzen 3 (Dual Core)
- 4 GB Arbeitsspeicher oder mehr
- Kann eine Verbindung mit den Quell- und Ziel-Sites herstellen. Beides Sites müssen über eine gültige [Advanced Management](https://help.tableau.com/current/server-linux/de-de/itm_intro.htm)\-Lizenz verfügen, um Inhalte migrieren zu können.
- 2 GB Festplattenkapazität oder mehr. Das Laufwerk, auf dem sich der Ordner `\temp` befindet, muss über genügend Speicherplatz verfügen, um eine Kopie aller Inhalte zu speichern, die in einer einzigen Migration migriert werden. Alle Inhalte werden lokal auf dem Datenträger gespeichert und nach Abschluss der Migration gelöscht.
- Genügend freien Festplattenspeicher haben, um die Anwendung und ihre Protokolle zu speichern.

Bestätigen Sie außerdem, dass die REST-API auf Tableau Server aktiviert ist (dies ist die Voreinstellung). Bestätigen Sie dies mithilfe des Befehls `tsm configuration get -k api.server.enabled`. Ein Rückgabewert `true` bedeutet, dass die REST-API aktiviert ist. Verwenden Sie den Befehl `tsm configuration set` zum Aktivieren der REST-API: Weitere Informationen finden Sie unter [api.server.enabled](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm#rest_api_enabled).

## Installieren von Content Migration Tool

So installieren Sie Content Migration Tool:

1. Laden Sie das Content Migration Tool\-Installationsprogramm (`Tabcmt-64bit-<version>.exe`) für Ihre Version von Tableau Server von der Downloadseite für [Tableau Advanced Management](https://www.tableau.com/de-de/support/releases/server-management) herunter.
2. Führen Sie das Content Migration Tool Installationsprogramm aus.
    
    **Hinweis:** Wenn Sie das Setup-Programm für Content Migration Tool ausführen, wird die vorherige Version überschrieben.
3. Nach dem Lesen der Lizenzvereinbarung für Endbenutzer (EULA), wählen Sie I agree to the license terms and conditions aus und klicken auf Install.
4. Wenn sich das Dialogfeld Benutzerkontensteuerung öffnet, klicken Sie auf Yes, damit das Installationsprogramm Änderungen vornehmen kann.

## Upgrade Content Migration Tool

Durch ein Upgrade auf die neueste Version von Content Migration Tool stellen Sie sicher, dass Sie die Vorteile der neuesten Funktionen und Fehlerbehebungen nutzen können, die in jeder neuen Version enthalten sind.

**Wichtig:**

- Wenn Sie das Setup-Programm für Content Migration Tool ausführen, wird die vorherige Version überschrieben.
- Content Migration Tool unterstützt keine parallele Installation früherer Versionen.

So aktualisieren Sie Content Migration Tool:

1. Melden Sie sich auf dem Computer an, auf dem Content Migration Tool installiert ist. Wenn es offene Instanzen von Content Migration Tool gibt, speichern Sie Ihren Migrationsplan und beenden Sie die Anwendung.
2. Folgen Sie den in [Installieren von Content Migration Tool](#install-cmt) aufgeführten Schritten, um das aktuelle Installationsprogramm herunterzuladen und das Upgrade abzuschließen.

## Installieren von Content Migration Tool über die Befehlszeile

Als lokaler Administrator des Computers können Sie Content Migration Tool über die Befehlszeile installieren.

### Schalter bei der Installation

In der Befehlszeile können Sie für das Installationsprogramm eine oder mehrere Schalter angeben. Beispiel:

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>Switch</td><td>Beschreibung</td><td>Kommentare</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Führen Sie Setup aus, um <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> entweder zu installieren, zu reparieren oder zu deinstallieren, oder erstellen Sie mit <code>/layout</code> eine vollständige lokale Kopie des Installationspakets im angegebenen Verzeichnis.</p></td><td>Standardmäßig ist die Installation, bei der die Benutzeroberfläche und aller Eingabeaufforderungen angezeigt werden. Wenn bei einer Neuinstallation kein Verzeichnis angegeben wird, wird<code>C:\Program Files\Tableau\Tableau Content Migration Tool</code> verwendet. Wenn <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> bereits installiert ist, nimmt Setup den Speicherort der aktuellen Installation an.</td></tr><tr><td><code>/passive</code></td><td><p>Setup mit minimaler Benutzeroberfläche und ohne Eingabeaufforderungen ausführen.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> startet nicht automatisch, wenn die Installation im <code>/passive</code>-Modus vorgenommen wird. Um <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> zu starten, öffnen Sie die Anwendung manuell.</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Setup im unbeaufsichtigten und vollständig automatischen Modus ausführen. Es werden weder Benutzeroberfläche noch Eingabeaufforderungen angezeigt.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> startet nicht automatisch, wenn die Installation im <code>/silent</code>- oder <code>/quiet</code>-Modus vorgenommen wird. Um <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> zu starten, öffnen Sie die Anwendung manuell.<p class="note"><b>Hinweis:</b> Verwenden Sie entweder <code>/silent</code> oder <code>/quiet</code>, nicht jedoch beides.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Setup ausführen, ohne Windows neu zu starten, auch wenn ein Neustart erforderlich ist.</p></td><td><p class="note"><strong>Hinweis:</strong>&nbsp;In bestimmten seltenen Fällen kann ein Neustart nicht unterdrückt werden, auch wenn diese Option verwendet wird. Dies ist am wahrscheinlichsten, wenn ein früherer System-Neustart übersprungen wurde, z.&nbsp;B. bei der Installation anderer Software.</p></td></tr></tbody></table>

## Wer kann dies tun?

Ein Benutzer mit Administratorzugriff auf dem Computer.