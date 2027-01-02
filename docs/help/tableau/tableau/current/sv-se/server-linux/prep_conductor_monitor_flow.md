---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c32f006af07daa3393047b267b95f763e6bdbf3cb59b05dfa137fdc387495bb3
title: Övervaka flödets status och prestanda
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37af13b107036b2559504334f6ff527edb7df837ea3abd20a6fd502711fcf9e8
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Övervaka flödets status och prestanda

När du har publicerat Tableau Prep-flöden och schemalagt dem att köras regelbundet vill du att de ska köras som förväntat och åtgärda eventuella problem. Du vill även övervaka, felsöka och förstå flödenas prestanda.

Behöver du hjälp med att felsöka ett flöde? Läs [Felsöka Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_troubleshoot.htm).

I det här avsnittet beskriver vi de olika metoder som Tableau Server tillhandahåller för att hjälpa dig att övervaka och felsöka dina Tableau Prep-flöden.

## Upptäck problem när de uppstår och åtgärda dem

Det går att konfigurera Tableau Server så att e-postaviseringar skickas vid flödesfel. Det går även att hitta och granska fel på Tablueau Server genom att använda menyn Aviseringar eller genom att granska flödessidorna för de flöden du är intresserad av. Med denna typ av övervakning kan du upptäcka problem när de uppstår.

### Få aviseringar vid flödesfel:

