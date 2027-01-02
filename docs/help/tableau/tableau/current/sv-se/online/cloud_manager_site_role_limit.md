---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef7cfc56b951a329079bd74abb138982a42d37e753acfd8f658859a79839db4b
title: Hantera begränsningar av platsroller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_site_role_limit.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df9ee2373aaa21fb9698d1e7e2a804cd41ccd10ca2643db9cb2107acf3cb76ab
description: Set site role limits in Tableau Cloud Manager to cap Creator, Explorer, and Viewer licenses per site.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera begränsningar av platsroller

I Tableau Cloud Manager (TCM) kan molnadministratörer ställa in platsrollgränser, vilka definierar det maximala antalet av varje licenstyp – Creator, Explorer eller Viewer – som kan användas av en plats. Efter att rollgränser har etablerats använder användarna på platsen automatiskt en licens för sin tilldelade roll, i enlighet med de gränser som har ställts in av molnadministratören.

**Obs!** Molnadministratörer har bara åtkomst till TCM och använder ingen licens. Du kan tilldela dig själv en platsroll eller bli tilldelad en av en annan molnadministratör för att få åtkomst till platsen. Mer information finns i [Hantera användarnas platsmedlemskap](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm#manage-site-membership).

Om en användare läggs till på flera Tableau Cloud-platser räknas användaren mot rollgränsen för varje enskild plats. Men för den totala licensanvändningen inom TCM upptar en användare bara en licens. Den här licensen motsvarar den högsta platsrollen som användaren har tilldelats på alla platser som han eller hon är medlem på.

Låt oss överväga följande scenario där en molnadministratör ställer in platsrollgränser för två platser:

- **Plats A:** 3 Creator-licenser, 5 Explorer-licenser och 10 Viewer-licenser
- **Plats B:** 2 Creator-licenser, 4 Explorer-licenser och 6 Viewer-licenser

Jane, som arbetar på båda platserna, läggs till som Creator på plats A och Explorer på plats B. På plats A räknas Jane som en av de tre Creator-användarna. På plats B räknas Jane som en av de fyra Explorer-användarna.

Trots att hon är medlem på båda platserna använder Jane bara en Creator-licens i TCM, eftersom det är den högsta tilldelade rollen bland platserna.

## Skapa eller ändra rollgränser för en plats

Som standard använder varje plats inom Tableau Cloud Manager (TCM) en _molngräns_, vilket är det totala antalet köpta licenser. När du lägger till användare på en plats kontrollerar TCM molngränsen för att säkerställa att antalet användare inte överstiger det totala antalet tillgängliga licenser.

Molnadministratörer kan ställa in platsrollgränser för att hantera sin organisations Tableau Cloud-licenser. Den här funktionen möjliggör kontroll över licenstilldelning på olika platser inom din klient.

Följ de här stegen för att ställa in platsrollgränser:

1. Logga in på Tableau Cloud Manager som molnadministratör.
2. Gå till sidan Platser och välj den plats som du vill ändra.
3. Klicka på menyn Åtgärder eller ellipsikonen (**...**) och välj Platsrollgränser.
4. Välj Platsrollgräns för den platsroll som du vill ändra i dialogrutan och ange därefter önskat värde.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/tcm_set_site_role_limits.png)
    
    **Obs!** Platsrollgränsen måste vara lika med eller högre än antalet licenser som används och får inte överskrida molngränsen för den aktuella platsrollen.
5. Klicka på Spara.

När platsrollgränser har ställts in visas det maximala antalet licenser på sidan Platser i TCM.

![](/tableau/current/sv-se/online/sv-se/Img/tcm_site_role_limits.png)

På platsnivå kan platsadministratörer se rollgränser för sin plats på sidan Användare.

![](/tableau/current/sv-se/online/sv-se/Img/tcm_site_role_limits_info.png)

## När platsrollsgränser uppnås

När en användare läggs till på en plats använder användaren automatiskt licensen som har tilldelats till hans eller hennes platsroll. Följande inträffar dock om det maximala antalet licenser för den rollen (platsrollgränsen) redan har uppnåtts:

- Om alla licenser för en platsroll används, men det finns tillgängliga licenser för en högre roll, läggs användaren till på platsen och upptar en licens för den högre rollen. Om det till exempel inte finns några tillgängliga Explorer-licenser förbrukar en användare som har lagts till som Explorer-användare en tillgänglig Creator-licens.
- Om det inte finns några högre licenser tillgängliga läggs användaren till på platsen som en olicensierad användare.

Om användare upptar andra licenser än deras tilldelade roller, t.ex. Viewer-användare som använder Explorer-licenser, kan det påverka platsens rollgränser. Molnadministratörer kan hantera det här scenariot på två sätt:

- Ta bort licenser för dessa användare och uppdatera platsrollgränsen efter behov. Mer information finns i [Skapa eller ändra rollgränser för en plats](#create-modify-role-limits).
- Köpa ytterligare licenser via Tableaus webbutik. Mer information finns i [Köp fler licenser](https://help.tableau.com/current/online/sv-se/to_buy_more_licenses.htm).