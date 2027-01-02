---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a2f86887af39fd2a62e979cd6aa93c62fb00dd9460eb360ad7b6e6a53ce712e
title: Låt användare begära åtkomst till innehåll och projekt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd702db63b853d8f2b0e038f65593906c18d591d5a6a99d0caa960da04b51290
description: Let site users request access to content and projects they don't have permission for.
---
[Hoppa till huvudinnehåll](#main-content)

# Låt platsanvändare begära åtkomst till innehåll

Behörigheter avgör om en användare har visningsåtkomst till en arbetsbok, datakälla annat innehåll i ett projekt. Om en användare klickar på innehåll eller ett projekt, som de inte har åtkomst till, kan de skicka en begäran om åtkomst till ägaren som kontrollerar innehållets behörigheter.

![Dialogrutan Begär åtkomst](/tableau/current/sv-se/server-linux/sv-se/Img/request_access.png)

När någon begär åtkomst får ägaren, som kontrollerar innehållets behörigheter, (antingen på projekt- eller arbetsboksnivå) ett e-postmeddelande med den begärande användarens namn och e-postadress, det begärda innehållet eller projektet samt en länk för att bevilja åtkomst till innehållet. I Tableau Server version 2022.3 och tidigare får ägaren en länk till innehållet för att hantera behörigheter istället för en länk för att bevilja åtkomst direkt.

1. Välj Bevilja åtkomst i e-postaviseringen.
2. Välj Bevilja åtkomst i dialogrutan som visas för att bevilja behörigheter till vymallen. Välj Hantera behörigheter för att bevilja andra behörigheter än vymallen.
    
    ![Dialogrutan Bevilja åtkomst](/tableau/current/sv-se/server-linux/sv-se/Img/grant_access.png)

Om en användare begär åtkomst till en arbetsbok och innehållsbehörigheter är låsta till projektet, skickas en begäran till projektägaren. På samma vis, om en användare begär åtkomst till en arbetsbok och innehållsbehörigheter är hanterade av arbetsbokens ägare, tar projektägaren emot begäran.

När behörighet har beviljats kan ägaren skicka ett e-postmeddelande till användaren för att informera om att visningsbehörigheter till projektet eller arbetsboken har beviljats.

## Standardinställningar

Inställningen Begär åtkomst aktiveras som standard på en ny webbplats. Så här aktiverar du inställningen om den har inaktiverats:

1. Gå till fliken Allmänt på sidan Inställningar på din webbplats.
    - Om du har en enda plats går du till navigeringsrutan vid sidan av fönstret och klickar på Inställningar och Allmänt.
    - Om du har flera platser väljer du den plats du vill konfigurera och klickar på Inställningar och Allmänt.
2. Rulla ned till Begär åtkomst på fliken Allmänt och välj Låt användare begära åtkomst till projekt, arbetsböcker och vyer.
3. Klicka på Spara.

## Konfigurera projektbehörigheter

Du kan reglera vem som ska få åtkomstbegäran genom att justera projektets innehållsbehörigheter. Om innehållsbehörigheterna är:

- Låsta till projektet: Projektägaren tar emot begäran.
- Anpassningsbar: Arbetsboksägaren tar emot begäran.

Information om hur du hanterar innehållsåtkomst med hjälp av projekt finns i [Använda projekt för att hantera åtkomst till innehåll](https://help.tableau.com/current/server-linux/sv-se/projects.htm) och [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#lock-project-permissions).

Mer information om hur behörighetsregler utvärderas finns i [Behörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#evaluate-permission-rules): Utvärdera behörighetsregler.

## Ändra projektbehörigheter

_För administratörer och projektledare_

Behörigheter kan anges på projektnivå för både själva projektet och alla komponenter i projektet. Om arbetsboksbehörigheter till exempel konfigureras på projektnivå kommer alla arbetsböcker som publiceras till det projektet att ärva de standardbehörigheterna. Creator kan dock välja att ändra behörigheterna under publicering eller så kan vissa användare ändra behörigheter för publicerat innehåll. **Innehållsbehörigheter** kan låsas till projektet för att framtvinga de behörigheter som etablerats på projektnivå. Mer information finns i [Låsa resursbehörigheter](https://help.tableau.com/current/server-linux/sv-se/permissions_projects.htm#LockProject).

Så här anger du behörigheter på projektnivå:

1. Navigera till projektet
2. Öppna menyn Åtgärder (…) och klicka på **Behörigheter**. Dialogrutan Behörigheter öppnas.

Denna dialogruta har två huvudområden: behörighetsregler längst upp och rutnätet med aktiva behörigheter längst ned. Använd flikarna för att navigera mellan typer av innehåll.

![Fönstret Projektbehörighet med raden Grupp markerad.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_projectwrkbkperms.png)

Med en rad markerad högst upp fylls rutnätet för gällande behörigheter i. Använd detta för att verifiera behörigheter. Om du för muspekaren över en funktionsindikator visas information om varför funktionen tillåts eller nekas för den specifika användaren.

6. Ändra en befintlig behörighetsregel genom att markera regeln och klicka på funktionsrutorna för att växla mellan tillåten/nekad/ospecificerat.
7. Skapa en ny regel,
    1. Välj \+ Lägg till regel för grupp/användare.
    2. Välj en grupp eller en användare från listrutan. Detta skapar en rad där du kan konfigurera den nya behörighetsregeln.
8. I raden för behörighetsregeln
    1. välj en befintlig behörighetsrollmall från listrutan för varje innehållstypflik.
    
    ![Fönstret Behörighetsregler med alternativet Utforska valt i menyn Anpassad mall.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_projwkbk_templates.png)
    
    3. Eller skapa en anpassad regel genom att gå till en innehållstypflik och klicka på funktionerna Ett klick ställer in kapaciteten på **Tillåten**, två klick ställer in den på **Nekad** och ett tredje klick rensar urvalet (**Ospecificerat**).
9. Klicka på **Spara** när du är klar.

## Ändra innehållsbehörigheter

_För administratörer, projektledare och innehållsägare_

Om projektbehörigheter kan anpassas, kan behörigheter för enskilt innehåll ändras.

> [!WARNING]
> 
> **Varning**: Tableau rekommenderar att du låser behörigheter till projektet. De här stegen är endast relevanta för innehåll i projekt där behörigheter kan anpassas.

### Ange behörigheter för innehåll

1. Navigera till innehållet (arbetsbok, datakälla, flöde, dataroll)
2. Öppna menyn Åtgärder (…) och klicka på **Behörigheter**. Dialogrutan Behörigheter öppnas.

Denna dialogruta har två huvudområden: behörighetsregler längst upp och rutnätet med aktiva behörigheter längst ned.

![En tabell med användarbehörigheter och platsroller.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_workbook_siteroles.png)

Med en rad markerad högst upp fylls rutnätet för gällande behörigheter i. Använd detta för att verifiera behörigheter. Om du hovrar över en funktionskvadrat visas information om varför funktionen tillåts eller nekas för den specifika användaren.

6. Ändra en befintlig behörighetsregel genom att öppna Åtgärdsmenyn (...) för den raden och klicka på **Redigera**.
7. Skapa en ny regel,
    1. Välj \+ Lägg till en användare eller gruppregel.
    2. Använd vid behov listrutan till höger för att ändra mellan grupper och användare.
    3. Välj en grupp eller en användare från listrutan. Detta skapar en rad där du kan konfigurera den nya behörighetsregeln.
8. I raden för behörighetsregeln väljer du en befintlig behörighetsrollmall från listrutan eller skapar en anpassad regel genom att klicka på funktionerna.

Ett klick ställer in kapaciteten på **Tillåten**, två klick ställer in den på **Nekad** och ett tredje klick rensar urvalet (**Ospecificerat**).

10. Klicka på **Spara** när du är klar.

### Ange behörigheter för en vy

I vissa situationer kan det vara värdefullt att ange behörigheter för en vy oberoende av den arbetsbok i vilken den ingår. Ange behörigheter för en publicerad vy genom att gå till vyn inom en publicerad arbetsbok och följa stegen ovan.

> [!WARNING]
> 
> **Varning**: Även om det går att ange vynivåbehörigheter inom en arbetsbok så rekommenderar vi starkt att du hanterar behörigheter på projektnivå (eller arbetsboksnivå) i så stor utsträckning som möjligt. För att vyer ska ärva behörigheter måste projektet vara låst eller så måste arbetsboken publiceras med **Visa blad som flikar**. Mer information finns i [Låt platsanvändare begära åtkomst till innehåll](#sheettabs).