---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a4988eb22096034f60f6cfbfb508190b212c86ce3485e203d8d720a40efe621
title: Ta bort grupper
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41fee7fc252343882b5aa60504013d20e4d2237ab2419af68e36d5a9e7eff4d6
description: Delete groups on a Tableau site and understand the effects on users.
---
[Hoppa till huvudinnehåll](#main-content)

# Ta bort grupper

Du kan ta bort alla grupper från servern med undantag för gruppen Alla användare. När du tar bort en grupp tas användarna bort från gruppen, men de tas inte bort från servern.

1. Logga in på Tableau Server platsen som administratör.
2. Klicka på Grupper i den vänstra navigeringsrutan.
3. Välj en eller flera grupper som du vill ta bort på sidan Grupper.
4. Välj Åtgärder \> Ta bort.
    
    ![Sidan Grupper som visar två valda grupper och åtgärden Ta bort grupp markerad.](/tableau/next/sv-se/server-linux/sv-se/Img/groups6.png)

## Effekter av att ta bort grupper

### Grupper i gruppuppsättningar

Från och medTableau Server 2024.2) kan grupper läggas till i gruppuppsättningar. När innehållsbehörigheter är beroende av en gruppuppsättning utvärderas innehållskapaciteten när användare tillhör alla grupper i gruppuppsättningen. Om en grupp som tillhör en gruppuppsättning tas bort kan den ändra användaråtkomst till Tableau-innehåll när innehållsbehörigheterna är beroende av gruppuppsättningen.