---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4399af706f01fd770a0a9ea4d5f960096056b7ff0f4b4ed5dac5a4503c53a61
title: Inaktivera eller aktivera Förklara data för en plats
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74e5390b3d9fe75265301ffc8d1a43127687690984bec02eb88ced78d18004a9
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera eller aktivera Förklara data för en plats

Förklara data är som standard aktiverat för platser, men Tableau-administratörer kan inaktivera det.

1. Gå till de allmänna inställningarna för platsen.
2. (Endast Tableau Server) I delen Webbredigering markerar du Låt användare redigera arbetsböcker i sina webbläsare.
3. I delen Tillgänglighet för Förklara data kan du välja bland dessa alternativ:
    
    - Med Aktivera kan Creator- och Explorer-användare med rätt behörighet köra Förklara data i redigeringsläge. Alla användare med rätt behörighet kan köra Förklara data när det är aktiverat för visningsläge.
    - Med Inaktivera hindras alla användare från att köra Förklara data och från att komma åt inställningar för Förklara data i arbetsböcker.
4. Gör så här för att använda Förklara data i Tableau Cloud och Tableau Server 2023.3 eller senare:
    
    - Välj Visa i avsnittet Tillgängligheten för dataguide. Mer information om dataguide finns i [Utforska instrumentpaneler med dataguide](https://help.tableau.com/v0.0/pro/desktop/sv-se/data_guide.htm).