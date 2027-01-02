---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5498e47559861a390b9ab6cb02fdc6c5d12ee040363427f7828d1ed1d5f8132e
title: Problemen met Tableau Server op AWS oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ts_aws_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ts_aws_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d89c6b2bfcfab7116be3d4f50f1a5682b9c47ba6acccd47860c87ce00a632a2b
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met Tableau Server op AWS oplossen

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server-linux/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Volg de suggesties in dit onderwerp om veelvoorkomende problemen met Tableau Server op te lossen wanneer deze is geïnstalleerd op een Amazon EC2-instantie in de AWS-cloud.

- **TSM CLI werkt niet vanaf extra knooppunten**
    
    De TSM-opdrachtregelinterface is zo ontworpen dat u tsm-opdrachten kunt uitvoeren vanaf elk knooppunt in een servercluster door de optie `-s` toe te voegen om de naam of het IP-adres van het eerste knooppunt op te geven. Het volgende symptoom kan optreden bij het uitvoeren van TSM-opdrachten vanaf meerdere knooppunten in AWS:
    
    - Bij het uitvoeren van een tsm-opdracht met de optie `-s`, kan een bericht het volgende weergeven:
        
        `Unable to verify the server's HTTPS certificate.`
        
        Om TSM vanaf de opdrachtregel uit te voeren vanaf een ander knooppunt dan het oorspronkelijke knooppunt, moet u de schakelaar `-s` en het privé-IP-adres van het initiële knooppunt gebruiken.
- **Tableau Server gebruikt niet alle CPU-kernen**
    
    Een of meer van de volgende symptomen kunnen optreden bij het werken met de kerngebaseerde Tableau Server-licentieverlening:
    
    - Bij het installeren van Tableau Server toont het installatieprogramma mogelijk minder kernen dan verwacht op de computer waarop Tableau Server draait.
    - Op de pagina Licenties van Tableau Server is het aantal kernen dat onder 'Licenties in gebruik' wordt vermeld kleiner dan verwacht.
    - Als u `tsm licenses list` uitvoert, meldt Tableau Server mogelijk dat er minder kernen in gebruik zijn dan u zou verwachten.
    
    Zie [Niet alle kernen worden herkend door Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=nl-nl) (in het Engels) voor meer informatie.
- **Er is sprake van hoge I/O-latentie**
    
    Door de prestatie-instelling van de driver in te stellen op **Betere prestaties**, kunt u betere resultaten behalen.