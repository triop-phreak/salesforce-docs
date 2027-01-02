---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6de5c6a6c1154dde4b169c6ab45a5cc96e39b6aa7f823ef3b5c0afc26d3a99b9
title: Een knooppunt verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/distrib_worker_remove.md
canonical_url: https://help.tableau.com/current/server/nl-nl/distrib_worker_remove.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ba04fbe7e21f95fb84b835c56f9dbb990362998689cde8f9db9f5b65885ca0a
description: Remove an unneeded node from a Tableau Server installation to free resources.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een knooppunt verwijderen

Als uw Tableau Server-installatie een knooppunt bevat dat u niet langer nodig hebt, kunt u dit verwijderen om de installatie te vereenvoudigen en om de hardwarebronnen op dat knooppunt vrij te maken.

**Opmerking:** als u Resource Monitoring Tool van Tableau Agent op dit knooppunt hebt geïnstalleerd, moet u deze verwijderen uit de Resource Monitoring Tool Masterserveromgeving. Zie [Wijzigingen in Tableau Servertopologie](https://help.tableau.com/current/server/nl-nl/rmt-tableau-server-topology-changes.htm) voor meer informatie.

## Vereisten voor het verwijderen van een knooppunt

Er zijn voorwaarden waaraan u moet voldoen voordat u een knooppunt uit uw Tableau Server-cluster kunt verwijderen. Als uw knooppunt bepaalde beperkingen heeft, moet u deze aanpakken voordat u het knooppunt kunt verwijderen. Het gaat om beperkingen zoals controleren dat het knooppunt met minimaal één proces is toegevoegd en dat het knooppunt geen processen bevat die ook op een ander knooppunt zijn geïnstalleerd.

Als een van de volgende configuratiebeperkingen van toepassing is, moet u actie ondernemen voordat u het knooppunt kunt verwijderen:

- Als het knooppunt zojuist is toegevoegd via de web-UI, moet u de openstaande wijzigingen toepassen voordat u het kunt verwijderen. Als u het via de opdrachtregel hebt toegevoegd, moet u het met ten minste één proces configureren voordat u het kunt verwijderen.
- Als het knooppunt de enige opslagplaats-instantie bevat, moet u de opslagplaats naar een ander knooppunt verplaatsen. Zie [Het opslagplaatsproces verplaatsen](https://help.tableau.com/current/server/nl-nl/distrib_rep_move.htm) (in het Engels).
- Als de enige instantie van het bestandsarchief op het knooppunt wordt uitgevoerd, moet u het bestandsarchief naar een ander knooppunt verplaatsen. Zie [Het bestandsopslagproces verplaatsen](https://help.tableau.com/current/server/nl-nl/distrib_de_move.htm) (in het Engels).
- Als een instantie van de coördinatieservice op het knooppunt wordt uitgevoerd, moet u een nieuw coördinatieservice-ensemble implementeren waarin dat knooppunt niet aanwezig is. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server/nl-nl/distrib_ha_zk.htm) (in het Engels).
- Als de berichtenservice op het knooppunt wordt uitgevoerd, moet u de berichtenservice naar een ander knooppunt verplaatsen. Zie [Het berichtenserviceproces verplaatsen](https://help.tableau.com/current/server/nl-nl/distrib_msg_svc_move.htm) (in het Engels).

> [!IMPORTANT]
> 
> **Belangrijk:** gebruik niet het script `tableau-server-obliterate``.cmd` om een knooppunt te verwijderen. Verwijder eerst het knooppunt met behulp van de TSM-gebruikersinterface of de opdracht tsm topology remove-nodes. Hierdoor blijft de rest van het cluster in een goede staat. Als u het knooppunt later opnieuw aan het cluster wilt toevoegen, voert u het script `tableau-server-obliterate``.cmd` op het knooppunt uit om Tableau volledig te verwijderen. Nadat u Tableau uit het knooppunt hebt verwijderd, start u de computer opnieuw op en voegt u het knooppunt weer toe volgens de normale stappen voor het toevoegen en configureren van een knooppunt. Zie [Tableau Server van de computer verwijderen](https://help.tableau.com/current/server/nl-nl/remove_tableau.htm) voor meer informatie over het uitvoeren van het script.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Configuratie en vervolgens onder het knooppunt dat u wilt verwijderen op Knooppunt verwijderen:
    
    ![De knop Knooppunt verwijderen.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-remove-node-btn.png)
    
    Als een configuratiebeperking u niet toestaat het knooppunt te verwijderen (als het bijvoorbeeld een bestandsarchief bevat dat eerst buiten gebruik moet worden gesteld), wordt hierover een bericht weergegeven. Zie **Vereisten** hierboven voor meer informatie.
    
    **Opmerking:** als u het knooppunt zojuist hebt toegevoegd en het nog niet hebt geconfigureerd, moet u eerst de openstaande wijzigingen toepassen voordat u het knooppunt kunt verwijderen.
3. Klik rechtsboven op Wijzigingen in behandeling en Wijzigingen toepassen en opnieuw starten.

Gebruik de opdracht `[tsm topology remove-nodes](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#TSMRemoveNodes)` om een knooppunt uit een cluster te verwijderen.

Om een knooppunt uit een cluster te verwijderen, moet het op een bepaald moment in het verleden met een proces zijn geconfigureerd. Als u een knooppunt hebt toegevoegd met de CLI en dit wilt verwijderen, maar nog geen processen hebt geconfigureerd, moet u er een proces aan toevoegen, de opdracht `[tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply)` uitvoeren en vervolgens het knooppunt verwijderen. U kunt bijvoorbeeld één exemplaar van Clustercontroller aan het knooppunt toevoegen: `tsm topology set-process -n <nodeID> -pr clustercontroller -c 1`.

Als u een knooppunt verwijdert dat u via de gebruikersinterface voor het web hebt toegevoegd, wordt het Cluster Controller-proces automatisch toegevoegd. Dan hoeft u dit niet toe te voegen voordat u het knooppunt verwijdert.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt dat u wijzigt:
    
    `tsm topology list-nodes -v`
3. Een knooppunt verwijderen met de opdracht remove-nodes.
    
    Om bijvoorbeeld `node2` uit een bestaand cluster te verwijderen:
    
    `tsm topology remove-nodes --node-names "node2"`
    
    Als een configuratiebeperking u niet toestaat het knooppunt te verwijderen (als het bijvoorbeeld een bestandsarchief bevat dat eerst buiten gebruik moet worden gesteld), wordt hierover een bericht weergegeven. Zie **Vereisten** hierboven voor meer informatie.
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`