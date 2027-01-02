---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4130feef4c8a74dfefaa6ed3830e813a11f95ba6fadb73d62d11019ba10c812
title: Uppgradering av flera noder – Kör installationsprogrammet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e2ce18d50d5c123c13be760ae5b16b838b036e818eb102a9fe146cb9177677f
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

Fortsätt till [Uppgradering av flera noder -- Kör installationsprogrammet på varje nod](https://help.tableau.com/v0.0/server/sv-se/server-upgrade-baseline-multinode-setup-add-nodes.htm).