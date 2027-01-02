---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7de3b50a3504a0f50b2149a5a6bd308db8909c44ed9e9a37320d3fd5e1c1976a
title: Skapa en meny för val av blad för en instrumentpanel
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a157d0783421f0e17461160ca1d9824558f020dc71f14f1ab8d91612b9747717
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en meny för val av blad för en instrumentpanel

Genom att kombinera en parameter och ett beräknat fält kan du skapa en listrutemeny där användarna kan välja en indiviiduell vy som expanderar automatiskt och fyller en instrumentpanel.

**Tips:** Använd [Visa/Dölj-knapparna](https://help.tableau.com/current/public/desktop/sv-se/dashboards_create.htm#Show) om du vill visa bladen med hjälp av olika knappar istället för en enskild meny. Detta är en mycket enklare metod, även om varje knapp visas ett separat objekt. Använd [navigeringsobjekt](https://help.tableau.com/current/public/desktop/sv-se/dashboards_create.htm#Add) om du vill lämna instrumentpanelen och öppna ett helt annat blad.

![Listrutan Välj en vy, med alternativen Alla, Karta, Stapeldiagram och Linjediagram.](/tableau/current/sv-se/public/desktop/sv-se/Img/CreatingSheetSelector_Main.png)

1. Högerklicka på ett tomt område i rutan Data till vänster i ett enskild arbetsblad och välj **Skapa parameter**.
    
    ![Skapa en parameter på ett arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/sheet_selector_parameter.png)
2. Gör följande i dialogrutan Skapa parameter:
    
    - Ange ett namn som ska visas ovanför menyn, t.ex. **Välj en vy**.
    - Välj **Sträng** som Datatyp.
    - Välj Lista för Tillåtna värden.
    - Skriv **Alla** som första värde under Lista med värden och lägg sedan till värden med namnet på varje vy på instrumentpanelen.
        
        ![Dialogrutan Redigera parameter som visar fältet Namn.](/tableau/current/sv-se/public/desktop/sv-se/Img/CreatingSheetSelector_Parameter.png)
3. Klicka på **OK**.
4. Högerklicka på ett tomt område i rutan Data till vänster i ett valfritt blad och välj **Skapa beräknat fält**
5. Be beräkningen ett beskrivande namn, t.ex. Visningsblad. Ange namnet på den parameter du skapade ovan i formeltextrutan. Klicka sedan på OK.
    
    ![En dialogruta för att bekräfta en beräknings giltighet.](/tableau/current/sv-se/public/desktop/sv-se/Img/CreatingSheetSelector_CalcParameter.png)
6. Öppna ett blad som du vill lägga till på instrumentpanelen och dra den nya beräkningen till hyllan Filter. Gör sedan följande i dialogrutan Filter:
    
    - Välj **Lista över anpassade värden**.
    - Skriv **Alla** i textrutan och klicka på knappen **Lägg till objekt**.
    - Skriv den aktuella vyns namn (t.ex. “Karta”) i textrutan och klicka på knappen **Lägg till objekt**.
    
    Klicka på OK när du är klar.
    
    ![Dialogrutan Filter som visar ikonen för att lägga till objekt för att skapa en anpassad värdelista.](/tableau/current/sv-se/public/desktop/sv-se/Img/CreatingSheetSelector_FilterBarChart.png)
7. Upprepa steg 6 för varje blad du planerar att lägga till på instrumentpanelen.
8. Välj **Instrumentpanel** \> **Ny instrumentpanel**.
9. Dra en **Lodrät** eller Vågrät layoutbehållare till instrumentpanelen från avsnittet Objekt nere till vänster.
    
    ![Dra objekt till en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/sheet_selector_layout_container.png)
10. Dra nu varje enskilt blad till layoutbehållaren, som identifieras med en mörkblå kontur.
    
    ![Dra ett arbetsblad till instrumentpanelen.](/tableau/current/sv-se/public/desktop/sv-se/Img/sheet_selector_layout_container_addto.png)
11. Om du vill visa bladväljaren väljer du Parametrar > \[namn på ny parameter\] på listrutemenyn högst upp i en vy.
    
    ![Tillämpa en parameter på en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/sheet_selector_parameter_apply.png)
12. Säkerställ att de valda vyerna fyller instrumentpanelen genom att göra följande:
    
    - Säkerställ att Fixa bredd _inte_ har valts på listrutemenyn högst upp i respektive vy.
    - Högerklicka i respektive vys titelområde på instrumentpanelen och välj Dölj titel.

Bladväljaren är klar att användas! Liknande exempel finns i [Använda parametrar för att skapa mer interaktiva vyer](https://help.tableau.com/current/public/desktop/sv-se/changing-views-using-parameters.htm).