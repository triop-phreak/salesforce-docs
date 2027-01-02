---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88f74e549fb632910ea5dfc7ee8c20efff705e292125cb251fb6d106ffc59d53
title: Skapa anpassade administratörsvyer
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_postgres.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24214ae3a4af40991a8b28e2766f0ddd65e9968f86c7182b3cade13b33fa45a1
description: Build custom administrative views by connecting Tableau Desktop to the Tableau Server repository.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa anpassade administratörsvyer

Utöver de fördefinierade administratörsvyerna på sidan ”Underhåll” på servern kan du använda Tableau Desktop till att skicka frågor och skapa egna analyser av serveraktivitet. Detta gör du genom att ansluta till och fråga vyer i Tableau Server-lagringsplatsen med en av två inbyggda användare: användaren ”tableau” eller användaren ”readonly”.

Mer information om hur du ansluter till Tableau Server-lagringsplatsen finns i [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/v0.0/server-linux/sv-se/perf_collect_server_repo.htm).

- Användaren **tableau** – Användaren tableau har tillgång till särskilda vyer och en underuppsättning av tabeller i lagringsplatsdatabasen. Dessa vyer och tabeller tillhandahålls för att administratörer ska kunna skapa anpassade administratörsvyer. Tableau vidtar åtgärder för att begränsa möjligheter att ändra dessa tabeller och vyer, så att anpassade vyer som skapas med dem inte kraschar.
- Användaren **readonly** – Användaren readonly har tillgång till ett stort antal tabeller med lagringsplatser, som tillhandahåller mer data om serveranvändning. Administratörer kan även använda dessa till att skapa anpassade administratörsvyer, men många av tabellerna är primärt avsedda som stöd för Tableau Servers funktionalitet och kan ändras eller tas bort utan förvarning. Detta innebär att vyer som skapas från dessa tabeller kan krascha när databasstrukturen ändras.

Exempel på anpassade administratörsvyer finns i [Tableau Community](https://help.tableau.com/v0.0/server-linux/sv-se/%3Chttps://community.tableau.com/s/global-search/%40uri#q=custom admin views&t=All&f:content-type-facet=[Community]>). Du kan även använda den tillfälliga arbetsbok som genereras när du visar de inbyggda administratörsvyerna.

Innan du ansluter med en av de inbyggda användarna måste du aktivera åtkomst till Tableau Server-databasen. När du har gjort det kan du använda Tableau Desktop för att ansluta till och fråga databasen som användaren tableau eller som användaren readonly.

`tsm configuration set`\-alternativet [granskning.aktiverad](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm#auditing) styr huruvida Tableau Server samlar historisk användaraktivitet och annan information på lagringsplatsen. Det är aktiverat som standard. Tänk på att insamling av historiska händelser påverkar storleken på Tableau Servers säkerhetskopieringsfil (.tsbak).

- Alla `hist_`\-tabeller styrs av `tsm configuration set`\-alternativet [wgserver.granskningshistorik\_förfaller\_dagar](https://help.tableau.com/v0.0/server-linux/sv-se/cli_configuration-set_tsm.htm#wgserver), som styr hur många dagar av händelsehistorik som ska sparas på lagringsplatsen. Standardvärdet är 183 dagar.
- Tabellen `_http_requests` rensas från alla data som är äldre än 7 dagar när du kör [tsm maintenance cleanup](https://help.tableau.com/v0.0/server-linux/sv-se/cli_maintenance_tsm.htm#cleanup) med alternativet `--http-requests-table`. Du hittar mer information i [Ta bort filer som inte behövs](https://help.tableau.com/v0.0/server-linux/sv-se/maintenance_cleanup.htm).
- Tabellen `_background_tasks` rensas automatiskt och sparar data för de senaste 30 dagarna.
- Alla andra tabeller med namn som inleds med prefixet ”\_” innehåller aktuella data.

Mer information om tabellerna i Tableau Server-lagringsplatsen finns i [dataordlistan i arbetsgruppsdatabasen](https://tableau.github.io/tableau-data-dictionary/2023.1/data_dictionary.htm) (på engelska).