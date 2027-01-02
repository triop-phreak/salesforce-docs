---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc1289ad9d53c0251da999073eb62f6507c039a9c5474ce931d2010e80400339
title: Knooppunten configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/config_nodes.md
canonical_url: https://help.tableau.com/current/server/nl-nl/config_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 614cf68333428bd027bf6b80b128d18ce7bd5d5c533476043020d2c4a7d4a0c2
description: Configure node topology by adding, changing, or moving Tableau Server processes across nodes.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Knooppunten configureren

Gebruik de Tableau Services Manager (TSM) Web UI- of CLI-opdrachten om de topologie van een knooppunt te configureren. Het eerste knooppunt is geconfigureerd met een standaard die alle processen omvat die door TSM en Tableau Server worden gebruikt. Wanneer u extra knooppunten toevoegt, moet u opgeven welke processen op die knooppunten zullen worden uitgevoerd en hoeveel instanties van die processen zullen worden uitgevoerd. Mogelijk wilt u ook de topologie van het eerste knooppunt wijzigen door ofwel instanties van bestaande processen toe te voegen, of een aantal van die processen naar uw extra knooppunten te verplaatsen (dit is gebruikelijk bij het opzetten van een gedistribueerde installatie van Tableau Server).

**Opmerking:** U kunt het Bestandsarchief of de Opslagplaats (pgsql) niet verwijderen als dit de enige instantie van dat proces in uw cluster is. U moet minimaal één instantie hebben van elk van de processen in uw installatie van Tableau Server en u moet de tweede instantie toevoegen en toestaan dat die met de eerste wordt gesynchroniseerd voordat u het proces op het oorspronkelijke knooppunt verwijdert. Zie [Het opslagplaatsproces verplaatsen](https://help.tableau.com/current/server/nl-nl/distrib_rep_move.htm) en [Het bestandsopslagproces verplaatsen](https://help.tableau.com/current/server/nl-nl/distrib_de_move.htm) voor meer informatie.

**Opmerking:** als Resource Monitoring Tool van Tableau Agent op dit knooppunt is geïnstalleerd, moet u de Resource Monitoring Tool Master Server updaten om de wijzigingen weer te geven die u in een Tableau Server-knooppunt aanbrengt. Wijzigingen omvatten het toevoegen of verwijderen van processen, of het wijzigen van het aantal processen op een knooppunt. Zie [Wijzigingen in Tableau Servertopologie](https://help.tableau.com/current/server/nl-nl/rmt-tableau-server-topology-changes.htm) voor meer informatie.

In de meeste gevallen kunt u meerdere wijzigingen in uw serverconfiguratie aanbrengen. Uitzonderingen hierop zijn als u een File Store-instantie of de opslagplaats verplaatst of verwijdert.

Ga als volgt te werk om uw Tableau Server-knooppunten te configureren met behulp van de TSM-webinterface:

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
    
    Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Configuratie.
    
    De volgende stappen zijn afhankelijk van de configuratiewijzigingen die u wilt aanbrengen.
    
    - **Voeg processen toe**—Voeg processen aan een knooppunt toe door het gewenste aantal instanties op het knooppunt op te geven, of door het vakje voor het proces te selecteren.
        
        Als u bijvoorbeeld vier instanties van de Backgrounder en een gateway aan een knooppunt wilt toevoegen:
        
        1. Selecteer het vak Gateway:
            
            ![Er staat een cursor op het selectievakje voor een 'Gateway'-instelling. ](/tableau/current/nl-nl/server/nl-nl/Img/tsm-clear-gateway.png)
        2. Stel de Backgrounder\-telling in op 4:
            
            ![Het vervolgkeuzemenu voor Backgrounder is uitgevouwen en het getal vier is geselecteerd.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-set-backgrounder.png)
            
            Als u Backgrounder aan een knooppunt toevoegt, wordt er ook een instantie van Data Engine toegevoegd als die nog niet op het knooppunt aanwezig is.
            
            **Opmerking:** in de TSM-web-UI bent u beperkt tot maximaal 8 instanties van processen waar u het aantal instanties kunt selecteren. Als u meer instanties wilt configureren, gebruikt u de opdrachtregel en de opdracht `TSM topology set-process` . Zie [tsm topology set-process](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#TSMSetProcess) voor meer informatie.
    - **Wijzig het aantal processen**—Wijzig het aantal processen op een knooppunt door het nieuwe aantal op te geven of door het vakje voor het proces te selecteren.
    - **Verwijder een proces volledig**—Verwijder alle instanties van een proces van een knooppunt door het selectievakje voor het proces uit te schakelen of door het aantal op 0 (nul) te zetten.
    
    In de meeste gevallen verplaatst u een proces van het ene knooppunt naar het andere door het aantal procesinstanties op het eerste knooppunt in te stellen op 0 (nul) en het aantal op het tweede knooppunt in te stellen op een andere waarde dan nul.
    
    Als u probeert een configuratie uit te voeren die niet is toegestaan (als u bijvoorbeeld een bestandsarchief probeert te verwijderen dat niet buiten gebruik is gesteld), wordt er een bericht weergegeven om u dit te laten weten.
3. Klik op Lopende wijzigingen rechtsboven, en gebruik Wijzigingen toepassen en opnieuw opstarten om de wijzigingen vast te leggen en Tableau Server opnieuw te starten.

Om knooppunten te configureren voert u opdrachten uit vanaf het eerste knooppunt en gebruikt u de knooppunt-ID om op te geven welk knooppunt u configureert. Om de knooppunt-ID te bepalen gebruikt u de opdracht `[tsm topology list-nodes](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#TSMListNodes)`. Gebruik de opdracht `[tsm topology set-process](https://help.tableau.com/current/server/nl-nl/cli_topology_tsm.htm#TSMSetProcess)` om een proces op een knooppunt toe te voegen, bij te werken of te verwijderen. U moet het knooppunt opgeven dat u configureert, het proces dat u toevoegt, bijwerkt of verwijdert, en het aantal instanties van het proces. Na het instellen van de topologie voor een knooppunt moet u de wijzigingen toepassen op Tableau Server.

Pas wijzigingen toe met de opdracht `[tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply)`. Nadat de wijzigingen zijn toegepast, wordt Tableau Server teruggezet naar de staat van voordat de opdracht werd uitgevoerd. Dit betekent dat als het programma actief was, het opnieuw zal worden opgestart, en als het werd gestopt, het gestopt blijft nadat de lopende wijzigingen zijn toegepast. In de meeste gevallen geldt dat als Tableau Server actief is wanneer u lopende wijzigingen toepast, de server wordt gestopt zodat de wijzigingen kunnen worden toegepast, en vervolgens opnieuw wordt opgestart. De uitzondering is als u het aantal instanties van Backgrounder,  of VizQL Server op een bestaand knooppunt wijzigt. Met wijzigingen in deze processen op een bestaand knooppunt hoeft Tableau Server niet te worden gestopt als deze actief is.

U hebt de knooppunt-ID van een knooppunt nodig om het knooppunt te configureren. Gebruik deze opdracht om de knooppunt-ID te bepalen:

`tsm topology list-nodes -v`

**Opmerking:** deze voorbeelden laten enkele procesnamen zien. Zie [Tableau Server-processen](https://help.tableau.com/current/server/nl-nl/processes.htm) voor een volledige lijst.

### Processen aan een knooppunt toevoegen

Gebruik de opdracht `tsm topology set-process` om een proces aan een knooppunt toe te voegen. U moet het knooppunt dat u configureert, het proces dat u toevoegt en het aantal instanties van het proces opgeven.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt dat u wijzigt:
    
    `tsm topology list-nodes -v`
3. Voeg processen aan het knooppunt toe door het proces en het aantal instanties op te geven.
    
    Met deze opdracht voegt u bijvoorbeeld twee instanties van Backgrounder aan knooppunt1 toe:
    
    `tsm topology set-process -n node1 -pr backgrounder -c 2`
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`

### Het aantal processen op een knooppunt wijzigen

Wijzig het aantal processen op een knooppunt door een reeds geconfigureerd proces op te geven en een nieuwe waarde op te geven voor het aantal instanties.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt dat u wijzigt:
    
    `tsm topology list-nodes -v`
3. Wijzig het aantal processen op het knooppunt door een reeds geconfigureerd proces op te geven en een nieuwe waarde op te geven voor het aantal instanties.
    
    Op een knooppunt (knooppunt1) waarop Backgrounder al wordt uitgevoerd, verandert deze opdracht bijvoorbeeld het aantal instanties in vier:
    
    `tsm topology set-process -n node1 -pr backgrounder -c 4`
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`

### Alle instanties van een proces van een knooppunt verwijderen

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt dat u wijzigt:
    
    `tsm topology list-nodes -v`
3. Verwijder een proces van een knooppunt door 0 instanties voor dat proces op het knooppunt op te geven.
    
    Met deze opdracht verwijdert u bijvoorbeeld het achtergrondproces van knooppunt1:
    
    `tsm topology set-process -n node1 -pr backgrounder -c 0`
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`

### Alle instanties van een proces van het ene knooppunt naar een ander knooppunt verplaatsen

In de meeste gevallen verplaatst u een proces van het ene knooppunt naar het andere door het aantal procesinstanties op het eerste knooppunt in te stellen op nul en het aantal op het tweede knooppunt in te stellen op een andere waarde dan nul.

1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
2. Zoek de knooppunt-ID voor het knooppunt dat u wijzigt:
    
    `tsm topology list-nodes -v`
3. Verplaats een proces van het ene knooppunt naar een ander knooppunt door 0 instanties op te geven voor dat proces op het eerste knooppunt en een aantal van 1 of meer op te geven voor het tweede knooppunt.
    
    Met deze opdrachten verwijdert u bijvoorbeeld Backgrounder van knooppunt1 en voegt u twee instanties toe aan knooppunt2:
    
    `tsm topology set-process -n node1 -pr backgrounder -c 0`
    
    `tsm topology set-process -n node2 -pr backgrounder -c 2`
4. Pas de wijzigingen toe:
    
    `tsm pending-changes apply`