Du kan konfigurera Tableau Server så att aviseringar skickas om flödesfel via e-post, på Tableau-platsen eller via Slack. Om du vill konfigurera aviseringar för din Tableau Server och dina platser följer du instruktionerna i [Steg 2: Konfigurera flödesinställningar för din Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_configure_server_site_settings.htm#Step_3:_Configure_Server_event_notification_for_flow_failures).

### Visa och åtgärda fel

**Obs!** Från och med version 2020.4.1 går det nu att skapa och redigera flöden direkt i Tableau Server och Tableau Cloud. Innehållet i det här avsnittet gäller alla plattformar, såvida inte annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i [Tableau Prep på webben](https://help.tableau.com/current/server-linux/sv-se/prep_web_auth.htm).

Följande fel kan inträffa när ett flöde körs:

- **Anslutningsfel:** Anslutningsfel inträffar vanligtvis när Tableau Server inte kan ansluta till en eller flera dataingångar eller inte kan skapa en anslutning i ett eller flera utgångssteg.
    
    - Vid ingångsanslutningsfel använder du alternativet Redigera anslutningar på fliken Anslutningar för att göra ändringar i anslutningsinformationen. Kör sedan flödet igen.
    - Vid fel på utdataanslutningar kontrollerar du utdataanslutningen för flödesutdatastegen. Om flödesutdata går till en nätverksresurs ser du till att utmatningsstegen pekar på en plats som finns med på godkännandelistan. När du har gjort ändringarna publicerar du flödet igen och försöker köra det igen.
        
        **Obs!** För att åtgärda utgångssanslutningsfel för flöden som skickar utdata till en fil eller nätverksresurs laddar du ner flödet till Tableau Prep Builder och publicerar sedan flödet på nytt på servern. Flöden som skickar utdata till en publicerad datakälla eller databas kan redigeras direkt på webben.
- **Flödesfel:** Om det finns fel i ett eller flera steg i flödet visas ett felmeddelande. Du kan redigera flödet direkt på webben och publicera det igen. Du kan även ladda ner flödet i Tableau Prep Builder, åtgärda felen, publicera flödet på nytt på servern och sedan köra flödet igen.
- **Avstängda flödesuppgifter:** När en schemalagd flödesuppgift inte körs efter ett konfigurerat antal försök avbryts flödesuppgiften. Som standard avbryts en flödesuppgift efter fem misslyckanden i följd.
    
    Ett flöde kan ha flera schemalagda uppgifter tilldelade, men endast de misslyckade uppgifterna avbryts. Alla andra flödesuppgifter fortsätter att köras om de inte innehåller fel. För att lösa en avbruten uppgift granskar och åtgärdar du felen och kör sedan flödet on-demand eller låter flödet köras automatiskt enligt det tilldelade schemat.
    
    **Obs!** Serveradministratörer kan konfigurera antalet försök innan en flödeskörning avbryts med alternativet tsm configuration set. Mer information finns i [Steg 5: valfria serverkonfigurationer](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_config_server_optional.htm#Step_7_AutoSuspension).

Du kan se felen på följande sidor:

#### Flödesöversiktssida

På den här sidan kan du se statusen för den senaste flödeskörningen och eventuella fel. Hovra över feltexten för att granska felinformationen. Om en schemalagd aktivitet avbryts visas en varningsikon bredvid schemat. Hovra över ikonen för att visa statusen.

När du har åtgärdat felet som gjorde att flödet misslyckades eller att uppgiften avbröts kan du köra flödet manuellt eller låta flödet köras enligt det tilldelade schemat. För avbrutna flödesuppgifter klickar du på länken Gå till schemalagd uppgift på verktygstipset för den avbrutna uppgiften för att navigera till sidan Schemalagda uppgifter och klickar på knappen Återuppta schemalagda uppgifter för att återuppta de avbrutna uppgifterna.

![Ett processflöde för datauppsättningen Tableau Prep Crane som visar felmeddelandet ”Inkrementell uppdatering av utmatningssteget misslyckades”.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_overview_error.png)

#### Sidan Anslutningar

Sidan **Anslutningar** visar den senaste statusen och eventuella relaterade anslutningsfel. För att korrigera indatafel klickar du på menyn Fler åtgärder![Menyalternativet Fler alternativ representeras av tre punkter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_rmoremenu.png) för en indataanslutning för att redigera anslutningen och ändra servernamn, port, användarnamn och lösenord.

För att åtgärda utgångsanslutningsfel redigerar du flödet direkt eller laddar ner flödet i Tableau Prep Builder, korrigerar filsökvägen och publicerar sedan flödet igen för att fortsätta köra det.

![Anslutningsinformation med felmeddelandet ”Felaktigt användarnamn eller lösenord”.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_connections_error.png)

#### Sidan Schemalagda uppgifter

**Obs!** Data Management krävs för att se den här fliken.

Visa de schemalagda uppgifter som tilldelats ett flöde. Om en schemalagd uppgift avbryts kan du se statusen för den uppgiften här och du kan återuppta flödesuppgifterna manuellt från den här sidan. Åtgärda eventuella fel i flödet innan du återupptar en avbruten aktivitet.

Felinformation visas inte på den här sidan, men du kan granska den på sidorna Översikt eller Körningshistorik. Du kan även klicka på länkarna i kolumnen Schematyp för att visa information om vad som schemalagts och för att redigera uppgifterna.

En avstängd schemalagd aktivitet återupptas automatiskt när flödet publiceras igen, om du redigerar en anslutning för flödet eller kör flödesuppgifterna manuellt. För att återuppta en avbruten aktivitet manuellt klickar du på Återuppta schemalagda uppgifter på sidan Schemalagda uppgifter. Då återupptas alla avstängda uppgifter för flödet.

Om du vill återuppta enskilda uppgifter klickar du på menyn Fler åtgärder![Menyalternativet Fler alternativ representeras av tre punkter.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_rmoremenu.png) för en schemalagd uppgift och väljer Återuppta. Du kan även klicka på Kör nu för att köra alla uppgifter för flödet omedelbart.

![En lista över schemalagda uppgifter för ett dataflöde och deras status.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_linked_tasks_schedule_error.png)

#### Sidan Körningshistorik

**Obs!** Data Management krävs för att se den här fliken.

Sidan Körningshistorik visar information för alla slutförda eller pågående flödeskörningar för varje utgång. Se eventuell felinformation genom att föra muspekaren över felen i kolumnen **Fel**. Kolumnen Varaktighet visar flödets körtid.

**Obs!** Från och med version 2020.2.1 visar fältet Körningstyp uppdateringstypen för utdata. I tidigare versioner visade detta fält om utgången kördes enligt ett schema eller on-demand. Mer information om hur du konfigurerar olika typer av uppdateringar för utdata finns i [Uppdatera flödesdata med hjälp av inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).

![Körhistorik för Tableau Prep.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_server_runhistory.png)

#### Aviseringar

När ett flödesfel inträffar visas information om felet i aviseringsmenyn. Du kan då köra flödet igen eller ladda ner flödet för felsökning.

**Obs!**Flödesägare, server- och platsadministratörer kan se den här menyn.

![Dialogrutan Aviseringar som visar information om fel och menyalternativ för att köra flödet igen eller ladda ner flödet för att felsöka.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_server_alerts.png)

### Processstatus för Tableau Prep Conductor

- Statussidan för Tableau Services Manager (TSM) är tillgänglig i TSM och kan visas av TSM-administratörer. Du måste kunna logga in på TSM för om du vill se den här sidan.
- Statussidan för Tableau Server visas i Tableau Server-webbgränssnittet och är tillgänglig för Tableau Server-administratörer. Om du hovrar med muspekaren över statusindikatorn för en process visar ett verktygstips nodnamnet och den port som processen körs på. Tableau Server-statussidan visar inte TSM-processer.
    
    ![Sidan Tableau Server-status med nodnamnet och porten som Tableau Prep Conductor-processen körs på.](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_process_status.png)
    
    När Tableau Server fungerar korrekt visas Tableau Prep Conductor som Aktiv eller Upptagen:
    
    - **Aktiv** – Processen fungerar som avsett.
    - **Upptagen** – Processen bearbetar en uppgift.
    - **Nere** – Processen är nere. Konsekvenserna av detta varierar beroende på processen i fråga.
    - **Status ej tillgänglig** – Tableau Server kan inte fastställa processens status.

### Vem kan göra detta?

- **Tableau-serveradministratörer**:
    - Konfigurera e-postmeddelanden på servernivå
    - Konfigurera e-postmeddelanden för en plats
    - Visa fel
    - Återuppta uppskjutna uppgifter
    - Visa aviseringar
    - visa processtatus
- **Tableau-platsadministratörer**:
    - Konfigurera e-postmeddelanden på platsnivå
    - Visa fel
    - Återuppta uppskjutna uppgifter
    - Visa aviseringar
- **Flödesägare, projektledare och alla användare som beviljats behörigheter att visa flödet**:
    - Visa fel
    - Återuppta uppskjutna uppgifter
    - Visa aviseringar (flödesägare)

## Andra artiklar i det här avsnittet