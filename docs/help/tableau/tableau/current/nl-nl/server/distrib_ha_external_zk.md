---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 322c87b54157296140656bcdc9b32846cf3b8161a0a80cb9a6914734fcb26e1c
title: Tableau Server configureren voor hoge beschikbaarheid met knooppunten met uitsluitend een coördinatieservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_ha_external_zk.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_ha_external_zk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdef0e611f1a104cb628fec3f3aa6e45340116cc365877269ef2a6447c2da794
description: Configure high availability with Coordination Service-only nodes for Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server configureren voor hoge beschikbaarheid met knooppunten met uitsluitend een coördinatieservice

De coördinatieservice is gebaseerd op [Apache Zookeeper](https://cwiki.apache.org/confluence/display/ZOOKEEPER/Index), een opensourceproject. De service coördineert de activiteiten op de server, garandeert een quorum in geval van een storing en dient als bron van 'waarheid' met betrekking tot de servertopologie, configuratie en status. De service wordt automatisch geïnstalleerd op het eerste Tableau Server\-knooppunt, maar er worden geen extra instanties geïnstalleerd als u meer knooppunten toevoegt. Omdat het succesvol functioneren van Tableau Server afhankelijk is van een goed functionerende coördinatieservice, raden wij u aan om bij serverinstallaties van drie of meer knooppunten extra instanties van de coördinatieservice toe te voegen door een nieuw coördinatieservice-ensemble te implementeren. Dit zorgt voor redundantie en verbeterde beschikbaarheid in het geval dat er problemen optreden met één instantie van de coördinatieservice.

De coördinatieservice kan een grote hoeveelheid I/O genereren terwijl deze communiceert met andere componenten van de server. Als u Tableau Server uitvoert op computers die voldoen aan de minimale hardwarevereisten of deze net overtreffen, kunt u daarom overwegen om Tableau Server te installeren in een configuratie die knooppunten met alleen coördinatieservices gebruikt. Dit betekent de coördinatieservice installeren op knooppunten waarop geen andere serverprocessen worden uitgevoerd en de coördinatieservice verwijderen van alle knooppunten waarop andere serverprocessen worden uitgevoerd. In deze procedure wordt uitgelegd hoe u dit doet. U kunt het coördinatieservice-ensemble ook uitvoeren op dezelfde knooppunten waarop andere Tableau Server-processen worden uitgevoerd. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server/nl-nl/distrib_ha_zk.htm) om te lezen hoe u dit doet.

## Vereiste

Voordat u verdergaat met de procedures in dit onderwerp, moet u aan de volgende vereisten voldoen:

- [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm): installeer Tableau op uw eerste knooppunt.
- [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm): installeer Tableau op minimaal twee extra knooppunten.

**Opmerking:** deze bewerking omvat stappen die u mogelijk moet uitvoeren via de TSM-opdrachtregel. Om de TSM-CLI te kunnen gebruiken, hebt u beheerdersrechten nodig voor de opdrachtregel op een van de knooppunten in uw installatie en TSM-beheerdersreferenties om TSM-opdrachten uit te voeren.

## Een ensemble implementeren op knooppunten met alleen een coördinatieservice

Eén manier om tegemoet te komen aan de grote I/O-impact van de coördinatieservice is door een ensemble te implementeren op knooppunten waarop alleen de coördinatieservice en de clustercontroller worden uitgevoerd. In de volgende stappen ziet u hoe u een coördinatieservice-ensemble implementeert op een Tableau Server\-cluster met meerdere knooppunten.

**Opmerking:** voor een kerngebaseerde Tableau Server-licentie tellen knooppunten met alleen een coördinatieservice niet mee voor het totale aantal gelicentieerde kernen.

1. Voeg extra knooppunten toe aan uw cluster.
    
    Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_additional_nodes.htm).
2. Als u de nieuwe knooppunten hebt toegevoegd met behulp van de TSM-CLI, moet u de knooppunten met clustercontroller configureren (deze stap is niet nodig als u de knooppunten hebt toegevoegd met behulp van de TSM-webinterface, omdat de clustercontroller automatisch wordt toegevoegd wanneer u een knooppunt toevoegt met de webinterface).
    
    Open op het eerste knooppunt een opdrachtprompt als beheerder.
3. Configureer vanaf het eerste knooppunt van de cluster de nieuwe knooppunten met een instantie van de clustercontroller:
    
    `tsm topology set-process -pr clustercontroller -n <node4> -c 1`
    
    `tsm topology set-process -pr clustercontroller -n <node5> -c 1`
    
    `tsm topology set-process -pr clustercontroller -n <node6> -c 1`
    
    Meld u aan als TSM-beheerder als u hierom wordt gevraagd.
4. Pas de configuratiewijzigingen toe. Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.
    
    `tsm pending-changes apply`
    
    Er wordt een waarschuwing weergegeven over het implementeren van een coördinatieservice-ensemble omdat u een cluster met meerdere knooppunten hebt geïmplementeerd. Als dit de enige waarschuwing is, kunt u deze veilig negeren met de optie `--ignore-warnings` om de configuratiewijzigingen toe te passen ondanks de waarschuwing.
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```
5. Controleer of alle knooppunten actief zijn:
    
    `tsm status -v`
6. Open op het eerste knooppunt van de cluster een terminalsessie en typ de volgende opdracht om Tableau Server te stoppen:
    
    `tsm stop`
7. Haal de knooppunt-ID's op voor elk knooppunt in het cluster:
    
    `tsm topology list-nodes -v`
8. Gebruik de opdracht `tsm topology deploy-coordination-service` om een nieuw coördinatieservice-ensemble toe te voegen door de coördinatieservice toe te voegen aan specifieke knooppunten. U moet de knooppunten opgeven waaraan de coördinatieservice moet worden toegevoegd. De opdracht maakt van het nieuwe ensemble ook het 'productie'-ensemble (het ensemble dat in gebruik is) en verwijdert het oude ensemble.
    
    **Opmerking:** er wordt een 'y/n’-prompt weergegeven, waarin wordt bevestigd dat de server opnieuw zal worden opgestart. Als u de opdracht zonder invoer wilt uitvoeren, voegt u de optie `--ignore-prompt` toe.
    
    Implementeer de coördinatieservice bijvoorbeeld op drie knooppunten van een cluster met zes knooppunten:
    
    `tsm topology deploy-coordination-service -n <node4,node5,node6>`
    
    Wacht tot de opdracht is voltooid en u terugkeert naar de systeemprompt.
9. Start Tableau Server:
    
    `tsm start`