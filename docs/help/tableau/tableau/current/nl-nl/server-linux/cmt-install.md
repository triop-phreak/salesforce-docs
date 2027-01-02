---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68f63001723fa1586509982161ccc4e96d9a9f8d4e0ee224a63721dd45cf0a7b
title: Content Migration Tool van Tableau installeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ac774a4c12f503be0710937b2c5d1b550ff17c10f1573169124832b7285057a
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Content Migration Tool van Tableau installeren

Het installeren van Content Migration Tool van Tableau is eenvoudig en gemakkelijk.

## Installatievereisten

De Content Migration Tool\-tool wordt uitgevoerd vanaf een Windows-computer en kan verbinding maken met Tableau Cloud\-sites en Tableau Server 19.3 en later met een geldige Advanced Management\-licentie. Zie [Aan de slag met de Content Migration Tool van Tableau](https://help.tableau.com/current/server-linux/nl-nl/cmt-getting-started.htm) voor meer informatie over compatibele versies.

De computer waarop u Content Migration Tool installeert, moet aan de onderstaande vereisten voldoen:

- Microsoft Windows 10 of nieuwer (x64)
- Intel Core i3 of AMD Ryzen 3 (Dual Core)
- 4 GB geheugen of groter
- Kan verbinding maken met de bron- en bestemmingssites. Beide sites moeten een geldige [Advanced Management](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm)\-licentie hebben om inhoud te migreren.
- harde schijf met 2 GB of meer. De schijf waarop de map `\temp` staat, moet voldoende schijfruimte hebben om een kopie te bewaren van alle inhoud die in één enkele migratie wordt gemigreerd. Alle inhoud wordt lokaal op de schijf opgeslagen en verwijderd wanneer de migratie is voltooid.
- Zorg voor voldoende vrije schijfruimte voor de toepassing en de bijbehorende logboeken.

Controleer bovendien of de REST API is ingeschakeld op Tableau Server (dit is de standaard). Gebruik de opdracht `tsm configuration get -k api.server.enabled` om dit te bevestigen. Een retourwaarde van `true` betekent dat de REST API is ingeschakeld. Om de REST API in te schakelen, gebruikt u de opdracht `tsm configuration set`. Zie [api.server.enabled](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#rest_api_enabled) voor meer informatie.

## Content Migration Tool installeren

De Content Migration Tool installeren:

1. Download het Content Migration Tool\-installatieprogramma (`Tabcmt-64bit-<version>.exe`) voor uw versie van Tableau Server vanaf de downloadpagina van [Tableau Advanced Management](https://www.tableau.com/nl-nl/support/releases/server-management).
2. Voer het configuratieprogramma van Content Migration Tool uit.
    
    **Opmerking:** Door het uitvoeren van het configuratieprogramma van Content Migration Tool, wordt de vorige versie overschreven.
3. Selecteer na het lezen van de EULA I agree to the license terms and conditions en klik op Install.
4. Als het controledialoogvenster Gebruikersaccount wordt geopend, klikt u op Yes zodat het installatieprogramma wijzigingen kan aanbrengen.

## Content Migration Tool upgraden

Upgraden naar de nieuwste versie van Content Migration Tool zorgt ervoor dat u kunt profiteren van de nieuwste functies en oplossingen die in elke nieuwe versie zijn opgenomen.

**Belangrijk:**

- Door het uitvoeren van het configuratieprogramma van Content Migration Tool, wordt de vorige versie overschreven.
- Content Migration Tool ondersteunt geen zijdelingse installatie van eerdere versies.

Content Migration Tool upgraden:

1. Meld u aan bij de machine waarop Content Migration Tool is geïnstalleerd. Als er instanties van Content Migration Tool zijn geopend, sla uw migratieplan op en sluit de toepassing af.
2. Volg de stappen die zijn vermeld in [Content Migration Tool installeren](#install-cmt) om het nieuwste installatieprogramma te downloaden en de upgrade te voltooien.

## Content Migration Tool installeren via de opdrachtregel

U kunt Content Migration Tool installeren via de opdrachtregel als u een lokale beheerder op de machine bent.

### Schakelaars installeren

Geef een of meer schakelaars op de opdrachtregel voor het installatieprogramma op. Bijvoorbeeld:

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>Schakelaar</td><td>Beschrijving</td><td>Opmerkingen</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>Voer de configuratie uit om <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> te installeren, te repareren of te verwijderen, of gebruik <code>/layout</code> om een volledige lokale kopie te maken van de installatiebundel in de opgegeven directory.</p></td><td>Standaard is dit ingesteld op installeren, waarbij de gebruikersinterface en alle prompts worden weergegeven. Als er bij een nieuwe installatie geen directory is opgegeven, wordt uitgegaan van <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code>. Als <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> al is geïnstalleerd, gaat de configuratie uit van dezelfde locatie als de huidige installatie.</td></tr><tr><td><code>/passive</code></td><td><p>Voer de configuratie uit met een minimale gebruikersinterface en zonder prompts.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> start niet automatisch wanneer deze is geïnstalleerd in de modus <code>/passive</code>. Om <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> te starten, opent u de toepassing handmatig.</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>Voer de configuratie uit in een onbeheerde, volledig stille modus. Er worden geen gebruikersinterface of prompts weergegeven.</p></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> start niet automatisch wanneer deze is geïnstalleerd in de modus <code>/silent</code> of <code>/quiet</code>. Om <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> te starten, opent u de toepassing handmatig.<p class="note"><b>Opmerking:</b> Gebruik ofwel <code>/silent</code> of <code>/quiet</code>, niet beide.</p></td></tr><tr><td><code>/norestart</code></td><td><p>Voer de configuratie uit zonder Windows opnieuw op te starten, zelfs als opnieuw opstarten noodzakelijk is.</p></td><td><p class="note"><strong>Opmerking:</strong>&nbsp;in bepaalde zeldzame gevallen kan een herstart niet worden onderdrukt, zelfs niet als deze optie wordt gebruikt. Dit is waarschijnlijk het geval wanneer een eerdere herstart van het systeem is overgeslagen, bijvoorbeeld tijdens de installatie van andere software.</p></td></tr></tbody></table>

## Wie kan dit doen?

Een gebruiker met beheerderstoegang op de machine.