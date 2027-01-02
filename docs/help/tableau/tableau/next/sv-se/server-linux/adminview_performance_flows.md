---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41d14b6344d357f5b83ee0cce93193f70e6e5c9cb1d42d8e6c63a2238951eaa7
title: Prestanda för flödeskörningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba6debc15dcb1a24e8c2ef1383748b235642da25550ec23d0398bbb1a0777756
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Prestanda för flödeskörningar

Använd den här vyn för att visa prestandahistorik för alla flöden för en plats. Du kan filtrera efter Flödesnamn, Utmatningsstegnamn, Flödesägare, Typ av körning (schemalagd eller spontan) och den tidpunkt då flödeskörningarna startade. Information om andra administrativa vyer som är tillgängliga för flöden finns i [Övervaka flödets status och prestanda](https://help.tableau.com/v0.0/server-linux/sv-se/prep_conductor_monitor_flow.htm).

![En administrationsvy som visar flödesprestanda över tid. Varje punkt i diagrammet motsvarar en specifik flödeskörning och visar flödets namn, utmatningssteg, ägare, körningstyp samt start- och sluttider.](/tableau/next/sv-se/server-linux/sv-se/Img/prep_conductor_admin_views_flow_performance.png)

Här är några frågor som du kan besvara med den här vyn:

- **Vilka flödesuppgifter är schemalagda just nu?** – Det gör du genom att använda filtret Starttid och välja den tidsperiod du är intresserad av. Om du till exempel vill visa flödesuppgifter som är schemalagda inom de närmaste tre timmarna väljer du **Timmar** -> **Nästa** -> och skriver **3**.
- **Vilken varaktighet har flödesuppgifter?** – För att besvara detta klickar du på en markering i vyn så bör du se information, däribland uppgiftens varaktighet.

**Hur många flöden kördes ad hoc och hur många var schemalagda?** – Besvara det genom att använda filtret **Körningstyp** och välja **Ad hoc** eller **Schemalagt**.

**Obs**! Detta fungerar inte i den här versionen och dina data kommer inte att filtreras.

Förutom de frågor som beskrivs ovan finns här några exempel på insikter som du kan samla in:

- De flöden som körs oftast har flest markeringar.
- Om du vill se hur många flöden som körs samtidigt, håll muspekaren över en markering som visar ”**Pågår**” eller ”**Väntande och utvalda**” ”**Behåll endast**” för att filtrera alla flödeskörningar som körs för närvarande.
- Om du vill se hur många flöden som körs samtidigt under ett visst tidsintervall väljer du ett intervall för **starttidsfiltret**. Du kan till exempel välja “**Närmaste tre timmar**” för att se vilka flöden som kommer att köras inom de närmaste tre timmarna.