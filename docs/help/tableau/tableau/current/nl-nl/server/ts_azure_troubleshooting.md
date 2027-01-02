---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f0e8921a3636b48c860b189e9e2819102b33678db503042d9e6faca0d7e29cd
title: Problemen met Tableau Server op Microsoft Azure oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6970fd1008431abd61cce99d0fad75adad230cc3e5f45712b8b308320e9d995d
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server op Microsoft Azure oplossen

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Als u problemen ondervindt met Tableau Server op uw virtuele machine (VM) van Microsoft Azure, of met toegang tot Tableau Server na de installatie, bekijk dan deze tips voor het oplossen van problemen.

- **Kan geen verbinding maken met de VM met gebruik van RDP**
    
    Een of meer van de volgende problemen kunnen ervoor zorgen dat u geen verbinding kunt maken met uw VM via RDP:
    
    - Zorg ervoor dat u de juiste referenties gebruikt.
    - Kies de optie **Andere gebruiker** en voer daar uw referenties in.
    - Zorg ervoor dat u een gebruikersnaam gebruikt die geldig is op de VM van Microsoft Azure. Als u de instantie bijvoorbeeld met de beheerdersaccount **mijngebruiker** hebt gemaakt, voert u in het RDP-dialoogvenster **.\\mijngebruiker** in als gebruikersnaam.
- **Geen toegang tot de server via een externe browser**
    
    Een of meer van de volgende problemen kunnen ervoor zorgen dat u geen toegang hebt tot de server via een externe browser:
    
    - Meld u aan bij de instantie en controleer of de server actief is.
    - Open in de instantie een browser en ga lokaal naar de server (bijvoorbeeld via http://localhost of http://localhost:port, waarbij 'port' het poortnummer is waarop de server is geconfigureerd om te luisteren).
    - Controleer in het Microsoft Azure-dashboard of u een eindpunt hebt geconfigureerd dat HTTP-verkeer naar de instantie toestaat.
        
        **Opmerking:** u kunt het ping-hulpprogramma van Windows niet gebruiken om de verbinding met de instantie te testen. Het ping-hulpprogramma meldt altijd een time-out wanneer het via het openbare internet wordt gebruikt.
- **U ontvangt de volgende foutmelding: Tableau Server heeft geen licentie**
    
    Deze fout kan optreden als u instanties hebt afgesloten zonder eerst de licentie te deactiveren. Zie [Foutmelding Tableau Server is unlicensed na het opnieuw opstarten van een virtuele machine die Tableau Server host](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.

- **Tableau Server gebruikt niet alle CPU-kernen**
    
    Een of meer van de volgende symptomen kunnen optreden bij het werken met de kerngebaseerde Tableau Server-licentieverlening:
    
    - Bij het installeren van Tableau Server toont het installatieprogramma mogelijk minder kernen dan verwacht op de computer waarop Tableau Server draait.
    - Op de pagina Licenties van Tableau Server is het aantal kernen dat onder 'Licenties in gebruik' wordt vermeld kleiner dan verwacht.
    - Als u `tsm licenses list` uitvoert, meldt Tableau Server mogelijk dat er minder kernen in gebruik zijn dan u zou verwachten.
    
    Zie [Niet alle kernen worden herkend door Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.
- **Trage prestaties in Tableau Server geïnstalleerd op een VM van Microsoft Azure met Windows**
    
    Na de installatie van Tableau Server op een virtuele machine van Microsoft Azure kunnen er problemen met trage prestaties of systeeminstabiliteit optreden.
    
    - Controleer of de virtuele machine waarop Azure draait, voldoet aan de minimale systeemvereisten voor Tableau Server.
    - Voor optimale prestaties moet Tableau Server op schijven met een lage latentie worden geïnstalleerd. Zie [Hoogwaardige Premium Storage en beheerde schijven voor VM's](https://docs.microsoft.com/nl-nl/azure/storage/common/storage-premium-storage) op de website van Microsoft Azure voor meer informatie over het configureren van uw virtuele machine van Azure met schijven met lage latentie.