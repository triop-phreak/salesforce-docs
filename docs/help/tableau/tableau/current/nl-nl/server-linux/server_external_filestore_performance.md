---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0927e3cc542649a7f840b97a1db9334f40e17049b7bc0af0b1ed866abebbd2a3
title: Prestatieoverwegingen voor extern bestandsarchief
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2701c5d1721d20ec6701f05177610fe0af5b746ba6d027b8e9e6f13473a1a92e
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestatieoverwegingen voor extern bestandsarchief

In dit onderwerp worden de factoren beschreven waarmee u rekening moet houden wanneer u Extern bestandsarchief gebruikt om optimale prestaties te garanderen.

In dit scenario, waarbij File Store extern van Tableau Server is geconfigureerd, slaat u de extracten op een netwerkshare op. Dit betekent dat Tableau Server via het netwerk toegang heeft tot deze data. Voor optimale prestaties raden wij het volgende aan:

- Gebruik een opslagsysteem van bedrijfskwaliteit voor betrouwbaarheid en hoge prestaties bij datatoegang.
- Het opslagsysteem ondersteunt voldoende lees-IOPS:
    - Gebruik Solid State-stations. Als het gebruik van draaiende stations de enige optie is, gebruik dan de snelste en zoveel mogelijk.
- De netwerkinfrastructuur ondersteunt het volgende:
    
    - Minimaal 10 GB Ethernet ter ondersteuning van snelle dataoverdracht tussen Tableau Server en het opslagsysteem.
    - Maximaal 10 milliseconden opslaglatentie tussen Tableau Server en het opslagsysteem.
    
    De bovenstaande aanbevelingen zijn gebaseerd op tests die zijn uitgevoerd door het Tableau-team. Uw vereisten en prestaties kunnen verschillen. Wij raden u sterk aan om zelf benchmarks te creëren voor de beoordeling van de prestaties te beoordelen en het vaststellen van de vereiste resources.
    
    Houd bij het maken van benchmarks rekening met de algehele prestaties van Tableau Server, waarbij de laadtijden van werkmappen een van de belangrijkste meetwaarden is. Dit is vooral relevant voor deze configuratie, omdat Extern bestandsarchief vooral invloed heeft op werkmappen die op extracten zijn gebaseerd.
    
    U kunt [TabJolt](https://github.com/tableau/tabjolt) gebruiken om uw benchmarks te maken.

## Wie kan dit doen?

Tableau Server-beheerders controleren de prestaties van Tableau Server. Er zijn echter netwerk-, hardware- en opslagproblemen waarbij toegang nodig kan zijn tot configuratiewijzigingen in deze resources. Als u geen toegang hebt tot deze resources, kunt u er ook voor kiezen om samen te werken met de netwerkbeheerder om wijzigingen door te voeren.