---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a41121a9a2de8aabbb2f557f3e6599f4993d75c3c07a520f518c5e571cde848
title: Upgrade van één server -- Set-up uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3f3ae2e9288f3ddf3e7c9ddd4adf9c1eced3c0e0caa485f351a410e9b20788a
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van één server -- Set-up uitvoeren

## Set-up uitvoeren

Voer deze stappen uit om een installatie met één knooppunt van Tableau Server te upgraden.

1. Log in op de computer met een account dat lid is van de lokale beheerdersgroep.
    
    **Opmerking:** als Tableau Server gebruikmaakt van Active Directory/LDAP voor verificatie, moet u een domeinaccount gebruiken als u inlogt. Het gebruik van een lokaal beheerdersaccount resulteert in fouten bij het uitvoeren van het upgradescript.
2. Navigeer naar de map waarnaar u het Tableau Server-installatieprogramma hebt gekopieerd en voer het uit.
3. Het installatieprogramma controleert de systeembronnen om te bevestigen dat de computer voldoet aan de minimale vereisten en aanbevelingen.
4. Het installatieprogramma geeft de locatie van uw bestaande versie weer en installeert de nieuwe versie naast elkaar op dezelfde locatie. U kunt de locatie niet wijzigen.
5. Zodra de installatie is voltooid, meldt de laatste pagina van het installatieprogramma dat de upgrade nog niet is voltooid. U moet een upgrade-script uitvoeren, `upgrade-tsm`, om de upgrade te voltooien. Als Tableau Server wordt uitgevoerd, laat het script u dat weten en biedt het aan om deze te stoppen. Tableau Server moet worden gestopt om de upgrade te voltooien.
    
    **Opmerking:** Als het upgradescript mislukt, worden details over de fout weergegeven in het opdrachtvenster. U kunt het script dan nogmaals uitvoeren om de upgrade opnieuw te proberen. Het script start opnieuw op vanaf het punt waar het fout ging. Dit bespaart tijd en is een goede eerste stap in het geval dat uw upgrade is mislukt. Zie [Upgrade mislukt](https://help.tableau.com/current/server/nl-nl/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting) voor meer informatie.
    
    U kunt het upgrade-script op twee verschillende manieren uitvoeren.
    
    - Vanaf het installatieprogramma:
        
        1. Selecteer Lanceer het upgrade-script automatisch en klik op OK:
            
            ![Er wordt een dialoogvenster weergegeven met de melding dat de upgrade van Tableau Server nog bezig is.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. Er wordt een opdrachtvenster voor het script geopend. Omdat u bent ingelogd als gebruiker met lokale beheerdersrechten, wordt het script uitgevoerd met uw referenties. Voer uw wachtwoord in als u hierom wordt gevraagd.
        
        Door op OK te klikken, wordt het dialoogvenster van het installatieprogramma gesloten. Als u de optie om het upgrade-script automatisch te lanceren hebt uitgeschakeld, moet u het script handmatig uitvoeren vanaf de opdrachtregel.
    - Op de opdrachtregel:
        
        1. Open op het eerste knooppunt een opdrachtprompt als beheerder.
            
            U moet een nieuw opdrachtvenster openen, omdat het installatieprogramma het pad voor de nieuwe installatie bijwerkt.
        2. Navigeer naar de scriptmap voor uw nieuwe installatie.
            
            Standaard:
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. Voer het upgrade-script uit:
            
            `upgrade-tsm`
            
            Omdat u bent ingelogd als gebruiker met lokale beheerdersrechten, wordt het script uitgevoerd met uw referenties. Voer uw wachtwoord in als u hierom wordt gevraagd. U kunt een andere gebruiker en wachtwoord opgeven wanneer u het script uitvoert met behulp van de opties `--username` en `--password`.
            
            Om alle opties voor het script `upgrade-tsm` te bekijken, gebruikt u de optie `-h`:  
            `upgrade-tsm -h`
6. Start Tableau Server. U kunt dit doen via de TSM-webgebruikersinterface of via een opdrachtprompt:
    
    - Klik in TSM op Tableau Server is gestopt en Tableau Server starten:
        
        ![Vervolgkeuzemenu met de optie Tableau Server starten geselecteerd.](/tableau/current/nl-nl/server/nl-nl/Img/tsm-ui-start-server.png)
    - Vanaf een opdrachtprompt:
        
        1. Open een nieuwe opdrachtprompt als beheerder.
        2. Voer deze opdracht in:
            
            `tsm start`
            
            Als u een foutmelding krijgt dat de opdracht niet wordt herkend, sluit dan alle opdrachtvensters en open vervolgens een opdrachtprompt als beheerder.
7. Tijdens het upgradeproces blijven uw bestaande mappen intact. U kunt deze herkennen aan de versiecode. Bijvoorbeeld:
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

Ga door naar [Tableau Server-upgrade verifiëren](https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-verify-ug.htm).