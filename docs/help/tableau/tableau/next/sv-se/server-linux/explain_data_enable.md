---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2b088d4fc84420b3c4afe6c3f51c3b0c9f7e9cdfe59733255bc0cbe772cced6
title: Inaktivera eller aktivera Förklara data för en plats
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccb255a0554404fd882d6256741de2244a7bf8ad3f502dc95936340814e40dbc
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
    
    - Välj Visa i avsnittet Tillgängligheten för dataguide. Mer information om dataguide finns i [Utforska instrumentpaneler med dataguide](https://help.tableau.com/v0.0/server-linux/sv-se/data_guide.htm).