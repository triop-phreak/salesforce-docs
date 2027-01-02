---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 156958cffcadc2f0cc32e5dc3b87111c53717fef25689d50b1037eadeca2253a
title: Datacache configureren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 456a69331964f900ea30a83f2164c37f32373d143423b91176e2ff35eaf6b575
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datacache configureren

Weergaven die op Tableau Server zijn gepubliceerd, zijn interactief en hebben soms een liveverbinding met een database. Terwijl gebruikers in een webbrowser met de weergaven communiceren, worden de opgevraagde data opgeslagen in een cache. Bij volgende bezoeken worden de data uit deze cache gehaald, als deze beschikbaar is. Tableau Server zal data standaard zo lang mogelijk in de cache opslaan en hergebruiken. U kunt dit gedrag wijzigen door de cachingoptie te configureren met behulp van de opdracht `[tsm data-access caching set](https://help.tableau.com/v0.0/server-linux/nl-nl/cli_data-access.htm#caching-set)`.

1. Voer deze opdracht uit:
    
    `tsm data-access caching set -r <value>`
    
    Waarbij <value> een van deze opties is:
    
    - **laag of lege tekenreeks (")**. Dit is de standaardwaarde en deze geeft aan dat Tableau Server de cache moet configureren en altijd data uit de cache moet gebruiken, indien beschikbaar.
    - <value>. <value> geeft het maximale aantal minuten op dat data in de cache mogen worden opgeslagen.
    - **altijd** of **0** (nul). Deze waarden geven aan dat Tableau Server altijd de nieuwste data moet ophalen en dat de cache elke keer moet worden vernieuwd als een pagina opnieuw wordt geladen.
2. Pas wijzigingen toe met de opdracht `tsm pending-changes apply`. Hierdoor wordt Tableau Server opnieuw opgestart.