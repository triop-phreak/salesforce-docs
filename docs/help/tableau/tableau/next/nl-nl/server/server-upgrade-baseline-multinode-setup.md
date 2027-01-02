---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35352d7c20cf92d5e266ab62d2c01ccf477c94ee57be30fa88ec207a334245e8
title: Upgrade van meerdere knooppunten -- Set-up uitvoeren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 881815bac2672cf38293220f17ed9633244c64e333c1e4bab4d198265d5b236e
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van meerdere knooppunten -- Set-up uitvoeren

## Set-up uitvoeren

1. Log in op het eerste knooppunt met een account dat lid is van de lokale beheerdersgroep.
    
    **Opmerking:** als Tableau Server gebruikmaakt van Active Directory/LDAP voor verificatie, moet u een domeinaccount gebruiken als u inlogt. Het gebruik van een lokaal beheerdersaccount resulteert in fouten bij het uitvoeren van het upgradescript.
2. Navigeer naar de map waarnaar u het Tableau Server-installatieprogramma hebt gekopieerd en voer het uit. Hiermee wordt de nieuwe versie van Tableau Server naast uw bestaande, actieve versie geïnstalleerd.
3. Het installatieprogramma controleert de systeembronnen om te bevestigen dat de computer voldoet aan de minimale vereisten en aanbevelingen.
4. Het installatieprogramma geeft de locatie van uw bestaande versie weer en installeert de nieuwe versie naast elkaar op dezelfde locatie. U kunt de installatielocatie niet wijzigen.
5. Zodra de installatie op het eerste knooppunt is voltooid, meldt de laatste pagina van het installatieprogramma dat de upgrade nog niet is voltooid. U moet een upgrade-script uitvoeren om de upgrade te voltooien. Laat het configuratievenster open op het eerste knooppunt en ga door met de installatie op alle andere knooppunten in het cluster.
    
    **Belangrijk:** U _moet_ de nieuwe versie op elk knooppunt installeren voordat u het upgrade-script uitvoert. _Voer het upgrade-script niet uit_ totdat u de nieuwe versie op alle knooppunten in uw cluster hebt geïnstalleerd.

Ga door naar [Upgrade van meerdere knooppunten -- Set-up uitvoeren op elk knooppunt](https://help.tableau.com/v0.0/server/nl-nl/server-upgrade-baseline-multinode-setup-add-nodes.htm).