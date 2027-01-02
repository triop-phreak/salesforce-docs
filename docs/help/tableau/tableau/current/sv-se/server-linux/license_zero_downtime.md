---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ea044e46f27f3eb657f479a5596b89e81d7f80a0d241bbec9f1af52c34980a8
title: Avbrottsfri licensiering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 574f23b364f5a1a237e4a601549430e15943a187308fba119bd84a318c2c257d
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Hoppa till huvudinnehåll](#main-content)

# Avbrottsfri licensiering

Med avbrottsfri licensiering, som introducerades i Tableau Server version 2021.1, kan du tillämpa de flesta licensieringsändringarna i Tableau Server utan att du behöver starta om när licensieringens slutdatum, kapacitet eller installerade funktioner ändras.

## När måste du starta om Tableau Server?

När du tillämpar en licensuppdatering som inte kräver omstart visas följande meddelande i Tableau Server: Den uppdaterade licensieringsinformationen används på servern. Det finns dock vissa situationer då en licensuppdatering kräver omstart av Tableau Server. Om du till exempel aktiverar eller inaktiverar en produktnyckel som gör att antalet funktioner minskar eller som ändrar antalet tillåtna anslutningar till datakällor måste du starta om Tableau Server när du har gjort ändringarna. Om en omstart krävs visas följande meddelande i Tableau Server: Tillämpa uppdaterad licensinformation genom att starta om servern. I följande tabell ser du när licensändringar kräver omstart av Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Typ av licensändring</th><th>Krävs omstart?</th></tr><tr><td>Förlänga en licensperiod</td><td>Nej</td></tr><tr><td>Utöka eller begränsa användarlicensens funktioner</td><td>Nej</td></tr><tr><td>Lägga till primära licensfunktioner</td><td>Nej</td></tr><tr><td>Begränsa primära licensfunktioner</td><td>Ja</td></tr><tr><td>Lägga till en <span class="mc-variable Variables.DM_sku variable">Data Management</span>- eller <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens</td><td>Nej</td></tr><tr><td>Ta bort en <span class="mc-variable Variables.DM_sku variable">Data Management</span>- eller <span class="mc-variable Variables.ITM_name variable">Advanced Management</span>-licens</td><td>Ja</td></tr><tr><td>Öka eller minska antalet tillåtna datakällor</td><td>Ja</td></tr><tr><td>Produktnyckeln har upphört att gälla</td><td>Ja</td></tr></tbody></table>