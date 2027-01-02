---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 166e4b8c46e3451090c4111bf4d8ba29d6b155cc44e7c1abca13614a23a35c52
title: Felsöka prenumerationer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 603c68d9dbd1b3a27e3819c361cf2e7365f50aa3cba67d935c8e0f60ae37c52a
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka prenumerationer

## Det gick inte att återge ögonblicksbilden av vyn i det här mejlet korrekt.

Om du får ett abonnemang med detta felmeddelande kan det finnas flera orsaker:

- **Referenser** saknas: Vissa vyer publiceras med inbäddade inloogningsuppgifter.Du kan få ovanstående felmeddelande om de inbäddade inloggningsuppgifterna nu är föråldrade, eller om vyn publicerades på nytt utan de inbäddade inloggningsuppgifterna.
- **Databasen tillfälligt nere**: Om vyn har en live databasanslutning och databasen var tillfälligt nere när prenumerationen skapades, kan du få ovanstående felmeddelande.
- **Tidsgräns för bakgrundsprocess:** Som standard har bakgrundsprocessen som hanterar prenumerationer ett tidsgränsvärde på 30 minuter per vy för återgivning av en vy.Om återgivningen av en vy går utöver denna tidsgräns, resulterar nästa vy i arbetsboken i ett misslyckat jobb på grund av timeouten.I de flesta fall ger standardinställningen gott om tid.Men om bakgrundsprocessen hanterar en ovanligt stor och komplex instrumentpanel, kanske det inte är tillräckligt med tid.Du kan kontrollera administratörsvyn för [Bakgrundsaktiviteter för icke-extrakt](https://help.tableau.com/current/server-linux/sv-se/adminview_backgrnd_nonextract.htm) för att kontrollera om så är fallet.Använd kommandot `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#subscriptions_timeout)` för att öka tidsgränsen.

## Kan inte se bilder i mejl

För att bilder av innehåll ska visas i ett prenumerationsmeddelande måste användare som prenumererar på vyer, förutom Visa behörigheter, också ha behörigheterna Ladda ner bild/PDF.Mer information finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#permissioncapabilities).

## Kan inte se tillägg eller Pulse-objekt

I Tableau Cloud 2026.1 och senare kan du ladda ner eller prenumerera på vyer som innehåller tillägg eller instrumentpanelsobjekt i Pulse.Den här funktionen utökades i Tableau 2026.3 och omfattar nu miniatyrer för arbetsböcker som publicerats nyligen, e-postmeddelanden om dataaviseringar och bildexporter som drivs med REST API.

Från och med Tableau Server 2026.3.1 är den utökade exportfunktionen tillgänglig för Tableau Server-driftsättningar för att stödja generering av statiska utdata för vyer med tilläggszoner.Den här uppdateringen gör det möjligt att generera statiska utdata som korrekt återspeglar tillägg, webbzoner, dataprogram och bildobjekt.I likhet med Tableau Cloud stödjer den användarnedladdningar, prenumerationer, miniatyrbilder, datadrivna aviseringar och REST API-utdata.

I vissa omständigheter, om kompatibilitetskraven inte uppfylls, kan nyligen genererade utdata fortfarande visa de här webbaserade objekten som tomma.

Om dina webbobjekt är tomma kontrollerar du följande kompatibilitetskrav:

**Typer av tillägg:**

- **Tableau Cloud:** endast Tableau-betrodda tillägg (finns tillgängliga i Tableau Exchange) och Pulse-instrumentpanelsobjekt stöds.Om panelen använder ett nätverksaktiverat tillägg visas objektet som tomt i prenumerationsbilden.
- **Tableau Server:** Pulse-instrumentpanelsobjekt stöds inte och visas som tomma.Nätverksaktiverade tillägg, tillägg på en egen värd eller en partnervärd, webbsideobjekt och webbildobjekt stöds förutsatt att Tableau Server kan nå dem.Om dina nätverkspolicyer eller brandväggsinställningar blockerar åtkomsten till ett objekts innehåll, så visas objektet som tomt.Kontakta serveradministratören för att bekräfta åtkomsten.

**Tjänstens tillgänglighet (Tableau Server):** tillägg och webbinnehåll i prenumerationer återges av tjänsten Web Content Snapshot.Om en administratör har inaktiverat tjänsten visas objekten som tomma eftersom prenumerationen återgår till en äldre bildexport.Kontakta serveradministratören för att bekräfta att tjänsten är aktiverad.

**Långvariga vyer eller tillägg:** när Tableau-vyer eller webbåtergivet innehåll med hög komplexitet tar längre tid att ladda kan tjänsten Web Content Snapshot fånga bilden innan återgivningen slutförs.Det här kan leda till ögonblicksbilder som visar en inläsningssnurra eller ofullständiga zoner.Du kan undvika det här problemet genom att optimera vyn med standardmetoder för felsökning av prestanda och minska inläsningstiden.

**Vytillstånd:** Prenumerationer återges baserat på den publicerade versionen av vyn eller en sparad anpassad vy.Ändringar eller val som inte har sparats visas inte i prenumerationsmejlet.

**Exportfilformat:** objekt från tillägg och Pulse återges endast när prenumerationer levereras i bildformat och stöds för närvarande inte i PDF-bilagor.Dessutom är PNG för närvarande det enda formatet som stöds för REST API-exporter som innehåller tilläggszoner. Utvecklare bör avstå från att ange SVG-format för sådana exporter.

**Spara arbetsboken:** när du har lagt till ett visualiseringstillägg i webbredigering ska du se till att spara arbetsboken så att prenumerationsmotorn kan komma åt det nya innehållet.På liknande sätt gäller att om äldre publicerade arbetsböcker visar tomma miniatyrer, så uppdateras miniatyrerna i Tableau Cloud och Tableau Server om du publicerar om dem manuellt.

## Kan inte prenumerera

Om du kan se en vy på Tableau Server och den har en prenumerationsikon (![Prenumerationsikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/subscribe_icon.png)) i det övre högra hörnet, kan du prenumerera på den.

För att prenumerera på en vy måste Tableau Server vara korrekt konfigurerad (beskrivs i [Hantera prenumerationer](https://help.tableau.com/current/server/sv-se/subscribe.htm)) och vyn du prenumererar på måste antingen ha inbäddade referenser för dess datakälla eller inte förlita sig på referenser alls.Exempel på det senare är en arbetsbok som kopplas till ett utdrag som inte uppdateras, eller en arbetsbok vars data finns i en fil som ingick i arbetsboken vid publiceringstillfället.Att bädda in inloggningsuppgifter är ett steg som sker i Tableau Desktop (se [Tableau-hjälpen](https://help.tableau.com/current/pro/desktop/sv-se/publishing_sharing_authentication.htm) för mer information).

## Ingen prenumerationsikon

Det går att se en vy men det går inte att prenumerera på den.Detta kan hända avflera anledningar:

- **Inga prenumerationer har schemalagts**: Om inga prenumerationer har schemalagts eller om alla prenumerationsscheman har inaktiverats kommer prenumerationsikonen inte att visas.För att ställa in ett schema för prenumerationer, se [Skapa eller ändra ett schema](https://help.tableau.com/current/server/sv-se/schedule_manage_create.htm).
- **Vyn använder en live-databasanslutning**: Vyer med live-databasanslutningar, där du blir tillfrågad om dina databasuppgifter när du först klickar på vyn, är inte tillgängliga för prenumeration.En prenumeration innehåller en vy (eller arbetsbok), data och ett schema.För att leverera de data som krävs för vyn behöver Tableau Server antingen inbäddade databasuppgifter eller data som inte kräver inloggningsuppgifter.När det gäller live-databasanslutningar har inte Tableau Server inloggningsuppgifterna, utan endast de enskilda användarna har det. Det är därför som du bara kan prenumerera på vyer som antingen inte kräver inloggningsuppgifter eller som har dem inbäddade.

- **Tableau Server är konfigurerad för tillförlitlig autentisering**: Du kanske också kan se en vy men kan inte prenumerera på den (ingen prenumerationsikon) om Tableau Server är konfigurerad för tillförlitlig autentisering.Se [till att du har tillgång till abonnemang](https://help.tableau.com/current/server/sv-se/subscribe_alert_access.htm) för mer information.

- **En livedatabasanslutning använder OAuth-autentisering**: En användare kanske inte kan prenumerera på vyn om OAuth-inloggningsuppgifterna inte har bäddats in i livedatakällan eller sparats med användarens nyckelring, eller om OAuth-uppdateringstoken har gått ut.

## Ta emot ogiltiga eller ”trasiga” prenumerationer

Om du har konfigurerat prenumerationer på test- eller utvecklingsinstanser av Tableau Server utöver din in-produktionsinstans, ska du inaktivera prenumerationer på dina icke-produktionsinstanser.Att hålla prenumerationer aktiverade i alla instanser kan resultera i att dina användare får prenumerationer som verkar vara giltiga men som inte fungerar. Eller så får de prenumerationer även om de har avslutat prenumerationen från vyn eller arbetsboken.

## Saknade bilagor

Du kan lägga till en PDF-bilaga till din prenumeration om administratören har aktiverat detta.Om PDF-bilagan saknas i din prenumeration kan det bero på att PDF-filens storlek överskrider antingen e-postserverns storleksgräns eller den maximala storleksgränsen som ställs in av serveradministratörerna.I Tableau Server kan den maximala storleksgränsen för PDF-bifogade filer till prenumerationer justeras genom konfigurationsalternativet tsm `subscriptions.max_attachment_size_megabytes`.Mer information finns i [Konfigurera aviseringar för serverhändelser](https://help.tableau.com/current/server-linux/sv-se/email.htm) och [Skapa en plats för prenumerationer](https://help.tableau.com/current/server-linux/sv-se/subscribe.htm).

Från och med Tableau 2024.1 kan du skicka e-postmeddelanden med din egen sändningsserver, vilket gör att du kan skicka bilagor med en maximal storlek på 10 MB per e-postmeddelande.

Om du vill aktivera den här funktionen går du till platsinställningarna, letar upp avsnittet Anpassa e-postmeddelanden och markerar rutan bredvid Använd din SMTP-server.

Obs! Om du använder din egen sändningsserver kommer Tableau att försöka skicka ett prenumerationsmejl med en delmängd av bilagan som är under gränsen på 10 MB, men det kan inte garanteras att det fungerar.Om Tableau inte kan skicka bilagan kommer du att se ett meddelande som talar om att bilagan är för stor för att skickas.

## Inaktiverade prenumerationer

Som standard avbryts en prenumeration efter fem på varandra följande misslyckade prenumerationer.För att ändra tröskelvärdet för antalet prenumerationsfel som kan uppstå innan en prenumeration inaktiveras använder du alternativet tsm configuration set, `backgrounder.subscription_failure_threshold_for_run_prevention`.Detta anger tröskelvärdet för antalet misslyckade prenumerationer i följd som krävs innan prenumerationen inaktiveras.Det här är en serveromfattande inställning.

Det är endast serveradministratörer som kan konfigurera tröskelvärdet för antalet misslyckade prenumerationer innan en prenumeration inaktiveras.Information om hur du ställer in denna tröskel finns i [Konfigurera en server för prenumerationer](https://help.tableau.com/current/server/sv-se/subscribe.htm#suspended-subscriptions).

Administratörer får som standard inte e-post när en prenumeration avbryts, utan kan välja att suspendera e-postmeddelanden per plats via **Mina kontoinställningar**.

### Återuppta inaktiverade prenumerationer

Administratörer och abonnemangsägare kan återuppta abonnemang på flera sätt:

- från fliken Min prenumeration i Innehållsinställningar
- från fliken Prenumerationer per arbetsbok
- från fliken Prenumerationer under Uppgifter (endast serveradministratörer)

När en prenumeration återupptas återställs räknaren av misslyckade prenumerationer till noll.Nästa utvärdering av prenumerationen sker vid nästa schemalagda utvärderingstillfälle.

### Det går inte att ställa in prenumerationsfrekvensen till ”När data uppdateras”

Du kan ställa in prenumerationer till att köras när ett utdrag uppdateras om arbetsboken använder en anslutning till ett publicerat utdrag.När du skapar eller ändrar en prenumeration kanske du inte ser ett Frekvens\-alternativ om arbetsboken använder:

- Mer än en extraktuppdatering
- Inga anslutningar till livedata

## Prenumerationer anländer inte (”Fel vid e-postsändning.Kan inte skicka kommando till SMTP-värd.”)

Du kan se ovanstående fel i Windows Event Viewer om prenumerationer inte anländer och din SMTP-server använder krypterade (TLS) sessioner.För att skicka prenumerationer till en SMTP-server som är konfigurerad med TLS, måste du konfigurera säker SMTP på Tableau Server.Läs mer i [Konfigurera SMTP-inställningar](https://help.tableau.com/current/server-linux/sv-se/config_smtp.htm#conf).(Om du upplever detta fel, observera att det fortfarande Tableau Server kommer att indikera att prenumerationer skickas i administratörsvyn [Bakgrundsuppgifter för icke-utdrag](https://help.tableau.com/current/server/sv-se/adminview_backgrnd_nonextract.htm).)

## Saknar datakvalitetsvarningar eller känslighetsetiketter

Datakvalitetsvarningar och känslighetsetiketter ingår i prenumerationsmejl i följande fall:

- Tableau Server eller Tableau Cloud är licensierat med Data Management.Mer information finns i [Om Data Management](https://help.tableau.com/current/server-linux/sv-se/dm_overview.htm).
- Tableau Catalog är aktiverad.Du hittar mer information i [Aktivera Tableau Catalog](https://help.tableau.com/current/server-linux/sv-se/dm_catalog_enable.htm).
- I platsinställningar är kryssrutan under Dataetiketter med hög synlighet i vy- och arbetsboksprenumerationer markerad.(I tidigare versioner fanns kryssrutan under Datakvalitetsvarningar i prenumerationer.)