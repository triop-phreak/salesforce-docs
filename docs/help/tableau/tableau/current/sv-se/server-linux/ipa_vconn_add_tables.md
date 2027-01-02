---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7882463b6167a14436bf87c8b5dbb1de714cc5c6a6ae86b9fad3f8d2da89139
title: Lägg till tabeller till anslutningen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b322d970fd3e01b916267aec56dca862f2c924164d0d98a2500d9d0d5b602e3
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till tabeller till anslutningen

På fliken Tabeller:

Lägg till tabeller i anslutningen

**Lägg till tabeller**

Välj ett alternativ:

- Till vänster, under **Tabeller**, dubbelklickar du på tabellnamn eller markerar och drar dem till rutan **Tabeller** till höger. Lägg till en berättigandetabell om du använder en.
- Välj ![Ny knapp för anpassad SQL](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_New_Custom_SQL_btn.png) för att skapa ett anpassat tabellschema, eller välj Konvertera till anpassad SQL på en befintlig tabell och använd den som utgångspunkt för anpassad SQL.

Välj ![Ikonen för uppdatera data i verktygsfältet i redigeraren för virtuella anslutningar](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_refresh_icon.png) för att få den senaste informationen från databasen för alla anslutningar.

**Visa och redigera tabellinformation**

1. Välj en tabell på fliken Tabeller.
2. Välj ett kolumnvärde i området Tabellinformation om du vill göra ändringar, till exempel dölja eller byta namn på en kolumn, eller ändra datatyp.

Välj live- eller extraktionsläge för tabeller

Ställ in individuella tabeller till antingen live- eller extraktionsläge:

- Endast Live – frågas direkt från databasen. (Standardinställningen är Live.)
- Endast extrakt – extraheras och sparas i Tableau.

Välj den eller de tabeller, under Tabeller, som du vill ändra läge för och sedan Åtgärder och Ändra till Live eller Ändra till extrakt.

- Välj Skapa väntande extrakt för att skapa extrakt eller Uppdatera alla extrakt för att uppdatera dem efter skapandet.
- Välj en tabells åtgärdsmeny (...) > Extraktinställningar för att konfigurera extraktet för inkrementell uppdatering.
- Schemalägg extraktuppdateringar på sidan för virtuella anslutningar när du har publicerat anslutningen.  
    [Läs avsnitt om att schemalägga extrakt](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_extract.htm)

Ställa in synligheten för tabeller

Använd reglaget Synlighet för att visa eller dölja tabeller från användare.

![Kryssmarkering betyder att data visas](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_check_mark_show.png) Användarna kan se tabelldata. Skapa en princip för att styra vilka data som användare får visa. (Standardinställningen är Synlig.)

![X betyder att data döljs](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_x_hide.png) Användarna kan inte se tabelldata. Du kan använda dolda tabeller i en datapolicy och som en berättigandetabell.

Visa information om en tabell

Välj en tabell överst på fliken Tabeller för att se informationen nedan.

Ändra vilken tabellinformation som visas med hjälp av dessa ikoner:

![Taggikon som representerar kolumnens datatyp.](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Tag_16px_medium.png) Datatyp för varje kolumn.

![Tabellikon som representerar exempeldata för en kolumn.](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Table_16px_medium.png) Exempeldata för varje kolumn.

![Profilikon som representerar värdeintervallet för en kolumn.](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Panes_show_16px_medium.png) Värdeintervall i ett histogram för varje vald kolumn.

**Snabbklipp**: Visa din tabellinformation.

Your browser does not support the video tag.

Läs mer i Länkade nycklar genom att välja ![tabellikon](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_Table_16px_medium.png) om du vill se vilka kolumner som är länkade till andra tabeller. Länkade nycklar visar endast när databaser har primär och extern nyckelinformation.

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

[Läs avsnitt om virtuella anslutningar](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_conn.htm)

## Relaterade uppgifter

[Om redigeraren för virtuella anslutningar](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_editor.htm)

[Om datapolicyer](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_about_data_policy.htm)

[Skapa och testa datapolicyer](https://help.tableau.com/current/server-linux/sv-se/ipa_vconn_create_data_policy.htm)

Hittar du inte vad du behöver?

Gå online och se [all Tableau-hjälp](https://www.tableau.com/sv-se/support/help)