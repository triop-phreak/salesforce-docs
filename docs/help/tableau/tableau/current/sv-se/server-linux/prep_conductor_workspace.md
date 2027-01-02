---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f8ab9cc0597a1488c008f2641270dbf168a519315444c820d75321ffc4e4921
title: Om flödesarbetsytan
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62ebdd46e25188c6fdea5aa808828ad25ed2fc5515ce804eea2cbf3610b202c6
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om flödesarbetsytan

När du har publicerat flödet kan du schemalägga uppgifter eller länka uppgifter (version 2021.3 och senare) i Tableau Server för att regelbundet köra flöden automatiskt och därmed hålla utdata uppdaterade. Du kan även när som helst köra flöden manuellt (Data Management krävs inte).

Tableau Prep Conductor använder mycket av samma funktioner för att hantera flöden som du ser när du hanterar arbetsböcker eller datakällor från Tableau Desktop i Tableau Server. Till exempel köas schemalagda flödesuppgifter och on-demand-flöden som bakgrundsuppgifter, precis som extraktuppdateringar. Men när det gäller arbete med flöden finns väldigt få skillnader.

## Flödesöversiktssida

Flödessidan Översikt är landningssidan där du kan visa data om flödet och schemalägga, övervaka och upprätthålla flödet. Om du inte har Data Management har du andra alternativ.

Öppna flödessidan Översikt genom att klicka på ett flöde i listan. Du kan navigera dit från Innehåll > Utforska > Alla flöden eller genom att öppna projektet som innehåller dina flöden.

![Sidan Översikt för ett Tableau Prep-flöde.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_parameters_flow_overview.png)

1. I rubriken anges namnet på flödet, flödets ägare och det datum då flödet senast ändrades. Från och med version 2020.4 klickar du på Redigera för att redigera befintliga flöden.
    
    Lägg till ett flöde till dina favoriter eller gå till menyn Fler åtgärder![Menyalternativet Fler alternativ representeras av tre punkter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_rmoremenu.png), där du kan redigera, köra, ladda ner flödet, ange behörigheter, ändra ägare av flödet, återställa tidigare flödesversioner och mycket annat.
2. Visa och redigera flödesbeskrivningen och ange taggar för att göra det lättare för andra att hitta de flöden de letar efter.
3. Visa utmatningsstegen för ett flöde tillsammans med eventuella parametrar som tillämpats på flödet (version 2021.4 och senare), statusen för den senaste uppdateringen, eventuella scheman som utdatan tilldelats samt eventuella fel från den senaste flödeskörningen. Du kan även klicka på knappen Kör ![Knappen Kör flöde i form av en pil som pekar åt höger i en cirkel.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_run_button.png)för att köra alla utmatningssteg eller enskilda utmatningssteg på begäran.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Parametrar</span></td><td><p>Om flöden innehåller användarparametrar visas parametervärdet från den senaste körningen i flödet och du kan se alla genererade utmatningar i kolumnen <span class="uicontrol">Utdata</span>. När flödet körs uppmanas du att ange parametervärden.</p><p>Systemparametrar (version 2023.2 och senare) genereras automatiskt vid flödeskörningstid, och typen av systemparameter visas i kolumnen <span class="uicontrol">Parametrar</span>. Om du vill se det sista systemparametervärdet som tillämpats på flödet, redigerar du flödet.</p><p>Mer information om hur man använder parametrar i flöden finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_parameters.htm" target="_blank">Skapa och använda parametrar i flöden</a> i Tableau Prep-hjälpen.</p></td></tr><tr><td><span class="uicontrol">Status</span></td><td>När du har kört ett flöde blir utgångar som är datakällor till länkar som du kan klicka på för att öppna sidan <span class="uicontrol">Datakälla</span> och visa mer information om datakällan eller redigera flödets ingångsanslutning.</td></tr><tr><td><span class="uicontrol">Schema</span></td><td><p>I fältet <span class="uicontrol">Schema</span> visar du de schemalagda uppgifter som utmatningssteget har tilldelats. En flödesutmatning kan tilldelas en eller flera uppgifter.</p><p>Om inget schema har tilldelats än klickar du på <span class="uicontrol">Skapa ny uppgift</span> för att lägga till utmatningssteget till ett schema. Du kan köra flödet omedelbart och uppdatera ett specifikt utmatningssteg genom att klicka på knappen <span class="uicontrol">Kör</span><img src="https://help.tableau.com/current/server-linux/sv-se/Img/prep_server_run_button.png" alt="Knappen Kör flöde i form av en pil som pekar åt höger i en cirkel.">på vänster sida av raden.</p></td></tr><tr><td><span class="uicontrol">Fel</span></td><td><p>Om flödet innehåller fel misslyckas flödeskörningen. Du kan åtgärda anslutningsfel direkt genom att navigera till fliken <span class="uicontrol">Anslutningar</span> för flödet och redigera indataanslutningarna.</p><p>Du löser andra eventuella flödesfel genom att redigera flödet och sedan publicera det och försöka köra det på nytt. Om du använder en tidigare version av Tableau Prep Builder kan du gå till menyn <span class="uicontrol">Fler åtgärder</span><img src="https://help.tableau.com/current/server-linux/sv-se/Img/prep_server_rmoremenu.png" alt="Menyalternativet Fler alternativ representeras av tre punkter.">och ladda ner och öppna flödet i Tableau Prep Builder, sedan publicera det och försöka köra det på nytt.</p></td></tr></tbody></table>
4. Visa en bild av flödet.

