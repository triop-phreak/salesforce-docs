---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3722c9099ea641bf18d542617e61ebe86248777064dc224703cfe994943da755
title: Formatera geografiska fält i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d43779383eefcba061c7e7e541d4968b3fd382889e0904276984f3ba4f946ef4
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Tilldela geografiska roller

Den här artikeln beskriver hur du tilldelar en geografisk roll till ett fält i Tableau så att det kan användas för att skapa en kartvy.

En _geografisk roll_ associerar varje värde i ett fält med ett latitud- och longitudvärde. När du tilldelar en geografisk roll till ett fält, tilldelas latitud- och longitudvärdena till varje dataplats baserat på de som redan är integrerade i Tableaus karterver.

## Tilldela en geografisk roll till ett fält

Att tilldela en geografisk roll baserat på typ av plats (t.ex. län kontra postnummer) bidrar till att säkerställa att dina data ritas korrekt i kartvyn. Du kan till exempel tilldela den geografiska rollen Ort till ett fält som innehåller en lista med namn på orter.

När ett fält tilldelas en geografisk roll skapar Tableau en kartvy när du lägger till fältet i **Detalj** på kortet **Markeringar**. Med andra ord _geokodar_ Tableu informationen i det fältet.

**Så här tilldelar du en geografisk roll till ett fält:**

- Klicka på datatypikonen bredvid fältet i rutan Data, välj Geografisk roll och välj sedan den geografiska roll som du vill tilldela fältet.

![Menyn Geografiska roller för val av geografisk rolltyp.](/tableau/current/sv-se/pro/desktop/sv-se/Img/georoles1.png)

När du tilldelar ett fält en geografisk roll lägger Tableau till två fält i området Mätvärden i rutan Data: latitud (genererat) och longitud (genererat).

Dessa fält innehåller latitud- och longitudvärdena som är tilldelade de geografiska rollerna Latitud och Longitud. Om du dubbelklickar på vart och ett av dessa fält lägger Tableau till dem på hyllorna Kolumner och Rader samt skapar en kartvy med hjälp av Tableau-bakgrundskartan.  
![Latitud- och longitudmätvärden genererade av Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/georoles2.png)

## Typer av geografiska roller i Tableau

Följande tabell beskriver de geografiska roller som är tillgängliga i Tableau. Många av rollerna är internationella, men vissa är begränsade till endast USA.

Du kan tilldela geografiska roller till fält baserat på vilken typ av geografisk data de innehåller. Till exempel kan du tilldela den geografiska rollen Flygplats till ett fält som innehåller IATA-koder (International Air Transport Association).

Om dina platsdata inte passar in i någon av dessa roller kan du behöva importera anpassad geokodning för att rita data i en karta. Mer information finns i [Geokodplatser Tableau känner inte igen och ritar inte ut dem på en karta](https://help.tableau.com/current/pro/desktop/sv-se/custom_geocoding.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Geografisk roll</b></td><td class="BodyD-Column1-Body1"><b>Tilldela den här rollen till ett fält om det innehåller:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Flygplats</td><td class="BodyD-Column1-Body2">Flygplatskoder från International Air Transport Association (IATA) eller International Civil Aviation Organization (ICAO)</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Områdeskod (USA)</td><td class="BodyD-Column1-Body1">Riktnummer i USA, endast siffror.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (USA)</td><td class="BodyD-Column1-Body2">Amerikanska Core Based Statistical Areas (CBSA), som inkluderar Metropolitan Statistical Areas (MSA), enligt definitionen av United States Office of Management and Budget. CBSA/MSA-koder och namn känns igen.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Ort</td><td class="BodyD-Column1-Body1">Orter över hela världen med en folkmängd på 15&nbsp;000 eller mer. Namnen är på engelska (brittisk eller amerikansk), franska, tyska, spanska, portugisiska (brasiliansk), japanska, koreanska och kinesiska (förenklad och traditionell).</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kongressdistrikt (USA)</td><td class="BodyD-Column1-Body2">USA:s kongressdistrikt.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Land/region</td><td class="BodyD-Column1-Body1">Länder, regioner och territorier över hela världen. Namnen är på engelska (brittisk eller amerikansk), franska (Kanada och Frankrike), tyska, spanska, portugisiska (brasiliansk), japanska, koreanska, kinesiska (förenklad och traditionell), svenska, thailändska och nederländska. Tableau känner även igen FIPS 10, ISO 3166-1 alfa 2 och ISO 3166-1 alfa 3. Namn ingår i olika former, inklusive långa, korta och olika förkortningar.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kommun</td><td class="BodyD-Column1-Body2">Sekundära administrativa indelningar för utvalda länder. Till exempel amerikanska counties, franska departement, tyska Kreise etc.<br><br><b>Obs!</b> Definitioner av sekundär administrativ indelning varierar från land till land. I Tableau är alla sekundära administrativa indelningar geokodade med kommunens geografiska roll. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/maps_data.htm#Counties" class="xref">Platsdata som Tableau stöder för att skapa kartvyer</a>.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">NUTS Europa</td><td class="BodyD-Column1-Body1">Koder för NUTS (nomenklaturen för statistiska territoriella enheter), nivå 1–3. Koder och namn, inklusive synonymer, stöds.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitud</td><td class="BodyD-Column1-Body2">Latitud i decimaler. Endast tillgängligt för numeriska fält.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitud</td><td class="BodyD-Column1-Body1">Longitud i decimaler. Endast tillgängligt för numeriska fält.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Län/landskap</td><td class="BodyD-Column1-Body2">Världsomspännande indelningar för delstat, provins och andra primära administrativa indelningar. Namnen är på engelska (brittisk eller amerikansk), franska, tyska, spanska, portugisiska (brasiliansk), japanska, koreanska och kinesiska (förenklad och traditionell). <b>Obs!</b> Vissa namn är endast tillgängliga med lokal stavning.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">Postnummer</td><td class="BodyA-Column1-Body1">Postnummer och postkoder för utvalda länder. Till exempel amerikanska femsiffriga postnummer, australiska fyrsiffriga postnummer, tyska femsiffriga postnummer etc. Mer information finns i avsnittet <a href="https://help.tableau.com/current/pro/desktop/sv-se/maps_data.htm#ZIP" target="_blank" class="xref">Platsdata som Tableau stöder för att skapa kartvyer</a>.</td></tr></tbody></table>

## Se även:

[Platsdata som Tableau stöder för att skapa kartvyer](https://help.tableau.com/current/pro/desktop/sv-se/maps_data.htm)

[Geokodplatser Tableau känner inte igen och ritar inte ut dem på en karta](https://help.tableau.com/current/pro/desktop/sv-se/custom_geocoding.htm)

[Blanda geografiska data](https://help.tableau.com/current/pro/desktop/sv-se/maps_customgeocode_ex_datablend.htm)

[Skapa Tableau-kartor från filer från spatialfiler](https://help.tableau.com/current/pro/desktop/sv-se/maps_shapefiles.htm)

[Redigera okända eller tvetydiga platser](https://help.tableau.com/current/pro/desktop/sv-se/maps_editlocation.htm)