---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd9cf4c339b46002be98be39d637fd99b4ed4500c2cacfb6ad9b0dc3e3b28383
title: "Optioneel: Client IP-overeenkomst configureren"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d47fab1ac42014d721ccdbf3ec54fd8dc7e29b4381a5394023a645f9f95aff79
description: Configure client IP matching for trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Optioneel: Client IP-overeenkomst configureren

Tableau Server houdt standaard geen rekening met het IP-adres van de webbrowser van de client bij het maken of benutten van tickets. Om dit te wijzigen, moet u twee dingen doen: een IP-adres opgeven met behulp van de `client_ip`\-parameter in het POST-verzoek waarmee het ticket wordt verkregen en de onderstaande stappen volgen om Tableau Server zo te configureren dat het IP-adres van de client wordt afgestemd.

1. Open TSM CLI en typ de volgende opdracht:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Typ vervolgens de volgende opdracht:
    
    tsm pending-changes apply 
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.