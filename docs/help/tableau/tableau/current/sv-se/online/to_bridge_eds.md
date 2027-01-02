---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccdf85e4eba82e88c365db6801762bc5f22fca9837b343909b6e05e8c378841b
title: Använda inbäddade datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_eds.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_eds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00034fc91313c217c300b90d2c8fe7a05e42feb3560064be25441ed70bd12c71
description: Use embedded data sources with Tableau Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Använda inbäddade datakällor

Tableau Bridge har stöd för inbäddade datakällor (EDS) och publicerade datakällor. Med EDS-stöd kan befintligt innehåll som kräver Bridge migreras som det är utan att du behöver konvertera inbäddade datakällor till publicerade datakällor.

**Obs!** För Bridge-anslutningar för extraktuppdatering som innehåller inbäddade datakällor kan du kombinera data från flera källor. Se [Flera anslutningsscenarier](https://help.tableau.com/current/online/sv-se/to_bridge_manage.htm).

## Överväganden

- Bridge har stöd för upp till 16 live-frågor per klient. Med stöd för inbäddade datakällor finns ett extra värde mot den uppdaterade kvoten.
- Se [Kapacitet för Bridge-plats](https://help.tableau.com/current/online/sv-se/to_bridge_site_capacity.htm) för information om hur Tableau Bridge kan påverka platskapaciteten.
- När data är inbäddade i arbetsboken är de exklusiva för arbetsboken – de är alltså inte tillgängliga för andra Tableau Desktop\-användare att ansluta till. Du kan ställa in extraktuppdateringsscheman på samma sätt som du gör för publicerade datakällor.
- Varje inbäddad datakälla har en separat anslutning till data. Prestanda kan påverkas vid anslutning till dubbla kopior av data, till exempel vid anslutning till samma ursprungliga data, och varje arbetsbok har sitt eget uppdateringsschema.
- Befintliga schemalagda jobb kommer att dirigeras till Bridge när poolmappningarna och godkännandelistan för privata nätverk för datakällan har konfigurerats. Det beror på att nätverkstypen för inbäddade datakällor bestäms av poolmappningarna och godkännandelistan för privata nätverk.
- En publicerad datakälla är vanligtvis det bästa alternativet för långvariga extraktuppdateringsuppgifter. Mer information finns i [Optimera uppdateringar i Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_eds_performance.htm).
- Inbäddade extrakt som uppdateras med Tableau Bridge använder livefrågor. Extraktet skrivs på Tableau Cloud-servern, inte på Tableau Bridge-klientdatorn. Därför bör du ta hänsyn till tidsgränsen för livefrågor när du planerar användning av inbäddade extrakt för din organisation. Mer information finns i [Timeout-gränser](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#timeout).

### Begränsningar

- Äldre Bridge-scheman stöds inte.
- Standardpoolen har inte stöd för inbäddade datakällor. Du måste använda en pool som har konfigurerats. Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).
- Liveanslutningar för fildata (som .cvs och .xlsx) stöds inte av Bridge när anslutningen är en inbäddad datakälla.
- Extraktuppdateringar för inbäddade datakällfiler stöds i Bridge-klienten för Windows. Du måste använda en konfigurerad pool för inbäddade datakällor och filsökvägen måste anges i UNC-format. Tableau rekommenderar att du begränsar filstorleken till 5 GB.
- Fildata stöds inte på Bridge för Linux för behållare.
- Arbetsböcker som publiceras med Tableau REST API eller verktyg som använder API:et (som Content Migration Tool) saknar stöd för datauppdateringar för inbäddade datakällor via Tableau Bridge.
    - Den här begränsningen gäller även för arbetsböcker som laddas upp manuellt med alternativet Ladda upp direkt i Tableau Cloud-webbgränssnittet.
    - För Excel-filer eller platta filer som hänvisar till en UNC-sökväg resulterar publicering med REST API i fel av typen [`FAKEPATH`](https://help.salesforce.com/s/articleView?id=005232592&type=1). Det beror på att den API-baserade publiceringsprocessen inte kan komma åt Bridge-klientens lokala filsökväg eller nätverkssökväg på rätt sätt.
    - Lösning: För att säkerställa att inbäddade Excel-datakällor kan uppdateras med Tableau Bridge måste du publicera arbetsboken direkt från Tableau Desktop. Annars rekommenderar vi att du publicerar datakällan till Tableau Cloud för sig, och sedan ansluter arbetsboken till den publicerade datakällan.

### Inbäddad datakälla med en liveanslutning

1. Ställ in poolmappningar för datakällan. Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).
2. Från Tableau Desktop ställer du in datakällans anslutning till Live.
3. I kalkylbladet klickar du på Server \> Publicera arbetsbok.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_wb.png)

5. Klicka på Datakällor för att se datakällorna som är inbäddade i arbetsboken.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_ds.png)

