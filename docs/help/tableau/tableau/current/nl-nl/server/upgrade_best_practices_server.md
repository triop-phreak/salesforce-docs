---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d3e53f74c33e3381e9a849b47ab775c1b512595fc2476da17d224c4498d6f94
title: Best practices voor het bijwerken van uw Tableau Server-computer
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1e8f3574babc1d9d8c7e3db1140a7132ce1fc4ab23555f2499ad62554cb38ae
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het bijwerken van uw Tableau Server-computer

In dit onderwerp worden de stappen beschreven voor het uitvoeren van kleine versie-upgrades of patches op een computer waarop Tableau Server wordt uitgevoerd.

**Belangrijk:** grote upgrades van elke belangrijke versie van het besturingssysteem of de kernel van het Linux-systeem (bijvoorbeeld: van Windows 2019 naar Windows 2022) moeten worden uitgevoerd volgens de blauwe/groene richtlijnen. **Voer geen grote versie-upgrade rechtstreeks uit op een computer waarop Tableau Server al wordt uitgevoerd.** Zelfs als u de onderstaande stappen volgt, komt Tableau Server in een onstabiele staat, als de server al kan worden gestart.  
  
**Als u een grote versie-upgrade van het besturingssysteem rechtstreeks uitvoert op een computer waarop Tableau Server wordt uitgevoerd, wordt uw Tableau Server-installatie niet meer ondersteund.**  
  
Zie [Een Blauw/Groen-benadering gebruiken bij het upgraden van Tableau Server](https://help.tableau.com/current/server/nl-nl/server-upgrade-blue-green.htm) (in het Engels) voor informatie over blauwe/groene upgrades.

Om een kleine versie-update of patch uit te voeren van het besturingssysteem of de Linux-kernel van een computer waarop Tableau Server wordt uitgevoerd, doet u het volgende:

1. Gebruik TSM om Tableau Server te stoppen:
    
    Typ op de opdrachtprompt: `tsm stop` en wacht tot alle services volledig zijn gestopt.
2. Stop de TSM-beheerservices door het `stop-administrative-services`\-script uit te voeren. Standaard is dit:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Voer de patch van het besturingssysteem uit voor alle knooppunten in het cluster. Doe dit volgens de instructies van uw IT-team of de leverancier van het besturingssysteem.
4. Als voor het uitvoeren van de patch het besturingssysteem opnieuw moet worden gestart, zorg er dan voor dat alle hosts in het Tableau Server-cluster opnieuw zijn gestart voordat u Tableau Server opnieuw start.
5. Start Tableau Server met TSM:
    
    Typ op de opdrachtprompt `tsm start` en wacht tot alle services volledig zijn gestart.