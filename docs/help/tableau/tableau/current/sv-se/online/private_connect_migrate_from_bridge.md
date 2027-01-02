---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95ae6e15688f13721e0478918e3572c886634b449dca709bd2c5d7751fab0652
title: Migrera från Tableau Bridge till Utgående privat anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/sv-se/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49e546b1746b882ee26b7aacb8d5c26ce368d1eaf085d0a7e23be10538117178
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Migrera från Tableau Bridge till Utgående privat anslutning

Tableau Bridge, Data Connect och Privat anslutning uppfyller alla de säkerhets- och nätverkskrav som är vanliga när du arbetar med Tableau Cloud och privata data. I vissa fall är Privat anslutning en enklare lösning med lägre underhåll än Tableau Bridge eller Data Connect, och det kan vara en god idé att uppdatera en arbetsbok eller datakälla så att den använder Privat anslutning i stället för Tableau Bridge eller Data Connect. Du kan uppdatera en arbetsbok eller datakälla till att använda Privat anslutning genom att ändra anslutningens servernamn (och port om det behövs).

## Uppdatera en datakälla eller arbetsbok till att använda en privat anslutning

### Förutsättningar

Du måste känna till följande:

- Den privata anslutningens anslutningsadress. Platsadministratören och molnadministratören har tillgång till anslutningsadressen.
- Portnumret för databasen, om det skiljer sig från det aktuella. Portnumret beror på hur slutpunktstjänsten i AWS har konfigurerats, och den person som konfigurerade den (eller kommunicerade med den som gjorde det) bör veta om det behövs ett annat portnummer. Platsadministratören och molnadministratören bör också veta.

### Uppdatera anslutningsinformationen

1. I det vänstra navigeringsfältet väljer du Utforska.
2. Gå till den publicerade datakällan eller arbetsboken.
3. Om det är en datakälla går du till fliken Anslutningar. Om det är en arbetsbok går du till fliken Datakällor.
4. Välj åtgärdsmenyn (...) för anslutningen eller datakällan och välj sedan Redigera anslutning.
5. Ändra servernamnet till den privata anslutningens anslutningsadress.
6. Ändra serverporten till den nya porten (om det behöver ändras).
7. Ändra nätverkstypen till Tableau Cloud.
8. Välj Spara.

### Överväganden för resurser med schemalagda extraktuppdateringar

- Om du ändrar Nätverkstyp från Privat nätverk till Tableau Cloud ändras inte den nätverkstyp som används av befintliga extraktuppdateringsscheman. Om du ändrar nätverkstypen för en resurs som associerats med ett befintligt extraktuppdateringsschema så måste du skapa ett nytt extraktuppdateringsschema.
- Extraktuppdateringar via privata anslutningar räknas in i [samtidiga uppdateringar](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm#site-extract-refresh-capacity), medan vissa extraktuppdateringar med Tableau Bridge inte gör det.