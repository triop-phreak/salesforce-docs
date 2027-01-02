---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edfec190e583002b19b537b652bb5e59539d2dd16bc62ae2513137aca9e4c0ac
title: Ladda upp arbetsböcker till en Tableau-plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8bb7a453c6bc609b7c789ba4e43fbe81542dd49d432cb8958217d6ab615cc49
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[Hoppa till huvudinnehåll](#main-content)

# Ladda upp arbetsböcker till en Tableau-plats

De flesta arbetsböcker i Tableau Cloud eller Tableau Server-platsen skapas och publiceras på webben med hjälp av Tableau Desktop eller skapas direkt på webben. Om Desktop inte är tillgängligt går det att överföra arbetsböcker och paketerade arbetsböcker från Tableau direkt till Tableau Cloud eller Tableau Server-platsen, så länge som du har platsrollen Creator och Explorer (kan publicera).

## Ladda upp nya arbetsböcker till en Tableau-plats

Så här laddar du upp en arbetsbok:  

1. Logga in på en plats i Tableau Cloud eller Tableau Server.
2. Välj Ny > Arbetsboköverföring på sidan Start eller Utforska.
    
    ![En meny med alternativ för att skapa ett nytt projekt, en ny arbetsbok eller ett nytt flöde, eller ladda upp en befintlig arbetsbok.](/tableau/current/sv-se/pro/desktop/sv-se/Img/uploadworkbook.png)
3. Gör något av följande i dialogrutan som öppnas:
    
    - Välj Välj en fil för att välj en .twb- eller .twbx-fil från datorn.
    - Dra och släpp filen i överföringsområdet i dialogrutan.
    
    Filerna får vara max. 50 MB stora för att kunna överföras.
    
    ![En dialogruta för att ladda upp en arbetsbok.](/tableau/current/sv-se/pro/desktop/sv-se/Img/uploadworkbook_dialog.png)
4. Ge arbetsboken ett namn i fältet Namn. Namnet på filen sparas som standard i arbetsboken.
5. Välj ett projekt att publicera arbetsboken i eller lämna som det är för att publicera den i standardprojektet.
    
    **Obs!** En varning visas om det redan finns en arbetsbok med samma namn i projektet. Det går att åsidosätta den befintliga arbetsboken eller ändra namn i fältet Namn.
6. Det går även att lägga till en arbetsboksbeskrivning eller välja Visa blad som flikar för flikbaserad navigering.
    
    Konfigurationen av bladen på flikarna påverkar tillämpliga behörigheter. När en arbetsbok visar blad som flikar tillämpas behörighetsregler på arbetsboksnivå på bladen. Om bladen inte visas som flikar tillämpas inga ändringar i arbetsboksbehörigheterna på de individuella bladen (dvs visningarna). Behörigheter på visningsnivå måste anges för sig. Mer information finns på fliken [Ställ in innehållsbehörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm#set-permissions) i ämnet [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm).
7. Välj Ladda upp.

Bekräfta om arbetsboken ska skriva över den befintliga eller välj Avbryt för att ge den ett nytt namn.

9. När arbetsboken har överförts omdirigeras du till det första bladet i arbetsboken.

**Obs!** Vid överföring publiceras alla blad i arbetsboken. Överför via Tableau Desktop om du vill publicera specifika blad.

## Behörigheter och anslutningar till datakälla

Behörighet för att publicera till platsen och projektet krävs för att överföra arbetsböcker.

Om arbetsboken innehåller en inbäddad datakälla som kräver lösenord går det att bädda in inloggningsuppgifter efter publiceringen av arbetsboken.

Så här redigerar du datakällanslutningen efter överföring och publicering av en arbetsbok:

- Öppna arbetsboken i redigeringsläge och välj fliken Datakälla och sedan Redigera anslutning.
- Gå till menyn Åtgärder (...) på fliken Datakällor och välj Redigera anslutning.