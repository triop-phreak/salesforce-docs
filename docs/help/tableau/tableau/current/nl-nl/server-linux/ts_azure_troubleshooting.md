---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adcc3e9cb883df20dd24715b35cc04f24c26f80c26de08dc4bddda74037a6be7
title: Problemen met Tableau Server op Microsoft Azure oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89199a29632a73d3608c60500117779eeb55e6aa4cf2270a9c72728b64890b9c
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server op Microsoft Azure oplossen

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Als u problemen ondervindt met Tableau Server op uw virtuele machine (VM) van Microsoft Azure, of met toegang tot Tableau Server na de installatie, bekijk dan deze tips voor het oplossen van problemen.

- **Geen toegang tot de server via een externe browser**
    
    Een of meer van de volgende problemen kunnen ervoor zorgen dat u geen toegang hebt tot de server via een externe browser:
    
    - Meld u aan bij de instantie en controleer of de server actief is.
    - Controleer in het Microsoft Azure-dashboard of u een eindpunt hebt geconfigureerd dat HTTP-verkeer naar de instantie toestaat.
- **U ontvangt de volgende foutmelding: Tableau Server heeft geen licentie**
    
    Deze fout kan optreden als u instanties hebt afgesloten zonder eerst de licentie te deactiveren. Zie [Foutmelding Tableau Server is unlicensed na het opnieuw opstarten van een virtuele machine die Tableau Server host](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.

- **Tableau Server gebruikt niet alle CPU-kernen**
    
    Een of meer van de volgende symptomen kunnen optreden bij het werken met de kerngebaseerde Tableau Server-licentieverlening:
    
    - Bij het installeren van Tableau Server toont het installatieprogramma mogelijk minder kernen dan verwacht op de computer waarop Tableau Server draait.
    - Op de pagina Licenties van Tableau Server is het aantal kernen dat onder 'Licenties in gebruik' wordt vermeld kleiner dan verwacht.
    - Als u `tsm licenses list` uitvoert, meldt Tableau Server mogelijk dat er minder kernen in gebruik zijn dan u zou verwachten.
    
    Zie [Niet alle kernen worden herkend door Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.