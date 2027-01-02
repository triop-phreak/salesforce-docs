---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b2310b1a80f183cf67747d7288301e604ce15a02754517ab6d989b1bc77e0ae
title: Hantera användarsynlighet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10fc63c129f526d1bd3e5272c67752c35eb87bc683e46de82dc0dd447135a452
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera användarsynlighet för platsen

Som standard kan alla platsanvändare se alias, projektägarskap och kommentarer från andra användare när behörigheterna tillåter det. Inställningen Användarsynlighet gör att administratörer kan hantera om användare med platsrollerna Viewer och Explorer kan se andra användare och grupper på platsen, vilket kan vara viktigt för platser som används av flera klienter. Mer information om platsroller finns i [Ställa in användarnas platsroller](https://help.tableau.com/current/server-linux/sv-se/users_site_roles.htm).

## Begränsa användarsynlighet

Att ställa in Användarsynlighet till **Begränsad** påverkar vissa samarbetsverktyg och döljer användarinformation i Tableau Cloud och Tableau Server. Begränsad användarsynlighet inaktiverar antingen funktionen för rollen Viewer och Explorer (exklusive rollen platsadministratör – Explorer) eller tar bort användarinformation från andra områden. Observera att rollen Creator och administratörer fortfarande kan se användarinformation när Användarsynlighet är inställt på Begränsad.

Så här begränsar du användarsynlighet för rollen Explorer och Viewer (exklusive rollen platsadministratör – Explorer):

- Navigera till platsens inställningssida
- Välj Begränsad i inställningen Användarsynlighet

Följande är en lista över områden som påverkas när Användarsynlighet är inställt på Begränsad. Om det inte står att funktionen är inaktiverad för alla användare påverkas endast de som inte har rollen administratör – Explorer eller Viewer.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Område</td><td style="font-weight: bold;">Inverkan</td></tr><tr><td>Sök</td><td>Användarinformation visas inte</td></tr><tr><td>Innehållsägare</td><td>Användarinformation visas inte (Explorers och Viewers kan inte se sig själva, men kan se sitt innehåll i Mitt innehåll)</td></tr><tr><td>Profilbilder</td><td>Användarinformation visas inte</td></tr><tr><td>Prenumerationer</td><td><p>Användarinformation visas inte</p><p>&nbsp;</p></td></tr><tr><td>Rekommendationer</td><td>Liknande användare visas inte (alla användare)</td></tr><tr><td>Lägg till/redigera taggar</td><td>Explorers och Viewers kan se taggar men kan inte ta bort eller ändra dem</td></tr><tr><td>”Vem har sett den här vyn?”</td><td>Inaktiverad</td></tr><tr><td>Analys av Fråga data-användning</td><td>Inaktiverad</td></tr><tr><td>Behörighetsdialogrutor</td><td>Inaktiverad</td></tr><tr><td>Namngiven delning</td><td>Inaktiverad (alla användare)</td></tr><tr><td>Aviseringar</td><td><p>Inaktiverad (alla användare)</p><p>Befintliga aviseringar pausade</p></td></tr><tr><td>Kommentarer</td><td>Inaktiverad (alla användare)</td></tr><tr><td>Offentliga anpassade vyer</td><td><p>Inaktiverad (alla användare)</p><p>Befintliga offentliga anpassade vyer visas som privata</p></td></tr><tr><td>Begär åtkomst</td><td>Inaktiverad (alla användare)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Publicera arbetsböcker inaktiverat från Desktop</p><p>Användarinformation visas inte på användarfilter</p></td></tr><tr><td>Tableau Pulse</td><td>Knappen för att visa och hantera följare visas inte för mätvärden</td></tr><tr><td>Tableau-katalog (med <span class="mc-variable Variables.DM_sku variable">Data Management</span>)</td><td><p>Användarinformation visas inte</p></td></tr></tbody></table>

När Användarsynlighet är inställt på Begränsad fungerar Tableau Server REST API- och Metdata API-anrop enligt beskrivningen i tabellen ovan. Det går fortfarande att göra API-anrop som hänvisar till ett känt användar-ID.

Användare på en plats kan interagera med vyer och ändra dem, till exempel använda filter. Om användaren delar sin modifierade vy med andra eller om användaren skapar något från den modifierade vyn (t.ex. ett mätvärde eller en privat anpassad vy) visas användarens namn i URL:en. Se till att URL:en för den här modifierade vyn endast distribueras till användare som har tillåtelse att se personens namn.

**Obs!** Om en användare är medlem på flera platser och man anger en e-postadress på inloggningssidan för Tableau Cloud returneras namnen på alla platser som användaren är medlem på.

### Bästa praxis för att begränsa användarsynlighet

Administratörer kan också kontrollera att användar- och gruppinformation inte syns på följande sätt:

- Konfigurera behörigheter för att endast tillhandahålla innehåll till lämpliga parter. Mer information finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm).
    - Begränsad användarsynlighet döljer identifieringsinformation om användare från sökningen, men kan returnera innehåll som användaren har publicerat. Vid sökning efter ägarens namn inkluderar detta om personen som söker har behörighet att visa innehållet.
    - En användare som publicerar en arbetsbok med en duplicerad titel i samma projekt ser eventuellt en varning om att en arbetsbok med den titeln redan finns.
- Använd säkerhet på radnivå vid behov.
- Kontrollera att metadata i instrumentpaneler inte innehåller användarinformation.
- Kontrollera att beräkningar som är tillgängliga för användare inte innehåller användarmetadata (till exempel användarfilter).

## Återställa fullständig användarsynlighet

När administratörer ställer in Användarsynlighet på Fullständig igen förblir funktioner som var inaktiverade för alla användare genom Begränsad användarsynlighet (till exempel kommentarer och aviseringar) inaktiverade. Administratörer kan återaktivera de här funktionerna via platsens inställningssida.

Tidigare funktionsinställningar behålls inte när Användarsynlighet ställs in på Fullständig och berörda funktioner aktiveras inte automatiskt.