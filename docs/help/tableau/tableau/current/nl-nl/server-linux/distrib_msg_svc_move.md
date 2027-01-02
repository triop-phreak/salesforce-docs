---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba9bfc6eeb74e2cffd528716b6d33b0888b51d9c4ac9ff1ffd3c7daf4ff12b1e
title: Het berichtenserviceproces verplaatsen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/distrib_msg_svc_move.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/distrib_msg_svc_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee7b05580e632ebe0e5f5ae9775d641f92b107393c6b4e7f0d44f40f25eb4479
description: Move the Messaging Service process between Tableau Server nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het berichtenserviceproces verplaatsen

In dit artikel wordt ervan uitgegaan dat u Tableau Server op een eerste knooppunt en ten minste één extra knooppunt hebt geïnstalleerd. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie over het toevoegen van knooppunten aan Tableau Server.

U kunt een instantie van de berichtenservice niet verwijderen als dit de enige instantie op de server is. U kunt Tableau Server niet uitvoeren zonder één instantie van de berichtenservice. Dit betekent dat als u de berichtenservice moet verplaatsen of als u een serverknooppunt verwijdert dat als host fungeert voor de berichtenservice, u de service eerst naar een ander knooppunt moet verplaatsen.

U kunt de berichtenservice eenvoudig verplaatsen in drie stappen:

- Verwijder de oorspronkelijke instantie van de berichtenservice.
- Voeg een nieuwe instantie van de berichtenservice toe.
- Pas de lopende wijzigingen toe.

### Het verplaatsen van de berichtenservice

1. Controleer in TSM, op het tabblad Status, of alle processen actief zijn.
2. Klik op het tabblad Configuratie.
3. Schakel voor het knooppunt waarvan u de berichtenservice verwijdert het selectievakje Berichtenservice uit.
    
    Hiermee wordt de knop Lopende wijzigingen geactiveerd, maar in Lopende wijzigingen wordt een foutbericht weergegeven met de melding dat de berichtenservice (activemqserver) zich op geen enkel knooppunt bevindt. U kunt pas weer lopende wijzigingen toepassen als u de service aan een ander knooppunt hebt toegevoegd.
4. Schakel voor het knooppunt waaraan u de berichtenservice toevoegt het selectievakje Berichtenservice in.
5. Klik op Lopende wijzigingen bovenaan de pagina.
6. Klik op Wijzigingen toepassen en opnieuw starten en Bevestigen om het opnieuw starten van Tableau Server te bevestigen.

### Het verplaatsen van de berichtenservice

1. Open een terminalsessie op het eerste knooppunt.
2. Zoek de knooppunt-ID voor de knooppunten die u wijzigt:
    
    `tsm topology list-nodes -v`
3. Verwijder de berichtenservice van één knooppunt:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 0
4. Voeg de berichtenservice toe aan een ander knooppunt:
    
    tsm topology set-process -n <nodeID> -pr activemqserver -c 1
5. Pas de configuratiewijzigingen toe:
    
    `tsm pending-changes apply`
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.