---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c3270e791550dd51bf7e2ddf34dfbb605d81e58180149c53651776d6be8c0c8
title: Ångra och gör om
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/inspectdata_undo.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/inspectdata_undo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1860e4d196f877b5f6cf5b5ae94f391459ad76adeec3b44a17f20e803f3e2ba2
description: Use undo and redo to step through actions in Tableau Desktop and the web.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ångra och gör om

Du kan ångra och göra om ett obegränsat antal ändringar för nästan alla åtgärder i Tableau Desktop, såväl som innehållsvisning och redigeringslägen för Tableau Cloud och Tableau Server.Du kan till exempel snabbt återgå till ett blad som du precis tittade på. Alternativt kan du bläddra igenom ändringar i en datakälla som redigeras.

Tableau sparar historiken över ångra och gör om över alla arbetsblad till du avslutar programmet. Historiken sparas inte mellan sessioner.

## Kortkommandon

Använd dessa kortkommandon för att snabbt ångra eller göra om ändringar:

- I Windows kan du trycka på Ctrl+Z för att ångra och Ctrl+Y för att göra om.
- I macOS kan du trycka på Kommando+Z för att ångra och Kommando+Skift+Z för att göra om.

## Knapparna Ångra och Gör om

Du kan klicka på knapparna Ångra och Gör om i det övre vänstra hörnet av Tableau Desktop, Tableau Cloud och Tableau Server.

Så här ser knapparna ut i Tableau Desktop:

![Knapparna Ångra och Gör om är markerade i redigeringsverktygsfältet.](/tableau/next/sv-se/pro/desktop/sv-se/Img/undo_desktop.png)

Och så här visas de i Tableau Cloud och Tableau Server:

![Ett vågrätt stapeldiagram.Knapparna Ångra och Gör om är markerade.](/tableau/next/sv-se/pro/desktop/sv-se/Img/undo_browser.png)

Om ditt webbläsarfönster är smalare ser knapparna ut så här:

![Ett vågrätt stapeldiagram.Knapparna Ångra och Gör om, föreställande pilar, är markerade.](/tableau/next/sv-se/pro/desktop/sv-se/Img/undo_browser_collapsed.png)

## Jag ser inte verktygsfältet för dessa knappar

Då har du några alternativ.Använd antingen [kortkommandon](#Keyboard) ovan eller gör följande:

- För Tableau Desktop ska du välja Fönster > Visa verktygsfält.
- I en integrerad vy från Tableau Cloud eller Tableau Server ska du be innehållsägaren att visa verktygsfältet med hjälp av [URL-parametern](https://help.tableau.com/v0.0/pro/desktop/sv-se/embed_list.htm) ”verktygsfält”.

Nu kan du börja göra vilda ändringar i Tableau och ångra och göra om dem utan begränsningar!