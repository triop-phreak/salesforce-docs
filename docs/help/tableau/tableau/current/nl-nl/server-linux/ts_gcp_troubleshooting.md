---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f48692d659689bf832f77ca13cf3e896cd1bde9e549a5b102c3c08d04a6a45ee
title: Problemen met Tableau Server op het Google Cloud Platform oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5aad3cc35d4b9e627a7de75deaacd943b329f7e32c6e1f3b215b21f14774b9a2
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server op het Google Cloud Platform oplossen

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Lees deze tips voor probleemoplossing als u problemen ondervindt met Tableau Server op uw VM (virtuele machine) van GCE (Google Compute Engine) of met het openen van Tableau Server na de installatie.

- **U hebt geen toegang tot de server via een externe browser**
    
    Een of meer van de volgende problemen kunnen ervoor zorgen dat u geen toegang hebt tot de server via een externe browser:
    
    - Meld u aan bij de instantie en controleer of de server actief is.
    - Controleer in de GCP Compute Engine-console of u een eindpunt hebt geconfigureerd dat HTTP-verkeer naar de instantie toestaat.
- **U ontvangt de volgende foutmelding: Tableau Server heeft geen licentie**
    
    Deze fout kan optreden als u instanties hebt afgesloten zonder eerst de licentie te deactiveren. Neem contact op met [de ondersteuning van Tableau](http://www.tableau.com/nl-nl/support/request).
- **Tableau Server gebruikt niet alle CPU-kernen**
    
    Een of meer van de volgende symptomen kunnen optreden bij het werken met de kerngebaseerde Tableau Server-licentieverlening:
    
    - Bij het installeren van Tableau Server toont het installatieprogramma mogelijk minder kernen dan verwacht op de computer waarop Tableau Server draait.
    - Op de pagina Licenties van Tableau Server is het aantal kernen dat onder 'Licenties in gebruik' wordt vermeld kleiner dan verwacht.
    - Als u `tsm licenses list` uitvoert, meldt Tableau Server mogelijk dat er minder kernen in gebruik zijn dan u zou verwachten.
    
    Zie [Niet alle kernen worden herkend door Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.