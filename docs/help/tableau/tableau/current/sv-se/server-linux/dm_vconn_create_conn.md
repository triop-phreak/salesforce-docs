---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8fff7a885f5b5548da4165bcdf981314d20086530745c63a4ea9b7de7833763
title: Skapa en virtuell anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_vconn_create_conn.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_conn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09c0824ab8876892590e4c0253813244126280716a2328430d3459ddc028af42
description: Create a virtual connection to provide a shared, central access point to data with row-level security.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en virtuell anslutning

En virtuell anslutning är en innehållstyp i Tableau som ger dig en delningsbar central åtkomstpunkt till data och stöder säkerhet på radnivå på anslutningsnivå. Att skapa en virtuell anslutning är en flerstegsprocess. Det här ämnet går igenom hur du ansluter till de data du vill dela och hur du arbetar i Tabeller-fliken i den virtuella anslutningsredigeraren.

## Anslut till data

Så här skapar du en virtuell anslutning i Tableau Cloud eller Tableau Server:

1. Från sidan Hem eller Utforska klickar du på Ny \> Virtuell anslutning.
2. Klicka på kopplingen för data i dialogrutan Anslut till data. Du hittar en lista med kopplingar som stöds för virtuella anslutningar i [Creators: Anslut till data](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm#connector_list) i hjälpen för Tableau Desktop och Webbredigering.
3. Ange den information som efterfrågas. De inloggningsuppgifter du anger sparas i den virtuella anslutningen så att anslutningens användare inte behöver ange inloggningsuppgifter för att ansluta till data.
4. Klicka på Logga in om du så uppmanas. Klicka på ![Plustecknet för att lägga till en anslutning i redigeraren för virtuella anslutningar](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_add_connection_plus.png) för att lägga till ytterligare en anslutning och välj en koppling. Ange sedan inloggningsuppgifter och logga in.

En virtuell anslutning kan ha flera anslutningar. Varje anslutning har åtkomst till en databas eller fil.

**Obs!** För Tableau Cloud använder virtuella anslutningar som ansluter till privata nätverksdata sig av Tableau Bridge för att hålla data uppdaterade. Mer information om konfigurationen av Tableau Bridge finns i [Konfigurera och hantera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm). Mer information om anslutningar som stöds finns i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

## Lägg till ytterligare en anslutning

Lägg till ytterligare en anslutning till en virtuell anslutning efter behov och anslut till mer än en databas genom att klicka på ![Plustecknet för att lägga till en anslutning i redigeraren för virtuella anslutningar](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_add_connection_plus.png) bredvid **Anslutningar** . Du kan lägga till en anslutning till en annan server eller databas, eller till samma.

Med flera anslutningar kan du:

- Använda en tabell från valfri anslutning eller databas som en berättigandetabell i en datapolicy som säkrar tabeller från andra anslutningar och databaser.
- Lägga till eller ersätta tabeller i en virtuell anslutning med tabeller från en annan databas. Om data till exempel migreras från en databas till en annan. I redigeraren för virtuella anslutningar kan du lägga till en anslutning till den andra databasen och ersätta de befintliga tabellerna från den första databasen med tabeller från den andra.
- Lägga till flera anslutningar till samma server eller databas. Detta kan vara till hjälp när till exempel data behöver kommas åt från samma databas, men med olika referenser.
- Dela en grupp med tabeller som är relaterade eller avsedda att användas tillsammans, oavsett var de finns fysiskt. Som exempel kan du från flera databaser gruppera tabeller relaterade till personalinformation.

När en virtuell anslutning öppnas för att redigeras måste du, om du så uppmanas, autentisera anslutningarna i ordningsföljd. Om någon av anslutningarna inte kan autentiseras kan du inte redigera den virtuella anslutningen.

## Välj tabeller som ska ingå i anslutningen

Vid behov kan du välja en databas för att se tabellerna i den.

1. Till vänster under Tabeller väljer du tabellerna och klickar på eller drar dem till fliken Tabeller till höger. Du kan inkludera tabeller från olika anslutningar. Lägg till en berättigandetabell om du använder en.
2. (Valfritt) Klicka på Ny anpassad SQL för att skapa ett anpassat tabellschema.

**Obs!** Virtuella anslutningar stöder inte tabeller med en spatial datatyp.

## Välj live- eller extraktionsläge för tabeller

Individuella tabeller kan ställas in – oavsett om de är från flera anslutningar eller inte – till antingen live- eller extraktionsläge, i samma virtuella anslutning.

- Live – tabeller efterfrågas direkt från databasen. (Standardinställningen är Live.)
- Extrakt – tabeller extraheras och sparas till Tableau.

Som ett exempel kan vissa tabeller ställas in till extraktionsläget vilket innebär att de inte påverkas av rapportgenerering eller kraftig kundtrafik.

Välj den eller de tabeller, under Tabeller, som du vill ändra läge för och sedan Åtgärder och Ändra till Live eller Ändra till extrakt. Du kan också välja åtgärdsmenyn (...) i tabellraden och välja Live eller Extrakt.

### Extrakt med inkrementell uppdatering

Från och med Tableau Cloud från juni 2024 och Tableau Server 2024.2 kan du konfigurera tabellextrakt för inkrementell uppdatering.

När du konfigurerar ett extrakt för inkrementell uppdatering anger du en nyckelkolumn som används för att identifiera nya rader. När extraktet uppdateras inkrementellt kommer endast de rader där nyckelkolumnen har ökat att läggas till i extraktet. Färre rader som bearbetas innebär att extraktuppdateringsjobbet går snabbare och belastningen på databasen minskar.

Anta till exempel att vi har ett extrakt för tabellen **Batters** och data i extraktet är följande:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>År</strong></td><td><strong>Lag</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr></tbody></table>

Tabellen **Batters** är konfigurerad för inkrementell extraktuppdatering, och nyckelkolumnen är **År**.

Livetabellen uppdateras med en ny rad för **1980**:

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><strong>År</strong></td><td><strong>Lag</strong></td></tr><tr><td>1978</td><td>Lions</td></tr><tr><td>1979</td><td>Tigers</td></tr><tr><td>1980</td><td>Bears</td></tr></tbody></table>

När extraktet för tabellen **Batters** uppdateras inkrementellt är det bara rader som överstiger det högsta värdet i extraktets nyckelkolumn som läggs till. I det här fallet betyder det att raden **1980** läggs till i extraktet. I stället för att hela extraktfilen uppdateras, så bearbetas bara en rad och läggs till.

Du kan fortfarande göra en fullständig uppdatering av ett extrakt som konfigurerats för inkrementell uppdatering om du vill uppdatera hela extraktet.

Så här konfigurerar du inkrementell uppdatering för ett tabellextrakt:

1. Ändra tabellen från Live till Extrakt.
2. Välj åtgärdsmenyn (...) i tabellraden och sedan Extraktinställningar ….
3. Markera Aktivera inkrementell uppdatering.
4. Välj den inkrementerande kolumn som ska användas för att avgöra vilka rader som ska läggas till.
5. Välj Spara inställningar.  
    ![Dialogrutan Extraktinställningar med inkrementell uppdatering aktiverat](/tableau/current/sv-se/server-linux/sv-se/Img/vconn-extract-settings.png)

### Konvertera till anpassad SQL

Från och med Tableau Cloud från juni 2024 och Tableau Server 2024.2 kan den SQL-kod som används för att ansluta till en tabell köra frågor som ger ett ungefärligt resultat, och du kan utgå från det resultatet när du bygger din egen anpassade SQL-kod. Med anpassad SQL kan du filtrera eller göra andra frågeändringar som kan påverka resultatuppsättningen. Att skapa anpassad SQL på det här sättet i stället för att använda Ny anpassad SQL i rutan Data har mindre påverkan på befintliga virtuella anslutningar. Resurser nedströms ser tabellen som samma tabell i stället för en ny.

Så här konverterar du en tabell till anpassad SQL:

1. Välj åtgärdsmenyn (...) i tabellraden.
2. Välj Konvertera till anpassad SQL.
3. I dialogrutan Redigera anpassad SQL redigerar du SQL-koden efter behov.
4. Välj Generera tabell.

Obs! Den SQL-kod som först visas i dialogrutan ska betraktas som en utgångspunkt och det är inte säkert att den fungerar utan att omarbetas. Redigeraren för virtuella anslutningar saknar nyanserad information om den specifika SQL-syntax som används i anslutningen. Om du råkar ut för fel när du väljer knappen Generera tabell kan du prova med att ta bort eller ändra enkla citattecken, dubbla citattecken, grava accenter och hakparenteser så att SQL-koden blir kompatibel med den databas du använder.

Så här redigerar du anpassad SQL-kod:

1. Välj åtgärdsmenyn (...) i tabellraden.
2. Välj Redigera anpassad SQL.
3. I dialogrutan Redigera anpassad SQL redigerar du SQL-koden.
4. Välj Generera tabell.

Så här återställer du tabellen till dess standardstatus utan anpassad SQL:

1. Välj åtgärdsmenyn (...) i tabellraden.
2. Välj Ersätt.
3. I dialogrutan Ersätt tabell väljer du det ursprungliga tabellnamnet.
4. Välj OK.

### Extrahera tabelldata

När en eller flera tabeller ändras från live till extrakt, men inte har extraherats än, klickar du på Skapa väntande extrakt (eller Kör väntande extrakt i Tableau Server 2023.3 och tidigare) för att köra de väntande extrakten. När alla väntande extrakt har körts klickar du på Uppdatera alla extrakt (eller Kör alla extrakt i Tableau Server 2023.3 och tidigare) för att extrahera alla tabelldata vid den tidpunkten.

I Tableau Cloud från juni 2024 och Tableau Server 2024.2 och senare kan du också välja åtgärdsmenyn (...) i tabellraden och sedan välja Uppdatera extrakt .... Om inkrementell uppdatering inte har konfigurerats för tabellen kan du bara välja Uppdatering (fullständig). Om inkrementell uppdatering har konfigurerats kan du välja antingen Uppdatering (fullständig) för att uppdatera extraktet helt eller Uppdatering (inkrementell) för att uppdatera extraktet inkrementellt.

Eventuella väntande extrakt måste köras innan den virtuella anslutningen publiceras. Anslutningen kan inte redigeras medan extrakten genereras.

Schemalägg extraktuppdateringar av tabellerna i den virtuella anslutningen, på sidan för virtuella anslutningar, efter att anslutningen har publicerats. Se [Schemalägg extraktuppdateringar för en virtuell anslutning](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_extract.htm).

## Ställa in synligheten för tabeller

Använd synlighetsreglaget på fliken Tabeller för att visa eller dölja tabeller och deras data från användare.

![Kryssmarkering betyder att data visas](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_check_mark_show.png) Användarna kan se tabelldata. Du kan skapa en datapolicy som styr vilka data användare kan se. (Standardinställningen är Synlig.)

![X betyder att data döljs](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconn_x_hide.png) Användarna kan inte se tabelldata. Du kan använda dolda tabeller i en datapolicy och som en berättigandetabell.

## Visa information om en tabell

Klicka på en tabell överst på fliken Tabeller för att se informationen. Du kan utföra enkla redigeringar i avsnittet Tabellinformation som att ändra ett tabellnamn, dölja eller byta namn på en kolumn eller ändra en datatyp.

Ändra vilken tabellinformation som visas med hjälp av dessa ikoner:

<table style="width: 100%;"><colgroup><col style="width: 30px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/ipa_Tag_16px_medium.png" alt="Taggikon som representerar kolumnens datatyp."></td><td>En lista med kolumner i tabellen och varje kolumns datatyp.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/ipa_Table_16px_medium.png" alt="Tabellikon som representerar exempeldata för en kolumn."></td><td>Exempeldata för varje kolumn och länkade nycklar, i förekommande fall. Länkade nycklar visar vilka kolumner som länkar till andra tabeller. De är endast synliga när databaser har information om primär- och sekundärnycklar.</td></tr><tr><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/ipa_Panes_show_16px_medium.png" alt="Profilikon som representerar värdeintervallet för en kolumn."></td><td>Värdeintervallet i ett histogram för varje vald kolumn.</td></tr></tbody></table>

Your browser does not support the video tag.

## Uppdatera data från databasen

Klicka på uppdateringsikonen ![Uppdateringsikonen i verktygsfältet i redigeraren för virtuella anslutningar](/tableau/current/sv-se/server-linux/sv-se/Img/ipa_vconns_refresh_icon.png) i verktygsfältet för att få den senaste informationen från databasen för alla anslutningar i en virtuell anslutning, inklusive:

- Listorna över databaser, tabeller och kolumner. Både tabellerna som ingår i en virtuell anslutning, och som inte ingår, uppdateras.
- Tabell- och histogramdata.

För tabeller i liveläge hämtar uppdatering den senaste listan med databaser, tabeller och kolumner och de senaste tabell- och histogramdata. För tabeller i extraktionsläge hämtar uppdatering den uppdaterade listan med tabeller och kolumner. För att se de senaste tabell- och histogramdata måste du dock starta ett nytt extrakt. När det finns en ny kolumn i en databastabell och du klickar på uppdateringsikonen, visas till exempel den nya kolumnen i redigeraren men dess data visas inte. Ett nytt extrakt måste startas för att se de senaste uppgifterna.

Att uppdatera data gör alla för närvarande cachelagrade data ogiltiga. Data uppdateras även när du stänger och öppnar redigeraren igen, byter tabell från extrakt till liveläge samt ändrar inloggningsuppgifter för en anslutning såsom användarnamn eller lösenord.

## Vem kan göra detta?

För att skapa en virtuell anslutning måste du

- ha inloggningsuppgifter till den databas som den virtuella anslutningen ansluter till, samt
- vara server- eller platsadministratör eller Creator.

## Nästa steg

Efter att tabeller har lagts till och konfigurerats i fliken Tabeller så kan du välja att [Skapa en datapolicy för säkerhet på radnivå](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_create_rlspolicy.htm) eller [Publicera en virtuell anslutning och ange behörigheter](https://help.tableau.com/current/server-linux/sv-se/dm_vconn_publish_save.htm).

## Se även

[Använda en egenskapsfil för att anpassa en JDBC-anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm) – Om du anpassar en JDBC-baserad anslutning kan du även utföra anpassningar i en egenskapsfil.