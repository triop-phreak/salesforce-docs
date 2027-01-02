---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d3d2cb4698c9c0c1f1338fa667e1f8a85bf65b11ec684a16896edb0b70fa436
title: Använda dynamisk zonvisning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 689c504aad961d238b89e72c1beb3c88dbe8fd7e3f851871a76869b3c9b52ecb
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda dynamisk zonvisning

Utrymmet på instrumentpanelen är värdefullt, i synnerhet när du gradvis vill visa insikter om data. Med dynamisk zonvisning kan du dölja eller visa zoner (sektionerade eller flytande instrumentpanelelement) baserat på värdet på ett fält eller en parameter. När du interagerar med instrumentpanelen visas eller försvinner zoner på panelen. Resultatet är en dynamisk instrumentpanel som inte äventyrar din önskade layout.

Även om du redan kan [visa eller dölja objekt genom att klicka på en knapp på en instrumentpanelen](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm#Show), kan du med dynamisk zonvisning visa och dölja objekt automatiskt. Det är perfekt för instrumentpaneler som används av olika användargrupper. Du kanske till exempel vill visa olika användargrupper olika zoner när de besöker din instrumentpanel.

Och du kan dessutom använda dynamisk zonvisning med [parameteråtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_parameters.htm). När en användare till exempel klickar på en markering på en visualisering, visas en zon som tidigare var dold. Detta är optimalt för komplexa instrumentpaneler då det låter dig välja när mer ingående data ska avslöjas.

## Fälttyper som stöds

För att ett fält eller en diameter ska kunna användas med dynamisk zonvisning måste det vara

- boolesk
- ett enkelt värde
- oberoende av visualiseringen, vilket innebär att fältet returnerar ett konstant värde oberoende av visualiseringsstrukturen, såsom en beräkning med fast detaljnivå (LOD).

## Konfigurera en dynamisk instrumentpanelszon

Följande exempel har två blad som använder [Superstore-data](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-connect.htm): det första bladet har ett stapeldiagram med Försäljning per kategori och det andra bladet har ett stapeldiagram med Försäljning per underkategori. Genom att använda dynamisk zonvisning blir det andra bladet endast synligt efter att en markering har klickats i zonen Försäljning per kategori. Det här exemplet bygger på ett beräknat booleskt fält, som används som källfält för en parameteråtgärd. För att beräkningen ska användas som källfält för parameteråtgärden måste beräkningen läggas till kortet Markeringar.

1. [Skapa en parameter](https://help.tableau.com/current/pro/desktop/sv-se/parameters_create.htm) från bladet Försäljning per kategori. I det här exemplet måste parametern Datatyp ställas in som boolesk.
2. [Skapa ett beräknat fält](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_formulas.htm) från bladet Försäljning per kategori. I det här exemplet används följande beräkning: `True`
3. På bladet Försäljning per kategori drar du beräkningen som du skapade till Detaljer på kortet Markeringar.
4. Skapa en instrumentpanel.
5. Dra bladet som du alltid vill ska vara synligt till din instrumentpanel. I vårt exempel vill vi att försäljning per kategori alltid ska vara synlig.
6. Från instrumentpanel klickar du på zonen Försäljning per kategori (instrumentpanelobjekt). Därefter skapar du [en parameteråtgärd](https://help.tableau.com/current/pro/desktop/sv-se/actions_parameters.htm) från menyn Arbetsblad på din instrumentpanel. I det här exemplet använder vi följande åtgärd Ändra parameter:  
    Källbladet är inställt på att använda instrumentpanelen du skapade och bladet Försäljning per kategori.  
    Målparametern är den parameter du skapade.  
    Källfältet är beräkningen du skapade.  
    ![En parameteråtgärd konfigurerad enligt beskrivningen i texten som föregår denna bild](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_zone_action.png)
7. Dra arbetsbladet Försäljning per underkategori till din instrumentpanel.
8. Klicka på zonen Försäljning per kategori. I det övre högra hörnet klickar du på rullgardinspilen och väljer Använd som filter.
9. Klicka på zonen Försäljning per underkategori och klicka sedan på fliken Layout.
10. Markera kryssrutan för Styr synlighet med värde.
11. I rullgardinsmenyn väljer du parametern du skapade för att kontrollera zonens synlighet.

**Obs!** Om alternativet för att styra synlighet med hjälp av värde inte innehåller det fält du vill använda behöver du se till att fältet är en fälttyp som stöds.

![Kryssrutan ”Kontrollera synlighet med hjälp av värde” är markerad och en parameter som heter ”Dölj zon med parameter” är vald](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_zone_visibility.png)

När du nu klickar på en kategorimarkering i zonen Försäljning per kategori visas zonen Försäljning per underkategori i din instrumentpanel.

![Animering av någon som klickar på en markering på en instrumentpanel som gör att ett annat diagram visas med hjälp av dynamisk zonvisning](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_zone_demo.gif)

## Förstå begränsningar och extrema fall

Dynamisk zonvisning fungerar inte när du använder arbetsbladet i [berättelser](https://help.tableau.com/current/pro/desktop/sv-se/stories.htm) (en sekvens med visualiseringar som samverkar för att förmedla information).