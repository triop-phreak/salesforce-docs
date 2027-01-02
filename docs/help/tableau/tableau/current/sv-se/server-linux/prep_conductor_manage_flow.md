---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed2f92e28662d29de35b7fbd1abf1b7f7e637b5dfb91f5a3b441a3c8f13e150d
title: Hantera ett flöde
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cea7688ed196e0d47dc82e23652651f6296808783e3445d8a555c850a9211b0
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera ett flöde

När du publicerar ett flöde i Tableau Server eller Tableau Cloud kan du hantera dina flöden och ändra dem efter behov. Det här ämnet beskriver de olika åtgärder du kan vidta för att hantera dina flöden.

**Obs!** Innehållet i detta ämne gäller både Tableau Server och Tableau Cloud, undantag anges specifikt.

## Hantera dina flöden

**Nedan följer en lista över åtgärder du kan vidta för att hantera dina flöden:**

- **Skapa flöden:** Från och med version 2020.4 kan du som Skapare skapa flöden direkt på webben. Från sidan Start, klicka på Skapa > Flöde eller klicka på Ny > Flöde från sidan Utforska. Mer information finns i [Tableau Prep på webben](https://help.tableau.com/current/server-linux/sv-se/prep_web_auth.htm).
- **Redigera flöden:** Från och med version 2020.4 kan du som Skapare redigera flöden direkt på webben. Navigera till listan över flöden, välj Åtgärder och klicka på Redigera flöde eller öppna ett flöde och klicka på knappen Redigera.
    
    När du redigerar ett flöde flyttas ändringarna till ett utkasttillstånd. När du är klar publicerar du ditt flöde för att göra ändringarna och skapa en ny version av flödet. Mer information finns i [Spara automatiskt och arbeta med utkast](https://help.tableau.com/current/server-linux/sv-se/prep_web_auth.htm#autosave).
    
    Du kan redigera dataanslutningen med hjälp av menyalternativet Redigera anslutning i vyn Anslutningar och menyn Åtgärder (…) för datakällan. Den nya anslutningen sparas och används nästa gång flödet körs i Tableau Prep Conductor. När du öppnar flödet för att visa det kvarstår dock den ursprungliga anslutningen och den kommer inte att uppdateras förrän du redigerar flödet, uppdaterar kopplingen och publicerar den igen.
    
    Om du öppnar, redigerar och publicerar flödet igen utan att ändra den ursprungliga anslutningen kommer eventuella anslutningsändringar som görs i menyn Redigera anslutning att åsidosättas och ersättas med den ursprungliga anslutningen.
- **Ladda upp flöden** (version 2026.2.4 och senare) Som Creator-användare kan du ladda upp en flödesfil till Tableau Cloud från startsidan eller sidan Utforska, precis som med Tableau-arbetsböcker. Inbäddande av inloggningsuppgifter stöds för närvarande inte. När flödet har laddats upp kan du antingen redigera anslutningen eller flödet och publicera det på nytt med de inbäddade inloggningsuppgifterna.
    
    Om du laddar upp ett flöde som skickar utdata till en annan server måste du redigera utdatan så att den riktas mot rätt projekt på den nya servern innan du kör flödet.
- **Köra flöden:** Som Creator-användare kan du köra ett flöde manuellt utöver att skapa schemalagda flödesuppgifter som körs vid en viss tidpunkt. Explorer (kan publicera)-användare kan också köra flöden om serveradministratören har tilldelat dem den här behörigheten.
- **Obs!** Data Management krävs inte att köra flöden manuellt, men krävs för att schemalägga flöden som ska köras.
- Navigera till listan med flöden, välj ett eller flera flöden du vill köra, välj Åtgärder och klicka på Kör nu.
- **Tagg:** Taggar är nyckelord du kan skapa för flöden för att hjälpa dig att hitta, filtrera och kategorisera innehåll. Konstruktörer kan lägga till taggar i flöden när de publicerar dem. Men du kan också lägga till taggar i alla arbetsböcker, vyer eller datakällor som du har åtkomst till och du kan ta bort alla taggar som du har lagt till. Du kan lägga till en tagg i en lista med flöden.
    
    Gå till listan med flöden, välj ett eller flera objekt du vill tagga, välj Åtgärder och klicka på Tagg. Du kan lägga till en tagg i ett specifikt flöde från listan med flöden som beskrivs ovan. Öppna flödet och på fliken Översikt väljer du Åtgärder och klickar på Tagg.
- **Ändra ägare:** Administratörer och flödesägare kan ändra ägare till valfri Creator-användare på deras plats. I version 2025.1 och tidigare kunde de endast ändra ägaren till sig själva. Mer information finns i [Hantera innehållsägarskap](https://help.tableau.com/current/online/sv-se/owner.htm?).
- **Behörigheter:** Du kan ange behörigheter för användare och ange om de kan utföra redigeringsåtgärder som att spara, ladda ner, flytta till ett annat projekt och ta bort. Dessutom kan du ange vem som kan visa och köra flödet.
- **Ladda ner:** Du kan ladda ner ett flöde för att visa eller ändra det med Tableau Prep Builder. Du behöver ladda ner behörigheter för att kunna ladda ner ett flöde. Du har det som standard om du är ägaren, men du kan behöva lägga till det för andra användare.
- **Revisionshistorik:** När du ändrar i flödet och publicerar det på nytt i samma projekt med samma namn skapas en ny version av flödet. Du kan visa revisionshistoriken genom att välja Revisionshistorik i åtgärdsmenyn. Flödesägare har behörighet att återställa en tidigare version av ett flöde.
- **Flytta:** Du kan flytta flöden mellan projekt. För att flytta ett flöde måste användarna ha behörigheten Flytta. Du har det som standard för flöden som du äger, men du kan behöva lägga till det för andra användare.
- **Byta namn:** Du kan byta namn på ett flöde. För att byta namn på ett flöde måste användarna ha behörigheten Spara. Du har det som standard för flöden som du äger, men du kan behöva lägga till det för andra användare.
- **Ta bort:** Du kan ta bort ett flöde. För att ta bort ett flöde måste användarna ha behörigheten Ta bort. Du har det som standard för flöden som du äger, men du kan behöva lägga till det för andra användare. Från och med version 2025.3 kan du återskapa borttagna flöden från papperskorgen. Mer information finns i [Återställ borttagna flöden](https://help.tableau.com/current/prep/sv-se/prep_save_share.htm#recover-deleted-flows).

### Vem kan göra detta?

Tableau Server-administratör

**Kan utföra följande uppgifter på alla platser:**

- Skapa flöden
- Redigera publicerade flöden
- Ladda upp flöden
- Visa en lista över alla utkastflöden
- Kör flöden
- Ta bort flöden
- Aktivera och konfigurera papperskorgen
- Återställ borttagna flöden
- Ladda ner flöden
- Ändra ägare
- Ändra behörigheter
- Byt projekt
- Lägg till/ta bort taggar
- Ändra beskrivning
- Ändra namn
- Uppdatera flödesuppgift
- Ta bort flödesuppgift
- Skapa en flödesuppgift\*
- Versionshantering\*

\*Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Tableau-platsadministratör

**Kan utföra följande uppgifter på flöden som publiceras på de platser som de är platsadministratörer för:**

- Skapa flöden
- Redigera publicerade flöden
- Ladda upp flöden
- Visa en lista över alla utkastflöden
- Kör flöden
- Ta bort flöden
- Aktivera och konfigurera papperskorgen
- Återställ borttagna flöden
- Ladda ner flöden
- Ändra ägare
- Ändra behörigheter
- Byt projekt
- Lägg till/ta bort taggar
- Ändra beskrivning
- Ändra namn
- Uppdatera flödesuppgift
- Ta bort flödesuppgift
- Skapa en flödesuppgift\*
- Versionshantering\*

Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Projektledare

**Kan utföra följande uppgifter på flöden som publiceras i de projekt där de har behörigheter för projektledare:**

- Skapa flöden
- Redigera publicerade flöden
- Ladda upp flöden
- Kör flöden
- Ta bort
- Ladda ner
- Ändra behörigheter
- Byt projekt
- Lägg till/ta bort taggar
- Ändra beskrivning
- Ändra namn
- Uppdatera flödesuppgift
- Ta bort flödesuppgift
- Skapa en flödesuppgift\*
- Versionshantering\*

\*Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Projektägare

**Kan utföra följande uppgifter på flöden som publiceras i de projekt som de äger:**

- Skapa flöden
- Redigera publicerade flöden
- Ladda upp flöden
- Kör flöden
- Ta bort
- Ladda ner
- Ändra behörigheter
- Byt projekt
- Lägg till/ta bort taggar
- Ändra beskrivning
- Ändra namn
- Uppdatera flödesuppgift
- Ta bort flödesuppgift
- Skapa en flödesuppgift\*
- Versionshantering\*

\* Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Flödesägare

**Kan utföra följande uppgifter i flöden som de äger:**

- Skapa flöden
- Redigera utkast (flöden de äger) och Publicerade flöden
- Ladda upp flöden
- Kör flöden
- Ta bort flöden
- Återställ borttagna flöden (med papperskorgen aktiverad av administratören)
- Ladda ner flöden
- Ändra ägare
- Ändra behörigheter
- Byt projekt
- Lägg till/ta bort taggar
- Ändra beskrivning
- Ändra namn
- Uppdatera flödesuppgift
- Ta bort flödesuppgift
- Skapa en flödesuppgift\*
- Versionshantering\*

\*Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Användare med Creator-licens

**Kan utföra följande uppgifter:**

- Skapa flöden
- Redigera utkast (flöden de äger) och Publicerade flöden
- Ladda upp flöden
- Köra flöden (med behörigheter för att köra flöde)
- Ta bort (med borttagningsbehörigheter)
- Återställ borttagna flöden (med papperskorgen aktiverad av administratören)
- Ladda ner (med nedladdnings-, spara som- eller läsbehörigheter)
- Ändra behörigheter (med ändringsbehörigheter)
- Ändra projekt (med flyttbehörighet och skrivbehörighet för destinationsprojektet)
- Lägg till/ta bort taggar (med läsbehörigheter)
- Ändra beskrivning (med spara-behörigheter)
- Ändra namn (med spara-behörigheter)
- Uppdatera Flödesuppgift (med körningsbehörigheter)
- Ta bort flödesuppgift (med körningsbehörigheter)
- Skapa en flödesuppgift\* (med körningsbehörigheter)
- Versionshantering\* (med visnings-, läs-, spara som-, nedladdningsbehörigheter)

\* Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Användare med Explorer-licens

**Kan utföra följande uppgifter:**

**Obs!** Från och med version 2020.4 kan användare med Explorer-licens inte längre köra flöden på Tableau Server, även om serveradministratören tilldelar dem behörigheterna Kör flöde: Tillåtna.

- Användare med Explorer (kan publicera)-licens som tilldelats behörigheterna Kör flöde: Tillåtna kan köra flöden på Tableau Server och Tableau Cloud.
- Ta bort (med borttagningsbehörigheter)
- Återställ borttagna flöden (med behörigheten Explorer (kan publicera) och papperskorgen aktiverade av administratören)
- Ladda ner (med nedladdnings-, spara som- eller läsbehörigheter)
- Ändra behörigheter (med ändringsbehörigheter)
- Ändra projekt (med flyttbehörighet och skrivbehörighet för destinationsprojektet)
- Lägg till/ta bort taggar (med läsbehörigheter)
- Ändra beskrivning (med spara-behörigheter)
- Ändra namn (med spara-behörigheter)
- Uppdatera Flödesuppgift (med körningsbehörigheter)
- Ta bort flödesuppgift (med körningsbehörigheter)
- Skapa en flödesuppgift\* (med körningsbehörigheter)
- Versionshantering\* (med visnings-, läs-, spara som-, nedladdningsbehörigheter)

\*Vissa ytterligare villkor gäller för dessa åtgärder:

- Så här skapar du en flödesuppgift:
    
    - Ett flödesschema måste finnas tillgängligt. I Tableau Server är det endast serveradministratörer som kan skapa ett schema. I Tableau Cloud kan användare med behörighet att schemalägga flödesuppgifter skapa ett anpassat schema. Mer information finns i [Schemalägga flödesuppgifter](https://help.tableau.com/current/online/sv-se/prep_conductor_schedule_flow_task.htm).
    - Flödet måste ha minst ett utmatningssteg.
    - Flödesversionen måste vara kompatibel med Tableau Server-versionen.
- Versionshantering:
    
    - Revisionshistorik måste vara aktiverad på platsen.
    - Användarrollen får publiceras till projektet.

Användare med Viewer-licens

Viewer-användare kan inte hantera flöden, men de kan se flödet och de flödets olika versioner.

Mer information om fullständiga funktioner du kan ställa in på flöden finns i [Behörighetsfunktioner](https://help.tableau.com/current/server/sv-se/permissions.htm).