---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f06fd498121fc399fa5c259274bce3c765bce5a3ee6ece6d7cb1ea360773db1
title: Skapa och testa datapolicyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 98fdd187ea7f3e058b50170c48f1e447c311cb36582e880a91440f863f121fc6
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa och testa datapolicyer

Använd en datapolicy för att filtrera data i valfri vy, datakälla eller flöde i den virtuella anslutningen. Använd en kolumn i policy- eller berättigandetabellen för att filtrera de data som användaren får ta del av.

- **Policytabell** – tabellerna som filtreras.
- **Policykolumn** – kolumn för att filtrera data.
- **Berättigandetabell** – tabellen där kolumnen för att filtrera data finns. Använd om policytabellen saknar en policykolumn.

Lägg till tabeller i policyn

Så här skapar du en datapolicy:

1. Klicka ![Skapa knapp för Ny policy](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Create_New_Policy_btn.png)
2. Klicka på standardnamnet på fliken för att ge policyn ett nytt namn.
3. Dubbelklicka på tabellnamnet i vänster ruta för att lägga till tabeller i datapolicyn.

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Kartlägga tabellkolumner

Kartlägg en kolumn för varje policytabell som antingen en policykolumn eller berättigandetabell.

### Kartlägga till policykolumn

1. Klicka på ![Knappen Lägg till kolumn att mappa.](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_add_col_map_btn.png) för att lägga till en eller flera kolumner som ska användas för att filtrera data.
2. Ge policykolumnen ett namn. Du ska använda det här namnet i policyvillkoret.
3. Välj den tabellkolumn som kartlagts för policykolumnen för varje policytabell med hjälp av listrutemenyn.
4. Upprepa stegen för så många policykolumner som du vill använda i policyvillkoret.

**Kort klipp:** Kartlägg en tabellkolumn för en policykolumn och ange villkor för en datapolicy som används av försäljaren för att filtrera fakturor.

Your browser does not support the video tag.

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Kartlägga för en berättigandetabell

1. Markera berättigandetabellen, dra den åt höger och släpp på Lägg till som berättigandetabell. Du kan använda en tabell från valfri anslutning eller databas som en central berättigandetabell som säkrar tabeller över många andra databaser.
2. Klicka på listrutemenyn och markera de kolumner där policytabellen ska kartläggas för berättigandetabellen för varje policytabell.

**Kort klipp:** Kartlägg en berättigandetabell (med kolumnerna Anställd och Fullständigt namn) för policytabellkolumnerna och ange villkor för datapolicyn.

Your browser does not support the video tag.

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Skriva ett policyvillkor

Policyvillkor är en beräkning som definierar radnivåsåtkomst, oftast med hjälp av en användarfunktion. Mer information om [Användarfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm) finns i Onlinehjälpen.

Ett policyvillkor:

- Krävs i en datapolicy.
- Måste utvärderas till true eller false.
- Visar rader när policyvillkoret är true.

Exempel:

`FULLNAME() = [EmployeeName]`

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Testa datapolicyn med Förhandsgranska som användare

Testa policyn för att se de data som visas för användaren och kontrollera att policyn fungerar som den ska.

1. Välj en tabell.
2. I avsnittet Tabellinformation väljer du ![Kryssrutan Med policy tillämpad.](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_with_policy_applied.png)
3. Klicka på Förhandsgranska som användare, välj en grupp (valfritt) och en användare.
4. Bekräfta att policyn visar rätt data för användaren i tabellinformationen.
5. Upprepa stegen för andra användare efter behov.

[Läs hela ämnet](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_test_preview.htm)

Publicera anslutningen och ange behörigheter

### Spara ett utkast eller publicera en anslutning

Din anslutning sparas automatiskt som ett utkast medan du arbetar. Spara utkastet manuellt genom att klicka på ![Ikon för att spara](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Save_16px_medium.png).

Om du vill dela en ny virtuell anslutning med andra användare måste du publicera den.

1. Klicka på ![Knappen Publicera](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_publish_btn.png) i det övre högra hörnet på redigeraren.
2. Skriv in ett namn för anslutningen i Namn\-fältet.
3. Välj det projekt som du vill spara anslutningen till.
4. Klicka ![Knappen Publicera](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_publish_btn.png)

När du redigerar en befintlig anslutning förblir den tillgänglig för användarna i dess aktuella publiceringstillstånd.

- Spara uppdateringar av ett utkast genom att klicka på ![Ikon för att spara](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Save_16px_medium.png).
- Gör den uppaterade anslutningen tillgänglig för användare genom att klicka på ![Knappen Publicera](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_publish_btn.png)

### Ange behörigheter så att andra kan använda anslutningen

Du har publicerat anslutningen och du är redo att låta andra använda den. Gör det här genom att ange Anslut\-funktionen till Tillåten.

1. Gå till den virtuella anslutningen.
2. Öppna menyn Åtgärder (…) och klicka på Behörigheter.
3. Välj rutan under Anslut-ikonen så att anslutning tillåts för alla användare.
    
    ![Kryssrutan för Anslut-funktionen under Behörighetsregler](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_connect_capability.png)
4. Klicka på Spara.

[Läs ämnet publicera och behörigheter](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_publish_save.htm)

## Relaterade uppgifter

[Om redigeraren för virtuella anslutningar](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_editor.htm)

[Lägg till tabeller till anslutningen](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_add_tables.htm)

[Om datapolicyer](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_data_policy.htm)

Hittar du inte vad du behöver?

Gå online och se [all Tableau-hjälp](https://www.tableau.com/sv-se/support/help)