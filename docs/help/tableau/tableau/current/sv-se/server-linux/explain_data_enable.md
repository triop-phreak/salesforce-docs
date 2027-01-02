---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e79f6cc4319b465dfd4744a651733fc4dc0b5e0edbb2aa87fa467561c3feb5a
title: Inaktivera eller aktivera Förklara data för en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f24cc65319ebd63f66b5e9711c6a68118a717beada17c575c6eabef0143de866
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
    
    - Välj Visa i avsnittet Tillgängligheten för dataguide. Mer information om dataguide finns i [Utforska instrumentpaneler med dataguide](https://help.tableau.com/current/server-linux/sv-se/data_guide.htm).