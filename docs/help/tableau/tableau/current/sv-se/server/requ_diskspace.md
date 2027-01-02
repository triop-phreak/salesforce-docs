---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 913ca34ef742e8a5d1b498adf7017b7af0a8800abb52d68ce977b552a0bb6749
title: Diskkrav
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/sv-se/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87018c071d21df98ff0c41d5d60e580a80d7f22a89a8689de2adee5495687fb8
description: Understand disk space requirements for Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Nödvändigt diskutrymme

Generellt måste du ha i åtanke om extrakten ska publiceras på Tableau Server eller inte när du bedömer hur mycket extra diskutrymme som krävs för den dagliga användningen. Räkna även med hur många arbetsböcker du planerar att publicera till Tableau Server. Om du tror att du kommer använda extrakt rekommenderar Tableau att du börjar med ett par hundra gigabyte (GB). Om du inte tänker använda extrakt kan det räcka med runt 50 GB. Information om hur du konfigurerar varningar för enhetsutrymme finns i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server/sv-se/email.htm#drive-space).

Letar du efter Tableau Server i Linux? Läs mer i [Krav på diskutrymme](https://help.tableau.com/current/server-linux/sv-se/requ_diskspace.htm).

Det måste finnas tillräckligt med diskutrymme för Tableau Server. Om diskutrymmet på någon av noderna i Tableau Server-installationen tar slut är det möjligt att funktionerna påverkas till exempel att du inte får åtkomst till Tableau Server eller TSM-webbanvändargränssnittet. Information om felsökningsstegen finns i [Felsöka användningen av diskutrymme på Tableau Server-noder](https://help.tableau.com/current/server/sv-se/trouble_disk_space.htm) i Tableau-kunskapsbasen.

Här följer några faktorer som påverkar diskutrymmeskraven och var du väljer att installera Tableau Server:

## Drivrutinsstorlek och uppdelningstyp

Uppdelningen som tillämpas på Tableau Server-drivrutinen kan påverka hur mycket diskutrymme som är tillgängligt i Tableau Server-installationen.

- MBR-uppdelningar (Master Boot Record) har stöd för uppdelningar och maskinvara upp till 2 terabyte (2T) och går att använda på startenheter.
- GUID-uppdelningstabellerna (GPT, GUID Partition Table) har stöd för uppdelningar och maskinvara med en storlek på upp till 18 exabyte och går inte att använda på startenheter. Dessa är behjälpliga vid Tableau Server-installation på ytterligare drivrutiner eftersom de tillhandahåller så pass mycket diskutrymme för att ge företagen möjligheten att utöka i framtiden.

## Publicera extrakt till Tableau Server

Tänk på antalet extrakt som kommer att publiceras till Tableau Server och storleken på varje extrakt. Testa behovet genom att publicera flera extrakt till Tableau Server och sedan kontrollera hur mycket diskutrymme som används. Du kan använda denna mängd diskutrymme för att enklare räkna ut hur många extrakt som kommer att publiceras till Tableau Server med tiden samt hur varje befintligt extrakt kommer att öka i storlek.

## Uppdaterar extrakt

Tänk på utrymmet som krävs av temp-mappen när extrakten uppdateras. Temp-mappen, där ett extrakt lagras under uppdatering, kan kräva upp till tre gånger mer utrymme än extraktets slutliga storlek.

## Skapa många arbetsböcker

Fundera på hur många arbetsböcker som ska publiceras på Tableau Server vid användning av arbetsböcker. Enskilda arbetsböcker tar oftast upp mindre lagringsutrymme. Om du tror att du kommer publicera tusentals arbetsböcker kan du lägga till ytterligare diskutrymme.

## Loggning

I Tableau Server skapas loggfiler under normal användning för att underlätta daglig hantering och felsökning. Konfigureringsnivån på inloggningen kan ha en avsevärd betydelse för vilket lagringsutrymme som krävs på datorn med Tableau Server.

## Säkerhets- och återställningsprocesser

Nödvändigt diskutrymme för att skapa en säkerhetskopia varierar beroende på mängden data i Tableau Server-lagringsplatsen och fillagringstjänsterna och deras samlokalisering med tabadmincontroller-tjänsten. Vid säkerhetskopiering pausas tillfälligt bakgrundsuppgifter för att rensa upp gamla extrakt. Detta innebär att uppdatering av extrakt kommer att lämna extra filer på plats under den tid som säkerhetskopieringen pågår, vilket ökar mängden diskutrymme som används. Om säkerhetskopieringen tar lång tid, eller om din organisation använder många extrakt som uppdateras regelbundet, kan detta innebära tillfällig användning av en stor mängd diskutrymme. Dessa tillfälliga filer tas bort efter att säkerhetskopieringen slutförts.

Följande tabell listar diskutrymmeskraven för säkerhetskopiering baserat på om noden är värd för lagringsplatsen, fillagring, styrenhet eller någon kombination av dem. I Tableau Server-miljöer med flera noder måste det nödvändiga diskutrymmet uppskattas på varje nod.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Lagringsplats
</th><th>Fillagring</th><th>Styrenhet</th><th>Nödvändigt diskutrymme</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>3x lagringsplatsdata + 250 MB</p><p>För att få en uppskattning av datastorleken på lagringsplatsen kan du kontrollera storleken på katalogen <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Erhåll exakt storlek på lagringsplatsdata genom att öppna säkerhetskopian och använda storleken på workgroup.pg_dump-filen.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>&nbsp;</td><td><p>1,5&nbsp;x fillagringsdata</p><p>Erhåll en uppskattning av fillagringsdata (extrakt, flöden, etc.) genom att kontrollera storleken på katalogen <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>3x lagringsplatsdata + 250&nbsp;MB + 2,5&nbsp;x fillagringsdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>&nbsp;</td><td>3&nbsp;x lagringsplatsdata + 250&nbsp;MB + 1,5&nbsp;x fillagringsdata</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>3&nbsp;x lagringsplatsdata + 250&nbsp;MB + 1,5&nbsp;x fillagringsdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>3x lagringsplatsdata + 250&nbsp;MB + 2,5&nbsp;x fillagringsdata</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt="En bockikon som indikerar en lyckad åtgärd."></td><td>3&nbsp;x lagringsplatsdata + 250&nbsp;MB + 1,5&nbsp;x fillagringsdata</td></tr></tbody></table>

#### Återställ krav på diskutrymme

Du måste ha tillräckligt med diskutrymme för att databasåterställningen ska fungera.

Så återställer du Tableau Server:

- Kontrollnoder måste ha ledigt utrymme som motsvarar minst storleken på säkerhetskopieringsarkivet.
- Lagringsplatsnoder måste ha ledigt utrymme som motsvarar minst tre gånger storleken på lagringsplatsdata i säkerhetskopieringsarkivet, plus 250 MB, plus storleken på pgsql-datakatalogen.
- Fillagringsnoder måste ha ledigt utrymme som motsvarar minst två gånger storleken på katalogen datamotor i säkerhetskopieringsarkivet.

## Export och import av platser

Export och import av platser kräver tillräckligt med diskutrymme, precis som säkerhetskopiering och återställning gör. Du måste åtminstone ha tillräckligt med utrymme för den exporterade filen. Du kan använda kraven för säkerhetskopiering och återställning som en riktlinje för hur mycket diskutrymme som behövs när du exporterar och importerar platser.

Exportfilen genereras till den katalog som anges i TSM-variabeln `basefilepath.site_export.exports`. Mer information finns i [tsm sites export](https://help.tableau.com/current/server/sv-se/cli_sites_tsm.htm#TSMExport).

Mer information om sökvägar och hur du ändrar dem finns i [Sökvägar för tsm](https://help.tableau.com/current/server/sv-se/cli_default_filepaths_tsm.htm).