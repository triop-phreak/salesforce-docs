---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85b4301042a46591d49f15b4a01e95e75ec7ad9bf2e1c0ef9897da95ab25416d
title: Onafhankelijke gateway van Tableau Server verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9aeef9c093e976540bd3fd1f2bedb4ea93de6c7242905fcdf3c6bd2fb4709a2f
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
    
    Om onafhankelijke gateway van een Linux-computer te verwijderen, voert u het script `tableau-tsig-obliterate` uit in de directory `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>`. Hiermee wordt onafhankelijke gateway volledig van de computer verwijderd.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

Om een instantie van onafhankelijke gateway te verwijderen, verwijdert u het uit de servercluster met behulp van TSM en vervolgens, nadat Tableau Server volledig opnieuw is geconfigureerd, verwijdert u onafhankelijke gateway van de computer waarop het is geïnstalleerd. Wanneer u TSM gebruikt om de instantie te verwijderen uit Tableau Server, verstuurt TSM geen communicatie meer naar de onafhankelijke gateway-instantie, waardoor de onafhankelijke gateway niet op de hoogte is van eventuele configuratiewijzigingen. De onafhankelijke gateway blijft echter reageren op basis van de laatst bekende configuratie en Tableau Server blijft die reacties accepteren. U moet ook de onafhankelijke gateway-instantie verwijderen van de computer waarop deze wordt uitgevoerd.