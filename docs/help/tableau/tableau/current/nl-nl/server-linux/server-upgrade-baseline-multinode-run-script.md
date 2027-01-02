---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c0f4d5594e4d469ba07959770b7d6ecdfe043fcf363db666af1d0884b365753
title: Upgrade van meerdere knooppunten -- Upgrade-script uitvoeren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-multinode-run-script.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-multinode-run-script.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 744e2f182553d923217e97dff736c18e2c2cff078dc63e74ff3efe0d32822b41
description: Run the upgrade script during a multi-node Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van meerdere knooppunten -- Upgrade-script uitvoeren

**Belangrijke opmerking:** in omgevingen die gebruikmaken van Active Directory-verificatie moet het account dat het upgrade-script uitvoert een domeingebruiker zijn. Deze gebruiker moet ook lid zijn van de lokale beheerdersgroep op het initiële knooppunt. Het uitvoeren van het script met een lokaal account dat geen deel uitmaakt van het domein resulteert in een Active Directory-communicatiefout.

## Upgrade-script uitvoeren

1. Nadat u de nieuwe versie hebt geïnstalleerd op _elk knooppunt in het cluster_, voert u het upgrade-script uit op het eerste knooppunt.
    
    Als Tableau Server niet is gestopt wanneer u het script uitvoert, laat het script u dat weten en biedt het aan om de server te stoppen. U kunt er ook voor kiezen om de server te stoppen voordat u het script uitvoert met behulp van de opdracht `tsm stop`. Tableau Server moet worden gestopt om de upgrade te voltooien.
    
    Welke opties u moet opnemen, is afhankelijk van de versie waarnaar u een upgrade uitvoert:
    
    - Versie 2019.3 en hoger:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm --accepteula`
        
        waarbij `<version_code>` de lange vorm is van de nieuwe versie waarnaar u een upgrade uitvoert, bijvoorbeeld `scripts.20183.18.1128.2033`.
        
        Vanaf versie 2019.3.0 wordt het script uitgevoerd met het account waarmee u bent ingelogd, wanneer u een upgrade uitvoert vanaf 2019.2.x of hoger. Voer uw wachtwoord in als u hierom wordt gevraagd. Zie [Wat is er veranderd – Wat u moet weten voordat u een upgrade uitvoert](https://help.tableau.com/current/server-linux/nl-nl/upgrade_know_before.htm#NoPasswordUpgrade-19-3) voor meer informatie. U kunt een andere gebruiker met beheerdersrechten opgeven met behulp van de optie `-u` en een gebruiker met beheerdersrechten opgeven op de computer waarop het eerste knooppunt is geïnstalleerd. U wordt gevraagd om het wachtwoord voor de beheerder.
    - Versie 2018.1 tot en met versie 2019.2.x:
        
        `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -u <system_admin> --accepteula`
        
        waarbij `<version_code>` de lange vorm is van de nieuwe versie waarnaar u een upgrade uitvoert, bijvoorbeeld `scripts.20183.18.1128.2033` en <`system_admin`\> een gebruiker is met beheerdersrechten op de computer waarop het eerste knooppunt is geïnstalleerd. U wordt gevraagd om het wachtwoord voor de beheerder.
        
        De optie `-u` is vanaf 2018.1 toegevoegd. Zie [Wat is er veranderd – Wat u moet weten voordat u een upgrade uitvoert](https://help.tableau.com/current/server-linux/nl-nl/upgrade_know_before.htm#2018-1-upgrade-tsm) voor meer informatie.
    
    Om alle beschikbare opties voor het script `upgrade-tsm` te zien, gebruikt u de optie `-h`. Bijvoorbeeld: 
    
    `sudo` `/opt/tableau/tableau_server/packages/scripts.<version_code>/``upgrade-tsm -h`
2. Nadat de upgrade is voltooid, sluit u de terminalsessie en logt u opnieuw in. Hierdoor weet u zeker dat uw sessie de bijgewerkte TSM-versie gebruikt.
3. Tableau Server starten:
    
    `tsm start`

Ga door naar [Tableau Server-upgrade verifiëren](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-verify-ug.htm).