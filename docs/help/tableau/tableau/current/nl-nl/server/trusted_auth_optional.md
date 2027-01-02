---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 141f9163d8bf3cc24d6596ab7d7e47b9a811c952df575cb4238c902942b42191
title: "Optioneel: Client IP-overeenkomst configureren"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 392defc2c51daba012d6d1d397666f9c26f2f6f0239b2d54d5a135a409b0aa5d
description: Configure client IP matching for trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Optioneel: Client IP-overeenkomst configureren

Tableau Server houdt standaard geen rekening met het IP-adres van de webbrowser van de client bij het maken of benutten van tickets. Om dit te wijzigen, moet u twee dingen doen: een IP-adres opgeven met behulp van de `client_ip`\-parameter in het POST-verzoek waarmee het ticket wordt verkregen en de onderstaande stappen volgen om Tableau Server zo te configureren dat het IP-adres van de client wordt afgestemd.

1. Open TSM CLI en typ de volgende opdracht:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Typ vervolgens de volgende opdracht:
    
    tsm pending-changes apply 
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.