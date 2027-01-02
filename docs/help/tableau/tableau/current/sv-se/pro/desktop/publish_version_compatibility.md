---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd504df9a1614e709e11045131a517f763b569942051af14ae9173feb4a6825c
title: Göra arbetsböcker kompatibla med äldre versioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e76176b193cc4b3c1e912f9eaf1f22de6f4f2f3066ad70094828f18910b8940c
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Göra arbetsböcker kompatibla med äldre versioner

Du kan nedgradera arbetsböcker för att dela dem med personer som använder äldre versioner av Tableau.

**Viktigt:** När du nedgraderar till en äldre version försvinner alla funktioner som inte är tillgängliga i den versionen.Dessutom måste alla beräknade fält som skapats i den nyare versionen och som använder funktioner som inte är tillgängliga i den äldre versionen korrigeras eller tas bort manuellt vid nedgraderingen.

## Exportera till en tidigare version från Tableau Desktop

1. I Tableau Desktop väljer du Fil > Exportera som version och väljer sedan den version som du vill nedgradera till.(Den tidigaste versionen du kan exportera är Tableau Desktop 10.5.)

![Listrutemenyn Exportera som version med versioner som är tillgängliga för export](/tableau/current/sv-se/pro/desktop/sv-se/Img/export_as.png)

3. Spara arbetsboken i Min Tableau-lagringsplats eller valfri mapp.

## Nedgradera en arbetsbok när du publicerar till Tableau Server

Om du använder en nyare version av Tableau Desktop med en äldre version av Tableau Server kan du nedgradera till den äldre Tableau Server-versionen när du väljer Server > Publicera arbetsbok.Ett varningsmeddelande visas, som säger att arbetsboken kommer att nedgraderas vid publicering:

![Dialogrutan Publicera arbetsbok till Tableau Server med följande varning: ”Servern kör en äldre version än din kopia av Tableau Desktop.Arbetsboken kommer att nedgraderas och kan tappa viss funktionalitet.Alla datakällor måste bäddas in i arbetsboken.”](/tableau/current/sv-se/pro/desktop/sv-se/Img/downgrade_workbook.png)

Om du senare öppnar den nedgraderade arbetsboken i den nyare versionen av Tableau Desktop ser du ett meddelande likt det nedanstående.Det kan hända att du då måste lägga till de funktioner som togs bort när arbetsboken nedgraderades.

![Varningsmeddelande: Arbetsboken kommer att uppgraderas från version 10.3 till version 10.4 när den sparas.Den uppgraderade filen kan inte läsas av tidigare versioner av programmet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/downgrade_workbook_upgrade.png)

**Obs!** Datakällor nedgraderas inte vid publicering.

## Ladda ner en äldre version från Tableau Cloud eller Tableau Server

Om du använder Tableau Cloud eller Tableau Server kan du ladda ner en arbetsbok som ska öppnas i en äldre version av Tableau Desktop.

1. Du kan identifiera vilken version av Tableau Desktop du använder genom att välja Hjälp > Om Tableau på menyn längst upp.
    
    ![Hjälpmeny i Tableau Desktop med Om Tableau valt](/tableau/current/sv-se/pro/desktop/sv-se/Img/Desktop_AboutTableau.png)
2. I Tableau Server eller Tableau Cloud öppnar du den vy du vill ladda ner.
3. Klicka på knappen **Ladda ner** och sedan på **Tableau-arbetsbok**.
4. Välj den version du vill exportera till.(Den tidigaste versionen du kan ladda ner är Tableau Desktop 10.5.)

Mer information finns i [Ladda ner vyer och arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/export.htm).

## Ytterligare kompatibilitetsresurser

I Tableau-driftsättningsguiden finns mer information om hur olika versioner av Tableau interagerar under [Göra arbetsböcker kompatibla mellan versioner](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_compatibility.htm).