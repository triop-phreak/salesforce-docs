---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d204bae2739cb5468603d032b718d95cc685a605cc727b9952e7e439f6f9582
title: "Tableau Cloud: Tillåta liveanslutningar till SQL-baserade data i molnet"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f503689f38f562778d8f9525f019799917091e7a857077ec76c750f5a9471e1a
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Tillåta liveanslutningar till data som lagras på en molnplattform

Det finns många alternativ för hantering av underliggande data i dina Tableau Cloud-arbetsböcker. Du kan välja hur du håller dina data aktuella baserat på dina affärsbehov. Du kan använda en liveanslutning eller skapa ett extrakt och definiera ett extraktschema för att hålla dina data uppdaterade, beroende på datakälla. Du kan också bädda in inloggningsuppgifter eller kräva att användarna tillhandahåller inloggningsuppgifter för att komma åt data när de öppnar vyer som ansluter till innehåll.

Om du underhåller relationsdata på en molnplattform kan du använda liveanslutningar till dessa data när du publicerar arbetsböcker och datakällor till Tableau Cloud. När du använder en liveanslutning behöver du inte publicera ett statiskt dataextrakt.

## Aktivera krypterade anslutningar

Att kryptera anslutningar med SSL är ett alternativ för underliggande datakällor. Du kan aktivera SSL-kryptering för anslutningar till dina SQL-data som lagras hos en värd när du skapar anslutningen i Tableau Desktop. Slutför stegen nedan för att aktivera krypterade anslutningar.

> [!TIP]
> 
> **Tips**: Se till att Tableau Cloud finns på din dataleverantörs auktoriserade lista (godkännandelista).

1. Anslut till dina data i Tableau Desktop.
2. Markera kryssrutan Kräv SSL i dialogrutan Serveranslutning.
3. Klicka på OK för att slutföra PostgreSQL, SQL Server-kompatibla anslutningar och andra anslutningar som inte har alternativet att bädda in certifikat i datakällan.
    
    För vissa kompatibla anslutningar visas länkad text under kryssrutan Kräv SSL. Det indikerar att du kan ange en alternativ certifikatfil som du vill använda, till exempel ett självsignerat certifikat.
4. (Valfritt) Använd ett självsignerat eller annat anpassat certifikat för att ansluta till dessa data via SSL.
    
    1. Välj länktexten som visas.
        
        ![](/tableau/next/sv-se/online/sv-se/Img/to_connect_live_sql1.png)
    2. I dialogrutan Konfigurera och använd SSL-certifikat anger du certifikatets **.pem**\-fil.
        
        För till exempel MySQL-anslutningar till data med Amazon RDS som värd kan du peka på Amazons självsignerade certifikatfil på [den här adressen](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem).

### Obetrodda certifikat

Om du använder certifikat som inte är betrodda av Tableau Cloud, till exempel självsignerade certifikat eller certifikat signerade av företagets interna CA kan du få problem med att ansluta från Tableau Cloud. Prova en av följande lösningar.

- Om din koppling tillåter inbäddning av anpassade certifikat använder du det. (Det här är metoden som användes i föregående avsnitt.)
- Skaffa nya certifikat för din databas som är signerade av en betrodd offentlig CA.
- Använd [Tableau Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm), som är Tableaus anslutningsproxy. Du kan konfigurera att dina certifikat betros på datorn som kör Bridge, antingen genom att använda TDC-filer, egenskapsfiler eller genom att installera dina certifikat i Windows System Trust Store.

### Kopplingar som stöds

Se fliken ”Tableau Cloud” under ämnet [Skapare: Ansluta till data på webben](https://help.tableau.com/v0.0/online/sv-se/creator_connect.htm#connector_list) för listan över anslutningar som stöds.

Mer information om funktioner som stöds av kopplingen finns i det specifika kopplingsämnet i avsnittet [Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) i Tableau-användarhjälpen.

**Obs!** Alla kopplingar i den här listan stöds inte av Tableau Prep Conductor. Öppna Tableau Prep Builder och expandera rutan Anslut för att se listan över kopplingar som stöds.

## Se även

- [Exempel på kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#exampleconnections_overview.htm) i Tableau-hjälpen