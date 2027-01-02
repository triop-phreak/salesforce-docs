---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8714283f3c2bf47a3d5b2846d4f3e354ee851410510279d6c7a76c09689f47d
title: Switches en eigenschappen installeren voor tabcmd (Windows)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/nl-nl/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4eebde44854d259e0690618835d07d7d54fac7c20c2ed3d7c463c89e8011d037
description: Reference for install switches and properties for tabcmd on Windows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Switches en eigenschappen installeren voor tabcmd (Windows)

**Belangrijk:** van augustus 2024 tot en met maart 2025 worden Tableau Cloud-sites gemigreerd naar [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1) van Salesforce. Als gevolg van de migratie wordt tabcmd 1.0 niet langer ondersteund. Plan uw migratie naar tabcmd 2.0 zo snel mogelijk om te zorgen dat hiervan u geen hinder ondervindt. Deze buitengebruikstelling heeft geen gevolgen voor Tableau Server.

**Opmerking:** in de meeste gevallen moet u het opdrachtregelprogramma tabcmd 2.0 (tabcmd 2.0) gebruiken met Tableau Cloud. Tabcmd 2.0 is beschikbaar op [Tableau tabcmd](https://tableau.github.io/nl-nl/tabcmd). Met deze nieuwe versie kunt u: tabcmd-opdrachten uitvoeren op MacOS en Linux, verifiëren met persoonlijke toegangstokens (PAT's) en voldoen aan de vereisten voor meervoudige verificatie (MFA). Versie 2.0 is gebouwd op openbare eindpunten die beschikbaar zijn in een op Python gebaseerde Tableau Server Client (TSC).

Bij het installeren van de Tableau Server-opdrachtregelprogramma (tabcmd) met versie 2019.4.0 of hoger via de opdrachtregel in Windows, kunt u de volgende switches gebruiken.

**Opmerking:** er zijn geen equivalente switches voor de Linux-versie van het tabcmd-installatieprogramma.

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Schakelaar</td><td>Beschrijving</td><td>Opmerkingen</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Voer Installeren uit om tabcmd te installeren, te repareren of te verwijderen. Of gebruik <code>/layout</code> om een volledige lokale kopie te maken van de installatiebundel in de opgegeven directory.</p></td><td>Standaard is dit ingesteld op installeren, waarbij de gebruikersinterface en alle prompts worden weergegeven. Als er bij een nieuwe installatie geen directory is opgegeven, wordt uitgegaan van <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>.</td></tr><tr><td><code>/passive</code></td><td><p>Voer de configuratie uit met een minimale gebruikersinterface en zonder prompts.</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Voer de configuratie uit in een onbeheerde, volledig stille modus. Er worden geen gebruikersinterface of prompts weergegeven.</p></td><td><p class="note"><b>Opmerking:</b> Gebruik ofwel <code>/silent</code> of <code>/quiet</code>, niet beide.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Voer de configuratie uit zonder Windows opnieuw op te starten, zelfs als opnieuw opstarten noodzakelijk is.</p></td><td><p class="note"><strong>Opmerking:</strong>&nbsp;in bepaalde zeldzame gevallen kan een herstart niet worden onderdrukt, zelfs niet als deze optie wordt gebruikt. Dit is waarschijnlijk het geval wanneer een eerdere herstart van het systeem is overgeslagen, bijvoorbeeld tijdens de installatie van andere software.</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>Sla informatie op in het opgegeven bestand en pad.</p><p>Standaard worden logboekbestanden gemaakt in de map <code>%TEMP%</code> van de gebruiker map met de naamgevingsconventie <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>.</p></td><td><p>Als geen bestandslocatie is opgegeven, wordt het logboekbestand naar de TEMP-map van de gebruiker geschreven: (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>). Controleer dit logbestand op fouten na de installatie.</p><p>Voorbeeld: <code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>Eigenschappen</td><td>Beschrijving</td><td>Opmerkingen</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Accepteer de licentieovereenkomst voor eindgebruikers (EULA). Verplicht voor geluidloze, passieve installaties op de achtergrond. 1 = accepteer de EULA, 0 = accepteer de EULA niet.</td><td><p>Indien niet inbegrepen bij gebruik van <code>/passive</code>, <code>/silent</code> of <code>/quiet</code>, mislukt de installatie.</p><p>Als dit wel is opgenomen maar op 0 is ingesteld, mislukt de installatie.</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>Installeer tabcmd op de opgegeven, niet-standaard installatielocatie.</td><td><p>Hierdoor wordt de installatielocatie voor tabcmd opgegeven. Als deze niet wordt gebruikt, wordt tabcmd geïnstalleerd op <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>Voorbeeld: <code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>