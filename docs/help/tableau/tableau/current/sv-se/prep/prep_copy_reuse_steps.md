---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2ebd1b226ca5b148872e02d72c14a680ae260023f741151f95af5c96fc68363
title: Kopiera steg, åtgärder och fält
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9b0ea851f8a3366e2e7e5636cf1c723f921d44438e99b279557acdec2aec415
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[Hoppa till huvudinnehåll](#main-content)

# Kopiera steg, åtgärder och fält

**Obs!** Från och med version 2020.4.1 kan du nu skapa och redigera flöden i Tableau Server och Tableau Cloud. Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

När du rensar dina data utför du ofta samma rensningsåtgärder om och om igen under hela flödet. För att göra rensningen och bearbetningen av dina data mer effektiv kan du kopiera och klistra in åtgärder under hela flödet, eller till och med kopiera valda steg eller grupper och spara dem så att du kan utföra rensningsåtgärder en gång och sedan återanvända dem när det behövs. Du kan till och med duplicera fält för att experimentera med olika rensningsåtgärder.

Mer information om hur du skapar grupper i flödet finns i [Gruppsteg](https://help.tableau.com/current/prep/sv-se/prep_build_flow.htm#group_steps).

## Kopiera och klistra in steg

Kopiera ett eller flera steg så kan du använda dem i ett annat område i samma flöde. Det här alternativet är inte tillgängligt för inmatningssteg som innehåller en förening i inmatningssteget.

1. I rutan Flöde väljer du ett eller flera steg eller grupper i flödet.
2. Högerklicka eller Ctrl-klicka (MacOS) på det valda steget och välj sedan Kopiera.
    
    ![Högerklicksmenyn för ett steg i en Tableau Prep-flödesruta, med alternativet Kopiera markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_copy1.png)
3. För att klistra in de kopierade stegen gör du något av följande:
    
    - Hovra över ett steg eller en flödeslinje tills plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) visas, klicka sedan på ikonen och välj Klistra in i menyn.
    - Högerklicka eller Ctrl-klicka (MacOS) i valfritt tomt utrymme på arbetsytan och klicka på Klistra in.
    
    ![Alternativet Klistra in vid skapande av ett flöde.](/tableau/current/sv-se/prep/sv-se/Img/prep_paste1.png)
4. Om du klistrade in stegen i ett tomt utrymme i flödet, drar och släpper du stegen där du vill placera dem i flödet. Om du lägger till steg i slutet av ett flödessteg läggs stegen automatiskt till i slutet av steget. Om du infogar steg mellan befintliga flödessteg flyttar du stegen dit du vill ha dem i flödet och åtgärdar eventuella fel.
    
    Du kan ta bort flödeslinjer eller flytta runt stegen vid behov. Om du till exempel vill länka ett steg till de kopierade stegen tar du bort den befintliga flödeslinjen om det finns någon, drar sedan det befintliga steget till det nya steget och släpper det på Lägg till.
    
    ![Flödeslinjer som tas bort.](/tableau/current/sv-se/prep/sv-se/Img/prep_paste_fix.png)
    
    Mer information om hur du organiserar flödet finns i [Omorganisera ditt flödes layout](https://help.tableau.com/current/prep/sv-se/prep_build_flow.htm#move_steps).

## Kopiera och klistra in rensningsåtgärder

Du kan kopiera och klistra in rensningsåtgärder i samma flöde för att återanvända dina åtgärder med något av följande alternativ:

- Kopiera en åtgärd från rutan Ändringar i ett steg och klistra in den i rutan Ändringar för samma steg eller ett annat steg för att tillämpa samma åtgärd i det steget.
- Dra och släpp en åtgärd från rutan Ändringar och släpp den i andra fält i rutan Profil för det steget om du vill tillämpa åtgärden på flera fält. Det här alternativet är inte tillgängligt för åtgärder som påverkar flera fält, t.ex. beräknade fält.

Om du vill kopiera och klistra in en ändring i ett steg till samma steg eller ett annat steg gör du följande:

1. Välj den ändring du vill kopiera i rutan Ändringar.
2. Högerklicka eller Ctrl-klicka (MacOS) på objektet som ska ändras och välj sedan Kopiera i menyn.
    
    ![Högerklicksmenyn i rutan Ändringar, med alternativet Kopiera markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_copy_changes1.png)
3. I rutan Ändringar högerklickar eller Ctrl-klickar (MacOS) du och väljer Klistra in där du vill klistra in ändringen. Markera ändringen och klicka på Redigera för att göra eventuella justeringar efter behov.
    
    ![Rutan Ändringar med alternativet Klistra in.](/tableau/current/sv-se/prep/sv-se/Img/prep_paste_change1.png)

För att dra och släppa en ändring till andra fält i steget gör du följande:

1. Välj den ändring du vill kopiera i rutan Ändringar.
2. Dra ändringen över fältet där du vill tillämpa den och släpp den. Upprepa denna åtgärd vid behov.
    
    ![En skärm som visar att ett stapeldiagram kan dras och släppas.](/tableau/current/sv-se/prep/sv-se/Img/prep_paste_change_drag.png)

## Kopiera fält

Från och med Tableau Prep Builder version 2019.2.3 och senare och på webben kan du kopiera dina fält om du vill experimentera med dina rensningsåtgärder i ett fält men inte vill ändra de ursprungliga uppgifterna.

1. Välj det fält du vill kopiera i rutan Profil, i rutan Resultat eller i listvyn.
2. Välj Duplicera fält i menyn Fler alternativ.
    
    ![Menyalternativet Duplicera fält i menyn Fler alternativ på ett profilkort i flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_duplicate_field.png)

Ett nytt fält skapas med samma namn och en modifierare. Exempel: ”Leveransdatum -1”.

![Resultaten av alternativet Duplicera fält, som visar det nyskapade fältet Leveransdatum −1.](/tableau/current/sv-se/prep/sv-se/Img/prep_duplicate_field2.png)

## Skapa återanvändbara flödessteg

_Stöds i Tableau Prep Builder version 2019.3.2 och senare._

**Obs!** Återanvändbara flödessteg kan inte skapas på webben, men du kan använda dem i webbflöden. Återanvändbara steg som innehåller filbaserade inmatningssteg stöds inte på webben ännu.

Om du vanligtvis utför samma åtgärder med data om och om igen och du vill tillämpa samma steg i andra flöden, kan du i Tableau Prep Builder version 2019.3.2 och senare välja ett eller flera flödessteg eller grupper och deras tillhörande åtgärder eller hela flödet och spara det lokalt till en fil på din dator. Du kan även publicera det på Tableau Server eller Tableau Cloud om du vill dela det med andra.

När flödesstegen publiceras på servern läggs en Sparade steg\-tagg automatiskt till så att du enkelt kan söka och hitta dem när du vill lägga till dem i dina flöden.

Från och med version 2022.1.1 kan du skapa återanvändbara steg som innehåller parametrar. När stegen sparas konverteras parametern till ett statiskt värde med parameterns Aktuella värde. Mer information om hantering av parametrar i flöden finns i [Skapa och använd parametrar i flöden](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm).

### Skapa återanvändbara steg

1. Välj ett eller flera steg.
2. Högerklicka eller Ctrl-klicka (MacOS) på ett markerat steg och välj Spara steg som flöde.
    
    ![Ett flödesdiagram som visar möjligheten att spara steg som ett flöde eller publicera i en server.](/tableau/current/sv-se/prep/sv-se/Img/prep_saved_steps_menu.png)
3. Välj Spara till fil för att spara flödet lokalt eller Publicera på server för att publicera flödet på Tableau Server eller Tableau Cloud.
4. Om du publicerar flödet på Tableau Server Tableau Cloud loggar du in på servern vid behov och fyller sedan i fälten i dialogrutan Publicera flöde . Klicka sedan på Publicera.
    
    ![Dialogrutan Publicera flöde i Tableau Server.](/tableau/current/sv-se/prep/sv-se/Img/prep_saved_steps_publish.png)

### Infoga återanvändbara steg i ett flöde

1. Öppna ett flöde.
2. Gör något av följande i rutan Flöde:
    
    - Hovra över ett steg eller en flödeslinje tills plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) visas, klicka sedan på ikonen och välj Infoga flöde.
    - Högerklicka eller Ctrl-klicka (MacOS) i det vita området på arbetsytan och klicka på Infoga flöde eller klicka på Redigera > Infoga flöde i övermenyn.<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>Meny för flödessteg</th><th>Meny för arbetsyta</th></tr><tr><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_flow_menu.png" alt="Plusmenyn på arbetsytan Flöde."></td><td><p><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_saved_steps_add.png" alt="Ett flöde för orderhantering som visar menyn Infoga flöde."></p></td></tr></tbody></table>
3. I dialogrutan Lägg till flöde väljer du från flöden som sparats i antingen den lokala filen eller på servern och klickar sedan på Lägg till. Listan över flöden filtreras automatiskt så att den visar flöden som taggats med Sparade steg. För att infoga andra flöden ändrar du Flödestyp till Alla flöden.
    
    I Tableau Prep Builder version 2019.4.2 och senare och på webben kan du klicka på Visa flöde för att öppna och visa det publicerade flödet i den server du är inloggad på.
    
    ![Dialogrutan Lägg till flöde.](/tableau/current/sv-se/prep/sv-se/Img/prep_saved_steps_insert.png)
4. Flödet läggs till i rutan Flöde. Om ett flöde läggs till i slutet av ett flödessteg läggs flödesstegen automatiskt till i slutet av steget. Om du infogar flödessteg mellan befintliga flödessteg flyttar du stegen dit du vill ha dem i flödet och åtgärdar eventuella fel.
    
    ![Ett flöde som innehåller några felflaggor.](/tableau/current/sv-se/prep/sv-se/Img/prep_saved_steps_add2.png)