---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60873c72cf5215533cf68e06d232b02587504535605554f3962892c173866511
title: Tabelltillägg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_table_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_table_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 005b1abeba8ac0dd0fe523dcaf322202fd5662e05a10db69e076a930923b7ac0
description: Create table extensions with analytics extension scripts on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Tabelltillägg

Med tabelltillägg kan du skapa nya datatabeller med ett skript för analystillägg. Du kan skriva ett anpassat TabPy- eller Rserve-skript och eventuellt lägga till en eller flera indatatabeller. Tabelltillägg stöds av Tableau Cloud, Tableau Server och Tableau Desktop. Detta dokument fokuserar på Tableau Server.

**Obs!** Data uppdateras varje gång du öppnar en arbetsbok eller uppdaterar en datakälla.

### Fördelar

Tabelltillägg har följande fördelar för både nya och erfarna användare.

- Snabbare databehandling
- Redigerare med lite kod
- Integreras med [Fråga data](https://help.tableau.com/current/server/sv-se/ask_data.htm) och [Förklara data](https://help.tableau.com/current/server/sv-se/explain_data_basics.htm)
- Integreras med TabPy och Rserve
- Resultaten kan användas för att skapa instrumentpaneler eller visualiseringar.

## Förutsättningar

Innan du kan använda tabelltillägg måste du fylla i följande lista.

- Konfigurera ett analystillägg
    - Steg för att konfigurera anslutningar för analystillägg finns i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/server/sv-se/config_r_tabpy.htm).
- Publicera arbetsboken.

## Skapa ett tabelltillägg

Om du vill skapa ett nytt tabelltillägg slutför du stegen nedan.

1. Öppna en publicerad arbetsbok.

**Obs!** Arbetsboken måste publiceras innan du kan lägga till ett tabelltillägg.

3. Under **Tabeller** väljer du **Nytt tabelltillägg**.
    
    ![menyn Anslutningar](/tableau/current/sv-se/server-linux/sv-se/Img/new_table_extension.png)
4. (Valfritt) Dra blad till rutan för tabelltillägg.
5. Under **Välj en anslutning** väljer du ett analystillägg.
    
    ![listruta för analystillägg](/tableau/current/sv-se/server-linux/sv-se/Img/choose_analytics_extension.png)
6. Ange ditt skript i **Skript**.
7. Välj **Tillämpa**.
8. Välj **Uppdatera nu** så visas resultaten på fliken **Utmatningstabell**.
    
    ![resultattabell för utdata](/tableau/current/sv-se/server-linux/sv-se/Img/table_extension_output_table.png)
9. I fältet **Namn** anger du ett unikt namn för det nya tabelltillägget.
10. Gå till bladfliken och publicera arbetsboken för att spara den.

**Obs!** Om du redigerar indatatabellen måste du trycka på **Verkställ** igen innan du kan se eller använda den uppdaterade utmatningstabellen.

> [!TIP]
> 
> **Felsökningstips**: Om du får ett fel i tabelltillägget kan du prova att använda den runda knappen **Uppdatera** **datakälla** bredvid knappen **Spara** .

### **Tabelltillägg jämfört med analystillägg**

Tableau har några olika funktioner med ”tillägg” i namnet. Medan vissa av dessa produkter inte är relaterade, är tabelltillägg och analystillägg det. Funktionen för tabelltillägg är beroende av en anslutning med ett analystillägg för att fungera. Vi delar upp varje funktion.

#### Tabelltillägg

Med funktionen för tabelltillägg kan du skapa beräkningar i arbetsboken som skickar data och ett behandlingsskript till ditt analystillägg. Returnerade resultat visas som en tabell på fliken Datakälla och som mått och dimensioner i arbetsboken.

#### Analystillägg

Funktionen för analystillägg låter dig utöka Tableaus dynamiska beräkningar med programmeringsspråk som Python, externa verktyg och externa plattformar. När du har skapat en anslutning till ett analystillägg kan du kommunicera med den externa tjänsten via beräknade fält. Mer information finns i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/server/sv-se/config_r_tabpy.htm).