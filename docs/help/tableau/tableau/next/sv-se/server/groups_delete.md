---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52ebc90009f22fa38b038439c81302bf5dc5b4364cc9244b2a773859e480802a
title: Ta bort grupper
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 028ee4306094c96943d579f21008a27f1177d11c4f9ebe4f059ec85a8476fa33
description: Delete groups on a Tableau site and understand the effects on users.
---
[Hoppa till huvudinnehåll](#main-content)

# Ta bort grupper

Du kan ta bort alla grupper från servern med undantag för gruppen Alla användare. När du tar bort en grupp tas användarna bort från gruppen, men de tas inte bort från servern.

1. Logga in på Tableau Server platsen som administratör.
2. Klicka på Grupper i den vänstra navigeringsrutan.
3. Välj en eller flera grupper som du vill ta bort på sidan Grupper.
4. Välj Åtgärder \> Ta bort.
    
    ![Sidan Grupper som visar två valda grupper och åtgärden Ta bort grupp markerad.](/tableau/next/sv-se/server/sv-se/Img/groups6.png)

## Effekter av att ta bort grupper

### Grupper i gruppuppsättningar

Från och medTableau Server 2024.2) kan grupper läggas till i gruppuppsättningar. När innehållsbehörigheter är beroende av en gruppuppsättning utvärderas innehållskapaciteten när användare tillhör alla grupper i gruppuppsättningen. Om en grupp som tillhör en gruppuppsättning tas bort kan den ändra användaråtkomst till Tableau-innehåll när innehållsbehörigheterna är beroende av gruppuppsättningen.