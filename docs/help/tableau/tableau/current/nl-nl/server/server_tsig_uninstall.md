---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 073306e54dae9c54298bf99f2e3a71a425f7136c40338021fa61d0b8310fccd3
title: Onafhankelijke gateway van Tableau Server verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1abdae0eac40174ef1620b5fd0fe1fdb9a8400c8545563c37d0fde4fab23dba2
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Onafhankelijke gateway van Tableau Server verwijderen

In dit onderwerp wordt het verwijderproces van onafhankelijke gateway van Tableau Server beschreven.

## Onafhankelijke gateway verwijderen

Het verwijderen van onafhankelijke gateway bestaat uit twee stappen:

1. Schakel de onafhankelijke gateway-instantie in Tableau Server uit met behulp van TSM.
    
    Om onafhankelijke gateway in Tableau Server uit te schakelen, voert u deze opdracht uit bij de opdrachtprompt van het eerste Tableau Server-knooppunt:
    
    tsm topology external-services gateway disable
2. Verwijder de onafhankelijke gateway-instantie die u wilt upgraden van de computer waarop deze wordt uitgevoerd.
    
    Om onafhankelijke gateway van een Windows-computer te verwijderen, voert u het installatieprogramma uit en selecteert u Verwijderen. Zodra het installatieprogramma is voltooid, wordt onafhankelijke gateway verwijderd.

Om een instantie van onafhankelijke gateway te verwijderen, verwijdert u het uit de servercluster met behulp van TSM en vervolgens, nadat Tableau Server volledig opnieuw is geconfigureerd, verwijdert u onafhankelijke gateway van de computer waarop het is geïnstalleerd. Wanneer u TSM gebruikt om de instantie te verwijderen uit Tableau Server, verstuurt TSM geen communicatie meer naar de onafhankelijke gateway-instantie, waardoor de onafhankelijke gateway niet op de hoogte is van eventuele configuratiewijzigingen. De onafhankelijke gateway blijft echter reageren op basis van de laatst bekende configuratie en Tableau Server blijft die reacties accepteren. U moet ook de onafhankelijke gateway-instantie verwijderen van de computer waarop deze wordt uitgevoerd.