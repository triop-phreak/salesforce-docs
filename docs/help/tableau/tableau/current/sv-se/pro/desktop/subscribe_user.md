---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f67f09adb54668cfb3778ab645fef652af189c02080e65ae90649a9490d34def
title: Skapa en prenumeration på en vy eller arbetsbok
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/subscribe_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c0c42bfa1f370f8dd7380b1890be8aee575ac59620e67dac2f39fe504dcb80b
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en prenumeration på en vy eller arbetsbok

Med en prenumeration får du med jämna mellanrum ett e-postmeddelande med en bild eller en PDF-fil över en vy eller arbetsbok, utan att du behöver logga in på .

## Skapa en prenumeration för dig själv eller andra

När du öppnar en vy i , om du ser en prenumerationsikon (![Prenumerationsikonen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscribe_icon.png)) i verktygsfältet, kan du prenumerera på den vyn eller på hela arbetsboken. Du kan prenumerera på andra användare som har behörighet att se innehållet om du äger en arbetsbok, om du är projektledare med en lämplig platsroll eller om du är administratör.

1. Från sektionen Utforska på din plats väljer du Alla arbetsböcker eller Alla vyer eller öppnar projektet som innehåller den vy du vill prenumerera på.
    
    ![Meny för innehållstyper](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscribe_content_1a.png)
2. Öppna en vy antingen direkt, eller efter att ha öppnat arbetsboken som ingår. Filter som du använder i vyn speglas inte i prenumerationen. Om du vill att användarna ska prenumerera på en filtrerad vy sparar du en anpassad vy med önskade filter så kan användarna prenumerera på den. Mer information om hur du skapar anpassade vyer finns i [Använda anpassade vyer](https://help.tableau.com/current/pro/desktop/sv-se/customview.htm).
3. I verktygsfältet för vy väljer du Titta > Prenumerationer .
    
    ![En prenumerationssökväg i Tableau Cloud-verktygsfältet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscribe_toolbar.png)
4. Om du äger arbetsboken väljer du Prenumerera på mig.
    
    Obs! 
    
    - När du prenumererar på en grupp läggs varje användare till individuellt när prenumerationen skapas. Om fler användare läggs till i gruppen senare måste du prenumerera på gruppen igen för att dessa nya användare ska få prenumerationen. På samma sätt kommer användare som senare tas bort från gruppen inte att få sina prenumerationer borttagna automatiskt om inte deras behörigheter till den prenumererade vyn tas bort.
    - Du kan inte prenumerera på en gruppuppsättning.
5. Välj om prenumerationsmejl inkluderar den aktuella vyn eller hela arbetsboken. Om vyn bara innehåller data när det finns högprioriterad information väljer du Skicka inte om vyn är tom.
6. Välj format för din ögonblicksbild: som en PNG-bild, en PDF-bilaga eller båda. Observera att Pulse-mätvärden tas med i PNG-ögonblicksbilder men inte i PDF-filer.
    
    - Om PDF-filer, välj pappersstorlek och orientering som du vill ta emot.
        
        ![En PDF-formatmeny med listrutor för pappersstorlek och orientering.](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscription_paper.png)
7. För att klargöra prenumerationsmejl, anpassa ämnesraden och lägg till ett meddelande.
    
    **Obs!** Om du vill uppdatera prenumerationsmeddelandet måste du avsluta den befintliga prenumerationen och skapa en ny prenumeration med ett annat meddelande. Mer information finns i [Uppdatera eller avsluta en prenumeration](#Unsubscribe).
8. När arbetsboken använder ett dataextrakt på en publicerad anslutning kan du välja en frekvens:
    
    - När data uppdateras: Skickar endast när data i vyn eller arbetsboken uppdateras genom att köra uppdateringsscheman.
    - Vid valt schema: Välj ett schema för prenumerationen.
9. Klicka på Prenumerera.

När du får ett prenumerationsmejl kan du välja den bild (eller länken i meddelandetexten för PDF-prenumerationer) som ska tas till vyn eller arbetsboken i .

## Uppdatera eller avsluta en prenumeration

Du kan avsluta prenumerationen på en befintlig prenumeration eller göra ändringar i prenumerationsformat, schema, ämne eller tomt visningsläge.

1. Öppna inställningarna för -kontot genom att göra något av följande:
    
    - Klicka på Hantera mina prenumerationer längst ner i ett prenumerationsmeddelande.
        
        ![En länk för att hantera din prenumeration.](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscribe_remove.png)
    - Logga in på . Längst upp på sidan väljer du din användarikon och sedan Mitt innehåll.
        
        ![En prenumerationsmeny med alternativ för Mitt innehåll.](/tableau/current/sv-se/pro/desktop/sv-se/Img/subscribe_remove2.png)
2. Klicka på Prenumerationer.
3. Markera kryssrutan bredvid den vy du vill avsluta prenumerationen på, klicka på Åtgärderoch klicka sedan på Avsluta prenumeration, eller välj det prenumerationsalternativ du vill ändra.

## Återuppta eller radera inaktiverade prenumerationer

Ibland misslyckas prenumerationer på grund av ett problem med arbetsboken eller ett problem med att ladda vyn. Om en prenumeration misslyckas mer än fem gånger får du ett e-postmeddelande om att din prenumeration har inaktiverats. Det finns några sätt att återuppta en inaktiverad prenumeration om du är prenumerationsägare eller administratör:

- I området Mitt innehåll på Tableaus webbsidor visas en ikon i kolumnen Senaste uppdatering som indikerar att prenumerationen har inaktiverats. Välj … > Återuppta prenumeration för att återuppta.
- På fliken Prenumerationer i den berörda arbetsboken visas en ikon i kolumnen för senaste uppdatering som indikerar att prenumerationen har inaktiverats. Välj … > Återuppta prenumeration för att återuppta.

Du får ett e-postmeddelande när prenumerationen fungerar igen.

## Se även

Hjälp om [Ändra prenumerationsinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#change-subscription-settings) i Tableau Desktop och webbredigering.

[Administration på projektnivå](https://help.tableau.com/current/online/sv-se/projects.htm#project-admin "Länken öppnar artikel på en ny webbläsarflik") i hjälpen för Tableau Cloud, för att lära dig vilka platsroller som tillåter fullständiga projektledarfunktioner.