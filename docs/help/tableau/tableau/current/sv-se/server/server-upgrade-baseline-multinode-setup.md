---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34f099bbb4d8098018376e13c7e1490d5cd98a7c68d80459363cc337eb3bb07e
title: Uppgradering av flera noder – Kör installationsprogrammet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1845bf9478a7cd114946904bc1782bfb7f66aff710e795a6d7998b5463b5769e
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradering av flera noder – Kör installationsprogrammet

## Kör installationsprogrammet

1. Logga in på den inledande noden med ett konto som är medlem i den lokala administratörsgruppen.
    
    **Obs!** Om Tableau Server använder Active Directory/LDAP för autentisering måste du använda ett domänkonto när du loggar in. Att använda ett lokalt administratörskonto kommer att resultera i fel när uppgraderingsskriptet körs.
2. Navigera till mappen där du kopierade installationsprogrammet för Tableau Server och kör det. Det installerar den nya versionen av Tableau Server sida vid sida med din befintliga version som körs.
3. Installationsprogrammet kontrollerar systemresurserna för att bekräfta att datorn uppfyller minimikraven och rekommendationerna.
4. Installationsprogrammet visar platsen för din befintliga version och installerar den nya versionen sida vid sida på samma plats. Du kan inte ändra installationsplats.
5. När installationen är klar på den inledande noden anger den sista sidan i installationsprogrammet att uppgraderingen ännu inte är klar. Du måste köra ett uppgraderingsskript för att slutföra uppgraderingen. Lämna installationsfönstret öppen på den inledande noden och fortsätt med installationen på alla andra noder i klustret.
    
    **Viktigt:** Du _måste_ installera den nya versionen på varje nod innan du kör uppgraderingsskriptet. _Kör inte uppgraderingsskriptet_ tills dess att du installerat den nya versionen på alla noder i klustret.

Fortsätt till [Uppgradering av flera noder -- Kör installationsprogrammet på varje nod](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-setup-add-nodes.htm).