### Flödessidan Översikt utan Data Management

Om du inte har Data Management installerat på servern kan du ändå publicera flöden till Tableau Server, men du får färre alternativ för hanteringen av flödet.

![Tableau Prep-anslutningar.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_webauth_no_dm_addon.png)

## Flödessidan Anslutningar

Visa både in- och utdataplatser för ett flöde, anslutningstyper, autentiseringsinställningar, in- och utmatningssteg samt eventuella anslutningsfel. Du kan ange autentiseringsinställningar när du publicerar ett flöde. Mer information finns i [Publicera ett flöde](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm).

För databasingångar klickar du på menyn Fler åtgärder![Menyalternativet Fler alternativ representeras av tre punkter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_rmoremenu.png) för att få en ingångsanslutning och redigera anslutningen och ändra servernamnet, porten, användarnamnet och lösenordet.

![En tabell över anslutningstyper och deras källor i Tableau Prep.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_serverconnections.png)

## Flödessidan Schemalagda uppgifter (Data Management krävs)

Visa alla eventuella scheman som flödet har tilldelats, de utgångar som ingår i dessa scheman samt alla eventuella parametrar som tillämpas på flödet (version 2021.4 och senare). Som administratör kan du klicka på schemalänken för att öppna sidan Scheman och se en lista över flöden som tilldelats det schemat. Mer information om att tilldela flöden till ett schema finns i Schemalägg flödesuppgifter i hjälpen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_conductor_online_schedule_flow_task.htm) eller [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_conductor_schedule_flow_task.htm).

Om du vill visa utgångarna på ett schema eller de uppgifter som tilldelats en länkad uppgift (version 2021.3 och senare) klickar du på länkarna i kolumnen Schematyp.

Du kan även lägga till nya uppgifter eller hantera befintliga uppgifter från denna sida. Du kan vidta åtgärder på en befintlig uppgift genom att markera kryssrutan på ett uppgiftskort och sedan klicka på listrutemenyn Åtgärder för att köra eller ta bort uppgiften.

Om flödet inte körs efter ett konfigurerat antal försök pausas flödet automatiskt.

Du kan se statusen på fliken Översikt samt på den här fliken. Från den här menyn kan du återuppta pausade uppgifter.

Mer information om hur du anger tröskelvärdet för pausade flödesuppgifter finns i [Steg 5: Valfria serverkonfigurationer](https://help.tableau.com/current/server/sv-se/prep_conductor_config_server_optional.htm). Mer information om pausade flödesuppgifter finns i [Visa och åtgärda fel](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_monitor_flow.htm#View_Errors).

**Obs!** Sidan Schemalagda uppgifter för flöden har ny utformning i version 2021.3. Vyn kan se något olika ut beroende på serverversion.

![Flödessidan med fliken Schemalagda uppgifter vald.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_parameters_scheduled_tasks.png)

## Sidan Scheman

På sidan Scheman kan du visa de flöden som har tilldelats ett schema samt information om flödeskörningarna. Om schemat innehåller länkade uppgifter (version 2021.3 och senare) visas antalet flöden som ingår i de länkade uppgifterna.

Du kan köra schemat on-demand och köra alla flöden som det har tilldelats. Du kan även välja ett eller flera flöden och sedan använda menyn Åtgärder för att ändra flödesschemat eller prioriteten, ta bort valda flöden från schemat eller återuppta pausade flöden.

Mer information om hur du konfigurerar ett schema finns i [Steg 3: Skapa scheman för flödesuppgifter](https://help.tableau.com/current/server/sv-se/prep_conductor_create_schedule_definitions.htm).

![En tabell som visar flödesinformation, inklusive prioritet, status, senaste körning, nästa schemalagda körning och fel.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_schedules_page.png)

## Historik över flödeskörning (Data Management krävs)

Se, sök och sortera i en lista över körningshistoriken för ett flöde. På den här sidan finns även information om flödeskörningen, såsom körningstyp, parametervärden som har tillämpats på flöden som ingår i varje flödeskörning (version 2021.4 och senare), varaktighet och antalet rader som har genererats.

Om flödesutmatningen stöter på ett fel hovrar du över felet för att visa meddelandet. I tillämpliga fall klickar du på länken Gå till Anslutningar i felmeddelandet för att navigera till sidan Anslutningar och åtgärda anslutningsfel. Du kan även redigera flödet direkt för att åtgärda eventuella fel, eller så kan du klicka på Ladda ner flödet för att ladda ner och åtgärda flödesfel i Tableau Prep Builder, sedan publicera flödet på nytt och hantera det med hjälp av Tableau Prep Builder.

**Obs!** Körningshistoriken för ett flöde finns kvar så länge inte flödet tas bort.

![Fliken Körningshistorik är vald och kolumnen Fel visar ett meddelande om felen.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_parameters_run_history.png)

## Historik över flödesgranskning

Om du behöver återställa ett flöde till en tidigare version går du till menyn Fler åtgärder![Menyalternativet Fler alternativ representeras av tre punkter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_rmoremenu.png) och väljer Granskningshistorik. I dialogrutan Granskningshistorik väljer du den flödesversion i listan som du vill återställa till.

![En tabell över granskningshistorik med alternativet att återställa en revision.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_revisionhistory.png)

## Vem kan göra detta?

Serveradministratörer kan aktivera licensnycklarna till Data Management.

Serveradministratörer kan aktivera Tableau Prep Conductor.

Creators kan skapa, redigera och köra flöden manuellt. Om Data Management har installerats kan Creators köra flöden enligt ett schema.