---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b73d8543a5f2a2784dbea820807187223f31ca7beec3eaf736dcfeebfd1150f9
title: Datacache configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/config_cache.md
canonical_url: https://help.tableau.com/current/server/nl-nl/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6336e38a7c7c1531e35201b7499308bfd1de5fe623cdd17a74a52b48705736ac
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datacache configureren

Weergaven die op Tableau Server zijn gepubliceerd, zijn interactief en hebben soms een liveverbinding met een database. Terwijl gebruikers in een webbrowser met de weergaven communiceren, worden de opgevraagde data opgeslagen in een cache. Bij volgende bezoeken worden de data uit deze cache gehaald, als deze beschikbaar is. Tableau Server zal data standaard zo lang mogelijk in de cache opslaan en hergebruiken. U kunt dit gedrag wijzigen door de cachingoptie te configureren met behulp van de opdracht `[tsm data-access caching set](https://help.tableau.com/current/server/nl-nl/cli_data-access.htm#caching-set)`.

1. Voer deze opdracht uit:
    
    `tsm data-access caching set -r <value>`
    
    Waarbij <value> een van deze opties is:
    
    - **laag of lege tekenreeks (")**. Dit is de standaardwaarde en deze geeft aan dat Tableau Server de cache moet configureren en altijd data uit de cache moet gebruiken, indien beschikbaar.
    - <value>. <value> geeft het maximale aantal minuten op dat data in de cache mogen worden opgeslagen.
    - **altijd** of **0** (nul). Deze waarden geven aan dat Tableau Server altijd de nieuwste data moet ophalen en dat de cache elke keer moet worden vernieuwd als een pagina opnieuw wordt geladen.
2. Pas wijzigingen toe met de opdracht `tsm pending-changes apply`. Hierdoor wordt Tableau Server opnieuw opgestart.