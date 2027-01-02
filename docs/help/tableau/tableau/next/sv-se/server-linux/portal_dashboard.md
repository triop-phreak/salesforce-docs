---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb314d157f41f50b6fe0e23ae0b8711c0b74c85b62b4c73d08a32c5e2c798703
title: Kundportaler baserade på instrumentpanelen
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/portal_dashboard.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/portal_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bf1776e526a4ff432dae1f176ab6e1a4094b0e23a08c9d5012c5994e98dd558
description: Build a dashboard-based custom portal to create a branded content experience.
---
[Hoppa till huvudinnehåll](#main-content)

# Kundportaler baserade på instrumentpanelen

**Obs!** Den här översikten har inspirerats av Tableau-visionären Mark Jacksons skapelser. [Kolla in Marks blogg](http://ugamarkj.blogspot.sg/2013/12/customizing-tableau-server-experience.html) för mer information om processen.

[Standardgränssnittet i Tableau Cloud eller Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm) fungerar utmärkt för många organisationer. Om du dock vill skapa en företagsbaserad upplevelse och inte har kunskaper om API-utveckling bör du överväga att skapa en kundportal baserad på en Tableau-instrumentpanel. En kundportal låter dig organisera innehåll kring specifika avdelningar eller jobbroller. Du kan till och med blanda in utbildning som hjälper människor att interagera med data på ett mer komplett sätt. Allt eftersom volymen av Tableau-innehåll växer leder en kundportal användare direkt till de data de behöver. Samtidigt erbjuder den enkel tillgång till relaterade vyer och Tableau Server\-sökningar som låter dem enkelt utforska vidare.

## Skissa på en portaldesign

Börja utan att öppna Tableau. Skissa på papper eller i annan valfri programvara. Tänk på strukturen för organisationen och antalet Tableau-vyer som gäller för varje grupp av användare. Behöver du bara en visningsnivå som direkt pekar på innehåll? Du kanske istället behöver börja med en huvudsida som tillhandahåller navigeringslänkar för separata grupper av användare eller typer av rapporter. Denna kan sedan följas av en andra nivå med relaterade instrumentpaneler och vyer.

![Ett diagram som visar sambandet mellan medicinsk personal, anläggningar och deras tillhörande data.](/tableau/next/sv-se/server-linux/sv-se/Img/portal_sketch.png)

När du har fått åsikter om designen från intressenter och dataanvändare är du redo att gå vidare till nästa fas.

## Samla bilder för logotyper och navigeringselement

Börja tänka på bilder medan du förfinar din första prototyp och samla dem sedan från bibliotek med clipart eller godkänd varumärkesgrafik. Alternativt kan du skapa dem från grunden i ett program såsom Photoshop eller SnagIt. Även PowerPoint kan vara en bra källa om du planerar att skapa navigeringsminiatyrer av vanliga diagramtyper.

![Logotypen för Health Group Portal.](/tableau/next/sv-se/server-linux/sv-se/Img/portal_logo.png)

## Lägg ut text, bilder och valda blad på en instrumentpanel

Skapa en arbetsbok med en instrumentpanel för portalen och använd en [sida vid sida](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_organize_floatingandtiled.htm#Tiled_vs._Floating_Layouts) för mer förutsägbar positionering och skalning av element på olika enheter. Börja sedan lägga till text och bildobjekt samt eventuella blad för datavyer som du vill framhäva först i portalen. För att finjustera avståndet mellan dessa instrumentpanelsobjekt kan du infoga tomma objekt och justera storleken. Se [Skapa en instrumentpanel](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm#Add_objects) för mer information.

**Tips:** För dynamiska element som visar populärt eller nyligen skapat innehåll kan du inkludera blad baserade på [anpassade administratörsvyer](https://help.tableau.com/current/server/sv-se/adminview_postgres.htm).

## Länka instrumentpanelsobjekt till innehåll

Om du har en andra nivå med navigering i portalen kan du använd [filteråtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_filter.htm) för att peka på en sekundär instrumentpanel från den huvudsakliga. Högerklicka på Bildobjekt och välj Ange URL för att skapa länkar som öppnar datavyer direkt. (I vårt exempel nedan är varje färgad pil och tillhörande text en bild som länkar till en URL med vy.) Du kan till och med peka på tomma vyer med förladdade datakällor. Detta ger användare en orsak att skapa nytt Tableau-innehåll i arbetsytan för webbredigering.

**Tips:** Inkludera hela URL:en (till exempel `http://www.tableau.com`) för att lägga till hyperlänkar till textobjekt.

![En webbsida som visar en dataportal för en hälsogrupp, med alternativ för att utforska geodata och skapa anpassade vyer.](/tableau/next/sv-se/server-linux/sv-se/Img/portal_final.png)

## Publicera, testa och förfina portalen

Publicera arbetsboken till servern och distribuera instrumentpanelens URL till dina användare. Att designa en portal är precis som dataanalysen i sig, en cyklisk process. Nu när din portal är skapad och redo kan du börja samla in användarfeedback för att kontinuerligt förbättra upplevelsen

**Tips:** Slutligen kan du dölja Tableau-verktygsfältet för att ge portalen en anpassad känsla. Lägg till `:embed=y&amp;:toolbar=n` efter frågetecknet i slutet av instrumentpanelens URL