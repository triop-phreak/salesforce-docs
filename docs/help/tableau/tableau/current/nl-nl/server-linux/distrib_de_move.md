---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 986aedd863e6b72f42c19d493c70146fb32ffb652c185ea84cae0496bf1915b6
title: Het bestandsopslagproces verplaatsen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/distrib_de_move.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/distrib_de_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02ca9d05251f255818ca4a6ce1c9ba0c214811dca633ecc9e615db4c509efbfc
description: Add, decommission, or move the File Store process across Tableau Server nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het bestandsopslagproces verplaatsen

In dit onderwerp wordt het bestandsarchiefproces beschreven wanneer dit is geconfigureerd om lokaal in Tableau Server te worden uitgevoerd. Het bestandsarchief kan echter zowel lokaal als buiten Tableau Server worden uitgevoerd. Zie [Extern bestandsarchief Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm) voor meer informatie over het externe bestandsarchief voor Tableau Server.

U kunt een instantie van het bestandsarchief niet verwijderen, als dit de enige instantie op de server is. Als u Tableau Server wilt uitvoeren, moet er ten minste één instantie van het bestandsarchief zijn. Dit betekent dat als u het bestandsarchief moet verplaatsen, of als u een serverknooppunt verwijdert dat als host fungeert voor de enige instantie van het bestandsarchief, u eerst het bestandsarchief naar een ander knooppunt moet verplaatsen.

Het verplaatsen van het bestandsarchief vindt plaats in twee fasen:

- Een tweede instantie van het bestandsarchief toevoegen (als er nog geen tweede instantie is).
- Het buiten gebruik stellen en verwijderen van de oorspronkelijke instantie van het bestandsarchief.

In dit artikel wordt ervan uitgegaan dat u Tableau Server op een eerste knooppunt en ten minste één extra knooppunt hebt geïnstalleerd. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie over het toevoegen van knooppunten aan Tableau Server.

### Een tweede instantie van Bestandsarchief toevoegen

