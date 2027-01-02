---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3452fb042d0ed2e62d33a24a26197f23c3f8f298d3be0a50b40caf6513fec74e
title: Clientbestandsservice configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_cfs.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a63a30913af28159209c005088ce8785544bb03ef11e094ba0b8c08d4dc5b79
description: Configure the Client File Service on additional nodes to manage shared files in a cluster.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Clientbestandsservice configureren

De clientbestandsservice beheert de meeste gedeelde bestanden in een cluster met meerdere knooppunten. Zo worden verificatiegerelateerde certificaten, sleutels en bestanden (OpenID, tweezijdige SSL, SAML en Kerberos) en aanpassingsbestanden beheerd door de clientbestandsservice.

Wanneer u Tableau Services Manager (TSM) en Tableau Server voor het eerst installeert, wordt er één instantie van de clientbestandsservice geconfigureerd op het eerste knooppunt. U kunt en moet extra instanties op andere knooppunten configureren.

Zie [Tableau Server - Clientbestandsservice](https://help.tableau.com/current/server/nl-nl/server_process_cfs.htm) Als in een cluster een knooppunt mislukt waarop uw enige exemplaar van CFS wordt uitgevoerd, gaan alle bestanden die door CFS worden beheerd verloren. U dient die bestanden in CFS opnieuw in te vullen door certificaten en aangepaste afbeeldingen opnieuw te importeren en eventuele gerelateerde configuratiewijzigingen aan te brengen.voor een lijst met bestanden die door CFS worden beheerd.

Houd rekening met de volgende beperkingen en aanbevelingen:

- Er moet ten minste één instantie van de clientbestandsservice zijn voor elke Tableau Server-installatie. U kunt niet alle instanties van de clientbestandsservice verwijderen.
- We raden u aan niet meer dan één instantie per knooppunt te configureren. Extra instanties bieden geen enkel voordeel en zouden een verspilling van resources zijn.
- We raden u aan een instantie van de clientbestandsservice te configureren op elk knooppunt waarop u de coördinatieservice implementeert. Dit zorgt voor redundantie en helpt Tableau Server te beschermen tegen onverwachte fouten als een knooppunt uitvalt.

In dit artikel wordt uitgelegd hoe u een instantie van de clientbestandsservice toevoegt of verwijdert. U kunt de clientbestandsservice niet configureren via de webinterface. U moet de CLI gebruiken om de clientbestandsservice toe te voegen of te verwijderen. De procedure is dezelfde als die u gebruikt voor het toevoegen van een proces aan een knooppunt.

## Clientbestandsservice op extra knooppunten configureren

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt waaraan u de clientbestandsservice wilt toevoegen:
    
    `tsm topology list-nodes -v`
3. Voeg de clientbestandsservice aan het knooppunt toe door het knooppunt, het proces en één instantie op te geven.
    
    Met deze opdracht voegt u bijvoorbeeld twee instanties van de clientbestandsservice aan node2 (knooppunt2) toe:
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    Als u probeert een instantie van de clientbestandsservice toe te voegen aan een knooppunt dat al is geconfigureerd met de clientbestandsservice, wordt u via een foutmelding geïnformeerd dat er al een instantie op het knooppunt aanwezig is.
    
    Om de clientbestandsservice aan meer knooppunten toe te voegen, herhaalt u deze stap voor elk knooppunt.
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`