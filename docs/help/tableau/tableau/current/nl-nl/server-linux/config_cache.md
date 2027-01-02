---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8130514d46010c6a39a91dfd287de098021738be14b8f76c76f6bd0ddae39296
title: Datacache configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55eac82ccc176f4f5f0d197c46586d91da60874415186608885af7e867ef6c5a
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datacache configureren

Weergaven die op Tableau Server zijn gepubliceerd, zijn interactief en hebben soms een liveverbinding met een database. Terwijl gebruikers in een webbrowser met de weergaven communiceren, worden de opgevraagde data opgeslagen in een cache. Bij volgende bezoeken worden de data uit deze cache gehaald, als deze beschikbaar is. Tableau Server zal data standaard zo lang mogelijk in de cache opslaan en hergebruiken. U kunt dit gedrag wijzigen door de cachingoptie te configureren met behulp van de opdracht `[tsm data-access caching set](https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm#caching-set)`.

1. Voer deze opdracht uit:
    
    `tsm data-access caching set -r <value>`
    
    Waarbij <value> een van deze opties is:
    
    - **laag of lege tekenreeks (")**. Dit is de standaardwaarde en deze geeft aan dat Tableau Server de cache moet configureren en altijd data uit de cache moet gebruiken, indien beschikbaar.
    - <value>. <value> geeft het maximale aantal minuten op dat data in de cache mogen worden opgeslagen.
    - **altijd** of **0** (nul). Deze waarden geven aan dat Tableau Server altijd de nieuwste data moet ophalen en dat de cache elke keer moet worden vernieuwd als een pagina opnieuw wordt geladen.
2. Pas wijzigingen toe met de opdracht `tsm pending-changes apply`. Hierdoor wordt Tableau Server opnieuw opgestart.