Bij deze procedure wordt ervan uitgegaan dat u een extra knooppunt hebt toegevoegd. Zie [Extra knooppunten installeren en configureren](https://help.tableau.com/current/server-linux/nl-nl/install_additional_nodes.htm) voor meer informatie over het toevoegen van knooppunten aan Tableau Server.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Configuratie.
3. Selecteer Bestandsarchief voor het knooppunt waaraan u een instantie van Bestandsarchief wilt toevoegen.
    
    Als u Bestandsarchief aan een knooppunt toevoegt, wordt er ook een instantie van de data-engine toegevoegd als die nog niet aanwezig is op het knooppunt.
4. Klik op Lopende wijzigingen boven aan de pagina:
    
    ![De werkbalk van Tableau Server Manager geeft aan dat er wijzigingen in behandeling zijn.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-ui-pending-changes-btn.png)
    
    De lijst met lopende wijzigingen wordt weergegeven.
    
    Er wordt een waarschuwing voor het coördinatieservice-ensemble weergegeven omdat u een cluster met drie knooppunten configureert. U kunt doorgaan. In een volgende stap implementeert u een coördinatieservice-ensemble.
5. Klik op Wijzigingen toepassen en opnieuw starten en Bevestigen om het opnieuw starten van Tableau Server te bevestigen.

### Een instantie van het bestandsarchief buiten gebruik stellen en verwijderen

1. Controleer in TSM, op het tabblad Status, of alle processen actief zijn.
2. Klik op het tabblad Configuratie.
3. Schakel het selectievakje Bestandsarchief uit voor het knooppunt waarvan u Bestandsarchief verwijdert.
    
    U wordt vervolgens gewaarschuwd dat Bestandsarchief buiten gebruik wordt gesteld voordat het wordt verwijderd. U kunt een instantie van Bestandsarchief pas verwijderen als het buiten gebruik is gesteld. Klik op OK om het bestandsarchief buiten gebruik te stellen en te verwijderen. De data-engine wordt ook verwijderd, tenzij er een instantie van een van de volgende processen op het knooppunt is geïnstalleerd: VizQL Server, Toepassingsserver (Vizportal), Data Server of Backgrounder.
4. Als u Bestandsarchief verwijdert van een knooppunt waarop ook de TSM-beheercontroller aanwezig is (meestal het eerste knooppunt), wordt u gewaarschuwd voor de gevolgen voor de back-upprestaties van de server.
    
    Klik op Doorgaan om Bestandsarchief buiten gebruik te stellen.
5. Klik op het tabblad Status om de status van de buitengebruikstelling te bekijken. Wanneer de instantie van Bestandsarchief is gemarkeerd als 'Klaar voor verwijdering', kunt u doorgaan.
    
    ![Bericht dat aangeeft dat het bestandsarchief klaar is om te worden verwijderd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-file-store-ready-for-removal.png)
6. Klik op Lopende wijzigingen bovenaan de pagina.
    
    Opmerking: als u een cluster met drie of vijf knooppunten configureert, wordt er een waarschuwing voor het coördinatieservice-ensemble weergegeven. U kunt in een aparte stap lopende wijzigingen blijven toepassen en een coördinatieservice-ensemble implementeren. Zie [Een coördinatieservice-ensemble implementeren](https://help.tableau.com/current/server-linux/nl-nl/distrib_ha_zk.htm) voor meer informatie over het implementeren van een coördinatieservice-ensemble.
7. Klik op Wijzigingen toepassen en opnieuw starten en Bevestigen om het opnieuw starten van Tableau Server te bevestigen.

### Een tweede instantie van het bestandsarchief toevoegen

1. Maak een volledige back-up van Tableau Server. Zie [Back-up maken van Tableau Server-data](https://help.tableau.com/current/server-linux/nl-nl/db_backup.htm) voor meer informatie.
2. Voeg het bestandsarchief toe aan een tweede knooppunt.
    
    `tsm topology set-process -n <nodeID> -pr filestore -c 1`
    
    Het bestandsarchief wordt automatisch toegevoegd. Er wordt ook een data-engine toegevoegd als deze nog niet op het knooppunt aanwezig is.
    
    Pas de configuratiewijzigingen toe:
    
    `tsm pending-changes apply`
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.
3. Controleer de status van de instantie van het nieuwe bestandsarchief.
    
    `tsm status -v`
    
    Wacht tot het nieuwe bestandsarchief is gesynchroniseerd met het bestandsarchief op het eerste knooppunt. Wanneer de synchronisatie is voltooid, heeft het nieuwe bestandsarchief de status 'actief' in plaats van 'wordt gesynchroniseerd'.

### Een instantie van Bestandsarchief buiten gebruik stellen en verwijderen

Wanneer u eenmaal een tweede instantie van Bestandsarchief hebt geïnstalleerd en gesynchroniseerd, kunt u de oorspronkelijke instantie buiten gebruik stellen en verwijderen. U moet de oorspronkelijke instantie buiten gebruik stellen voordat u deze verwijdert. Als u dit doet, zorgt u ervoor dat alle unieke bestanden op het knooppunt met Bestandsarchief worden gedupliceerd naar een ander knooppunt met een bestandsarchief.

1. U stelt het oorspronkelijke bestandsarchief als volgt buiten gebruik:
    
    `[tsm topology filestore decommission](https://help.tableau.com/current/server-linux/nl-nl/cli_topology_tsm.htm#TSMDecommission) -n <nodeID> --override`
2. Wanneer de opdracht voor buitengebruikstelling is voltooid, verwijdert u het bestandsarchief van het knooppunt door de lopende configuratiewijzigingen toe te passen. Het bestandsarchief wordt automatisch verwijderd. De data-engine wordt ook verwijderd, tenzij een instantie van een van de volgende processen op het knooppunt is geïnstalleerd: VizQL Server, Toepassingsserver (Vizportal), Data Server of Backgrounder.
    
    `tsm pending-changes apply`
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.