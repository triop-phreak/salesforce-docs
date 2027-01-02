---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60344f780ad705a75bcda4938a1bc24404b3d610c736ffce42a573b15f5df458
title: Installera växlar och egenskaper för tabcmd (Windows)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 724bdac8830d3fa7baa58eb740af247f4bc45676722d7668d70e19f495a09b59
description: Reference for install switches and properties for tabcmd on Windows.
---
[Hoppa till huvudinnehåll](#main-content)

# Installera växlar och egenskaper för tabcmd (Windows)

**Obs!** Kommandoradsverktyget tabcmd version 2.0 finns på [Tableau tabcmd](https://tableau.github.io/tabcmd). Med den här nya versionen kan du köra tabcmd-kommandon på MacOS och Linux och autentisera med personliga åtkomsttoken. Version 2.0 bygger på offentliga slutpunkter i den Python-baserade Tableau Server-klienten. Den här senaste versionen har begränsat stöd för Tableau Server.

Du kan använda följande växlar när du installerar Tableau Server kommandoradsverktyget (tabcmd) version 2019.4.0 eller senare från kommandoraden i Windows.

**Obs!** Det finns inga motsvarande växlar för Linux-versionen av tabcmd-installationsprogrammet.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Växla</td><td>Beskrivning</td><td>Kommentarer</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> ”<code>&lt;directory&gt;</code>”</td><td><p>Kör installationsprogrammet för att antingen installera, reparera eller avinstallera tabcmd, eller så kan du använda <code>/layout</code> och skapa en fullständig lokal kopia av installationspaketet i den katalog som anges.</p></td><td>Standard är att installera och visa användargränssnitt och alla uppmaningar. Om ingen katalog anges på en ny installation antas <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>.</td></tr><tr><td><code>/passive</code></td><td><p>Kör installationsprogrammet med minimalt användargränssnitt och inga frågor.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Kör installationsprogrammet i obevakat, helt tyst läge. Varken användargränssnitt eller uppmaningar visas.</p></td><td><p class="note"><b>Obs!</b> Använd antingen <code>/silent</code> eller <code>/quiet</code>, inte båda.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Kör installationsprogrammet utan att starta om Windows, även om omstart krävs.</p></td><td><p class="note"><strong>Obs!</strong> I vissa sällsynta fall kan en omstart inte förhindras även när detta alternativ väljs. Det är mest sannolikt att detta inträffar när en tidigare omstart av systemet hoppades över på grund av till exempel installationen av annan programvara.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Logginformation för angiven fil och sökväg.</p><p>Loggfiler skapas som standard i användarens <code>%TEMP%</code>-mapp med namnkonventionen <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Om ingen filplats anges skrivs loggfilen till användarens TEMP-mapp (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Kontrollera om det finns några fel i loggfilen efter installationen.</p><p>Exempel: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Egenskaper</td><td>Beskrivning</td><td>Kommentarer</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Godkänn slutanvändaravtalet (EULA). Krävs för tyst, ljudlös och passiv installation. 1 = acceptera licensavtalet, 0 = acceptera inte licensavtalet.</td><td><p>Om den inte ingår vid användning av <code>/passive</code>, <code>/silent</code> eller <code>/quiet</code> misslyckas installationen tyst.</p><p>Om den ingår men är inställd på 0 misslyckas installationen.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Installera tabcmd på angiven icke-standard installationsplats.</td><td><p>Anger den plats där tabcmd ska installeras. Om inget annges här installeras tabcmd till <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Exempel: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>