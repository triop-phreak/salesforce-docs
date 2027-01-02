---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49a9315c20d9aa56565e56ecf87e97d0cd7caf7048b6ce129e031d09efa4fa8a
title: Prestanda för flödeskörningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3275bc48fb270a1ba565fa4ca1c8cbb20c299027554a3301612890d8e026dba
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Hoppa till huvudinnehåll](#main-content)

# Prestanda för flödeskörningar

Använd den här vyn för att visa prestandahistorik för alla flöden för en plats. Du kan filtrera efter Flödesnamn, Utmatningsstegnamn, Flödesägare, Typ av körning (schemalagd eller spontan) och den tidpunkt då flödeskörningarna startade. Information om andra administrativa vyer som är tillgängliga för flöden finns i [Övervaka flödets status och prestanda](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_monitor_flow.htm).

![En administrationsvy som visar flödesprestanda över tid. Varje punkt i diagrammet motsvarar en specifik flödeskörning och visar flödets namn, utmatningssteg, ägare, körningstyp samt start- och sluttider.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_admin_views_flow_performance.png)

Här är några frågor som du kan besvara med den här vyn:

- **Vilka flödesuppgifter är schemalagda just nu?** – Det gör du genom att använda filtret Starttid och välja den tidsperiod du är intresserad av. Om du till exempel vill visa flödesuppgifter som är schemalagda inom de närmaste tre timmarna väljer du **Timmar** -> **Nästa** -> och skriver **3**.
- **Vilken varaktighet har flödesuppgifter?** – För att besvara detta klickar du på en markering i vyn så bör du se information, däribland uppgiftens varaktighet.

**Hur många flöden kördes ad hoc och hur många var schemalagda?** – Besvara det genom att använda filtret **Körningstyp** och välja **Ad hoc** eller **Schemalagt**.

**Obs**! Detta fungerar inte i den här versionen och dina data kommer inte att filtreras.

Förutom de frågor som beskrivs ovan finns här några exempel på insikter som du kan samla in:

- De flöden som körs oftast har flest markeringar.
- Om du vill se hur många flöden som körs samtidigt, håll muspekaren över en markering som visar ”**Pågår**” eller ”**Väntande och utvalda**” ”**Behåll endast**” för att filtrera alla flödeskörningar som körs för närvarande.
- Om du vill se hur många flöden som körs samtidigt under ett visst tidsintervall väljer du ett intervall för **starttidsfiltret**. Du kan till exempel välja “**Närmaste tre timmar**” för att se vilka flöden som kommer att köras inom de närmaste tre timmarna.