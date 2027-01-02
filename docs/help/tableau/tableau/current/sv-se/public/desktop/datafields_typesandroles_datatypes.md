---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 312544f96547a2f6f50a075efe123ec5e8e69d960dd9769defcc354c8e34e4ed
title: Datatyper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 002d7bc8730ac33a097158c3d54d4104f4fa445c03ccf7c4ff34ffd098b0d388
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Datatyper

Alla fält i en datakälla har en datatyp. Datatypen anger vilken typ av information som lagras i fältet, t.ex. heltal (410), datum (2025-01-23) eller strängar (”Belgien”). Datatypen för ett fält visas i rutan **Data** med någon av ikonerna nedan.

## Ikoner för datatyp i Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Ikon</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Datatyp</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_text.png" style="text-align: center;" alt="Text- eller strängvärden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Textvärden (sträng)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_date.png" style="text-align: center;" alt="Ikonen för datavärden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datumvärden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_datetime.png" alt="Datum- och tidsvärden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datum- och tidsvärden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_number.png" style="text-align: center;" alt="Numeriska värden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Numeriska värden (heltal eller decimal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_bool.png" style="text-align: center;" alt="Ikonen för sanna booleska värden."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Booleska värden (endast relationella)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/geoicon.png" style="text-align: center;" alt="Ikonen för att den geografiska rollen tillämpas på fältet."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Geografiska värden (används med kartor)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bildroll (används med webbadresser för bilder)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="Ikonen för klustergrupper."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Klustergrupp (används med <a href="https://help.tableau.com/current/public/desktop/sv-se/clustering.htm" target="_blank" class="xref">Hitta kluster i data</a>)</td></tr></tbody></table>

Du kan ändra dataypen för ett fält antingen på sidan **Datakälla** eller i rutan **Data**.

## Ändra datatypen för ett fält på sidan Datakälla

Ibland händer det att Tableau tolkar datatypen fel för ett fält. Till exempel kanske ett fält som innehåller datum tolkas som datatypen för heltal, i stället för datatypen för datum.

Du kan ändra datatypen för ett fält som fanns i den ursprungliga datakällan (till skillnad från ett beräknat fält som skapats i Tableau) på sidan **Datakäll**a.

1. Klicka på ikonen för datatyp för fältet (se tabellen nedan).
2. Välj en ny datatyp i listrutan.
    
    ![En listrutemeny för datatyper, med alternativen Sträng och Standard markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/datatype0.png)

**Tips:** Det är viktigt att du ändrar datatypen innan du skapar ett extrakt. Annars kan det hända att dina data inte stämmer. Om ett fält med flyttal i den ursprungliga datakällan exempelvis tolkas som ett heltal av Tableau och du skapar extraktet innan du ändrar fältets datatyp, så blir precisionen i det resulterande flyttalsfältet i Tableau lägre.

Information om hur du ändrar datatyp på sidan Datakälla finns i [Sidan Datakälla](https://help.tableau.com/current/public/desktop/sv-se/environment_datasource_page.htm).

## Ändra datatypen för ett fält i rutan Data

Om du vill ändra datatypen för ett fält i rutan Data klickar du på ikonen till vänster om fältnamnet och väljer en ny datatyp i listrutan.

![En listrutemeny som visar datatyperna för ett fält, med sträng markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/datatype2.png)

## Ändra datatypen för ett fält i vyn

Om du vill ändra datatypen för ett fält i en vy högerklickar du på (Ctrl-klicka på Mac) fältet i rutan Data, väljer Ändra datatyp och väljer rätt datatyp i listrutan.

![En listrutemeny med Ändra datatyp, strängen och standardunderalternativen valda.](/tableau/current/sv-se/public/desktop/sv-se/Img/datatype1.png)

**Obs!** Ibland har data i databasen högre precision än vad Tableau kan återge. När du lägger till sådana värden i vyn visas en varning om precisionen i det högra hörnet i statusfältet. Läs mer i avsnittet [Information på statusfältet](https://help.tableau.com/current/public/desktop/sv-se/environment_workspace.htm#StatusBar).

## Blandade datatyper i data från filer

De flesta kolumner i en Microsoft Excel-, Microsoft Access- eller CSV-fil (kommaavgränsade värden) innehåller värden som hör till samma datatyp (booleska, datum, nummer eller text). När du ansluter till filen skapas automatiskt ett fält i relevant område i rutan Data för varje kolumn. Datum- och textvärden är dimensioner och nummer är mätvärden.

Filer som du ansluter till kan dock innehålla kolumner med olika datatyper, t.ex. nummer och text eller nummer och datum. När du ansluter till filen mappas kolumnen med blandade värden till ett fält med en enda datatyp i Tableau. Det betyder att en kolumn som innehåller nummer och datum kan mappas till datatypen för nummer (och därför behandlas som ett mätvärde), eller till datatypen för datum (och följaktligen behandlas som en dimension i Tableau.)

Tableau bestämmer hur kolumner med blandade värden ska mappas till datatyper baserat på datatyperna på de första 10 000 raderna i en Excel-datakälla, och de första 1 024 raderna i en CSV-datakälla. Om merparten av de första 10 000 raderna exempelvis är textvärden så mappas hela kolumnen med datatypen för text.

**Obs!** Tomma celler genererar också kolumner med blandade värden eftersom de varken har text-, datum- eller nummerformat.

När Tableau försöker avgöra datatypen för fälten och värdena i ett fält inte matchar datatypen så hanteras fältet på något av flera sätt, beroende på vilken datatyp det rör sig om. Till exempel kan fälten ibland fyllas med null-värden, som du ser i följande tabell:

| Mappad datatyp | Så här behandlas andra datatyper i fältet: |
| --- | --- |
| Text | Datum och nummer behandlas som text. Null-värden skapas inte. |
| Datum | Text behandlas som null-värden. Ett nummer behandlas som dagen i numerisk ordning från 1900-01-01. |
| Nummer | Text behandlas som null-värden. Ett datum behandlas som antalet dagar sedan 1900-01-01. |
| Booleskt | Text, datum och nummer behandlas som null-värden. |

Om du får problem med fält som baseras på kolumner med blandade värden när du analyserar data, kan du göra något av följande:

- Formatera tomma celler i den underliggande datakällan så att de matchar datatypen för kolumnen.
- Skapa en ny kolumn som inte innehåller de blandade värdena.