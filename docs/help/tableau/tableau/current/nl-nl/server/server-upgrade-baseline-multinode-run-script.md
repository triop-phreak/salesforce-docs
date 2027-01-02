---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ef23a31325a867795b489d1bb0ae762ea8d8b95b35a2d010e90f56b50a4d3a1
title: Upgrade van meerdere knooppunten -- Upgrade-script uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 613935b2e33f63f04e1fbee4bcea6cc73d135e3c210afbde52c97f2389ef6313
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van meerdere knooppunten -- Upgrade-script uitvoeren

**Belangrijke opmerking:** in omgevingen die gebruikmaken van Active Directory-verificatie moet het account dat het upgrade-script uitvoert een domeingebruiker zijn. Deze gebruiker moet ook lid zijn van de lokale beheerdersgroep op het initiële knooppunt. Het uitvoeren van het script met een lokaal account dat geen deel uitmaakt van het domein resulteert in een Active Directory-communicatiefout.

## Upgrade-script uitvoeren

1. Nadat u de nieuwe versie hebt geïnstalleerd op _elk knooppunt in het cluster_, voert u het upgrade-script uit op het eerste knooppunt. Als Tableau Server wordt uitgevoerd, laat het script u dat weten en biedt het aan om deze te stoppen. Tableau Server moet worden gestopt om het upgrade-script uit te voeren.
    
    Als het laatste configuratiescherm nog open is, kunt u Lanceer het upgrade-script automatisch selecteren en wordt er een opdrachtvenster geopend om het script uit te voeren. U kunt het script ook rechtstreeks vanaf een opdrachtprompt uitvoeren.
    
    **Opmerking:** Als het upgradescript mislukt, worden details over de fout weergegeven in het opdrachtvenster. U kunt het script dan nogmaals uitvoeren om de upgrade opnieuw te proberen. Het script start opnieuw op vanaf het punt waar het fout ging. Dit bespaart tijd en is een goede eerste stap in het geval dat uw upgrade is mislukt. Zie [Upgrade mislukt](https://help.tableau.com/current/server/nl-nl/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting) voor meer informatie.
    
    - Voer het upgrade-script als volgt uit vanuit het installatieprogramma:
        
        1. Selecteer Lanceer het upgrade-script automatisch en klik op OK:
            
            ![Er wordt een dialoogvenster weergegeven met de melding dat de upgrade van Tableau Server nog bezig is.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Er wordt een opdrachtvenster voor het script geopend. Omdat u bent ingelogd als gebruiker met lokale beheerdersrechten, wordt het script uitgevoerd met uw referenties. Voer uw wachtwoord in als u hierom wordt gevraagd.
        
        Door op OK te klikken, wordt het dialoogvenster van het installatieprogramma gesloten. Als u de optie om het upgrade-script automatisch te lanceren hebt uitgeschakeld, moet u het script handmatig uitvoeren vanaf de opdrachtregel.
    - Voer het upgrade-script als volgt uit vanaf een opdrachtprompt:
        
        1. Open een opdrachtprompt als beheerder.
            
            U moet een nieuw opdrachtvenster openen, omdat het installatieprogramma het pad voor de nieuwe installatie bijwerkt.
        2. Navigeer naar de scriptdirectory voor de nieuwe versie die u zojuist hebt geïnstalleerd.
            
            Standaard:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Voer het upgrade-script uit:
            
            `upgrade-tsm`
            
            Omdat u bent ingelogd als gebruiker met lokale beheerdersrechten, wordt het script uitgevoerd met uw referenties. Voer uw wachtwoord in als u hierom wordt gevraagd. U kunt een andere gebruiker en wachtwoord opgeven met behulp van de opties `--username` en `--password`.
            
            Om alle opties voor het script upgrade-tsm te bekijken, gebruikt u de optie `-h`:
            
            `upgrade-tsm -h`
        
        Het kan enige tijd duren voordat het upgrade-script is voltooid.
2. Wanneer het upgrade-script is voltooid, start u Tableau Server. U kunt dit doen via de TSM-webgebruikersinterface of via een opdrachtprompt:
    
    - Klik in TSM op Tableau Server is gestopt en Tableau Server starten:
        
        ![Vervolgkeuzemenu met de optie Tableau Server starten geselecteerd.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-start-server.png)
    - Vanaf een opdrachtprompt:
        
        1. Open een nieuwe opdrachtprompt als beheerder.
        2. Voer deze opdracht in:
            
            `tsm start`

Ga door naar [Tableau Server-upgrade verifiëren](https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-verify-ug.htm).