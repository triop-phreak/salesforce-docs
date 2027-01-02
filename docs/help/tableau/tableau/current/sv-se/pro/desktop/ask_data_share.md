---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54730a64321268368e98b72659b9cf4d8b55a9460dabcdf65ff3208da7556ee7
title: Bädda in och spara visualiseringar från Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/ask_data_share.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/ask_data_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d3ea92d9330178b4440223eb7a633cf858d1b240f7e3e6a574fa5cf82ecd87a
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Bädda in och spara visualiseringar från Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Om du är en Tableau Creator och har [skapat visualiseringar med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm) så kan du bädda in och spara dem.

## Bädda in en Fråga data-lins på en webbsida

När du har ställt en fråga med en Fråga data-lins visas ikonen Bädda in kod i verktygsfältet. Klicka på den för att kopiera kod som du kan inkludera på en webbsida.

![Inbäddningsikonen är markerad i en del av en instrumentpanel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_embed.png)

När webbsidor med en inbäddad lins läses in öppnas linsen utan någon visualisering och väntar på att användaren ska ställa en fråga.

För att visa en lins som är inbäddad på en webbsida måste användaren ha en Tableau-licens och behörighet att ansluta till linsen. Användare kan interagera med Fråga data på samma sätt som i Tableau Cloud- eller Tableau Server-gränssnittet, men kan inte spara de resulterande visualiseringarna.

## Spara visualiseringar i en ny arbetsbok

Spara visualiseringar från Fråga data om du vill kombinera dem med andra Tableau-vyer och Tableau-instrumentpaneler i en arbetsbok, där du har åtkomst till alla dataanalys- och visualiseringsverktyg i Tableau.

**Tips:** Om du vill skapa en interaktiv Fråga data-upplevelse i arbetsböcker i stället för en färdig visualisering läser du avsnittet [Lägg till en Fråga Data-lins till en instrumentpanel](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_lenses.htm#Add).

1. Klicka på Spara-ikonen (![Ikonen för att spara.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_save_icon.png)) ovanför visualiseringen och välj Spara som om du sparar visualiseringen för första gången, eller på Spara om du vill skriva över en tidigare sparad version.
2. Om du valde Spara som väljer du Bädda in lösenord för datakällan om användare som saknar åtkomst ska visa visualiseringen.
    
    Du kan snabbt navigera till den sparade arbetsboken genom att klicka på Spara-ikonen igen och sedan välja Redigera arbetsbok.