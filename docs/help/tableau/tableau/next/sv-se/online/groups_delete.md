---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b6acc1e3194ca5aa9866cc424a32af3ff0b3a925b8bcc2b654dff1a1ab4d03d
title: Ta bort grupper
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba95004142fdcd1042c0bc886e59e5f32662d712bc966d4990cdb10129321fba
description: Delete groups on a Tableau site and understand the effects on users.
---
[Hoppa till huvudinnehåll](#main-content)

# Ta bort grupper

Du kan ta bort alla grupper med undantag för gruppen Alla användare. När du tar bort en grupp tas användarna bort från gruppen, men de tas inte bort från platsen.

1. Logga in på Tableau Cloud som platsadministratör.
2. Klicka på Grupper i den vänstra navigeringsrutan.
3. Välj en eller flera grupper som du vill ta bort på sidan Grupper.
4. Välj Åtgärder \> Ta bort.
    
    ![Sidan Grupper som visar två valda grupper och åtgärden Ta bort grupp markerad.](/tableau/next/sv-se/online/sv-se/Img/groups6.png)

## Effekter av att ta bort grupper

### Grupper med åtkomst på begäran

Från och med oktober 2023 kan vissa platser aktivera funktionen åtkomst på begäran för grupper. När du tar bort en eller flera grupper med funktionen åtkomst på begäran aktiverad, så kan gruppernas användare inte längre komma åt inbäddat Tableau-innehåll.

### Grupper i gruppuppsättningar

Från och med juni 2024 (Tableau 2024.2) kan grupper läggas till i gruppuppsättningar. När innehållsbehörigheter är beroende av en gruppuppsättning utvärderas innehållskapaciteten när användare tillhör alla grupper i gruppuppsättningen. Om en grupp som tillhör en gruppuppsättning tas bort kan den ändra användaråtkomst till Tableau-innehåll när innehållsbehörigheterna är beroende av gruppuppsättningen.