7. Klicka på Publicera.

När arbetsboken har publicerats återges arbetsboken med datakällorna i arbetsboken.

### Inbäddad datakälla med en extraktanslutning

1. Ställ in poolmappningar för datakällan. Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).
2. Från Tableau Desktop ställer du in datakällans anslutning till Extrakt.
3. Klicka på kalkylbladet och ange ett namn för extraktdatakällan i formuläret Spara extrakt som.
4. I kalkylbladet klickar du på Server \> Publicera arbetsbok.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_EDS_extract2.png)

6. (Valfritt) Välj att tillåta uppdateringsåtkomst i menyn Hantera datakällor.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_EDS_extract_access.png)

8. Klicka på Publicera.

När arbetsboken har publicerats återges arbetsboken med datakällorna i arbetsboken.

### Redigera datakällan

Efter att du har publicerat arbetsboken kan du ändra anslutningstypen från Live till Extrakt på fliken Datakällor eller via arbetsboken. Du kan även ändra anslutningstypen från Extrakt till Live via arbetsboken.

Så här ändrar du anslutningstypen från Live till Extrakt på fliken Datakällor:

1. Gå till fliken Datakällor.
2. Välj Extrakt i menyn Åtgärder.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_extract.png)

Så här ändrar du anslutningstypen från Live till Extrakt via arbetsboken:

1. Gå till fliken Vy.
2. Klicka på Redigera arbetsbok.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_edit_workbook.png)

4. Klicka på fliken Datakälla längst ner till vänster och klicka därefter på Extrakt högst upp till höger.
5. Klicka på Skapa extrakt.

När en arbetsboksdatakälla ändras till Extrakt skapas ett jobb automatiskt.

Ändra anslutningen via arbetsboken för att ändra anslutningstypen från Extrakt till Live. Ändra inte datakällan från Extrakt till Live via fliken Datakällor.

1. Gå till fliken Vy.
2. Klicka på Redigera arbetsbok.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_edit_workbook.png)

4. Klicka på fliken Datakälla längst ner till vänster och klicka därefter på Live högst upp till höger.
5. Klicka på Publicera och uppdatera arbetsbokssidan.

### Visa uppdateringsjobb

Det finns flera uppgiftstyper tillgängliga på sidan Jobb.

För inbäddade datakällor som använder Bridge är uppgiftstypen Extraktuppdatering/-skapande. För publicerade datakällor som använder Bridge-klienten är uppgiftstypen Bridge-uppdatering.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_eds_jobs2.png)

> [!IMPORTANT]
> 
> **Obs!** När du ändrar anslutningstypen för en publicerad arbetsbok från Live till Extrakt skapas ett schemalagt jobb. Uppgiftstypen indikerar dock inte att Bridge-klienten användes för datakällan för det schemalagda jobbets uppdatering eller när Uppdatera nu kördes. Uppgiftstypen listas som Extraktuppdatering/-skapande.

### Uppdatera ett extrakt

Du kan uppdatera dataextrakt som ligger hos de flesta molndataleverantörer direkt i Tableau Cloud.

1. Logga in på Tableau Cloud-platsen där datakällan har publicerats.
2. Välj ikonen för Fler åtgärder (…) bredvid datakällan som du vill uppdatera på sidan Datakällor och välj därefter Uppdatera extrakt eller Uppdatera extrakt nu i menyn.

![](/tableau/current/sv-se/online/sv-se/Img/bridge_edsextract_refresh.png)

4. Om du väljer Uppdatera extrakt schemaläggs uppdateringen, men uppdateringen körs inte omedelbart. Om du vill köra uppdateringen går du till fliken Extraktuppdateringar, väljer ikonen för Fler åtgärder (…) bredvid datakällan och klickar därefter på Kör nu.

## Andra artiklar i det här avsnittet