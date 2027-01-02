---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a37a9f6af027d18ce64b8ed483e510c30fb8adb9865dab312c561052a42ade6
title: Tableau Content Migration Tool Användningsfall
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cmt-use-cases.md
canonical_url: https://help.tableau.com/current/online/sv-se/cmt-use-cases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6c4a4427ed2452dc84888522864031dfbdcc72fe070f6e51e7d36c0f7b15261
description: Explore Content Migration Tool use cases like content promotion, customization, and maintenance.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Content Migration Tool Användningsfall

Tableau Content Migration Tool används, som namnet antyder, främst för att flytta Tableau Cloud\-innehåll från ett projekt till ett annat. Det finns dock många funktioner i verktyget som gör det idealiskt för att utföra flera uppgifter relaterade till innehållsmigrering och underhåll.

**Obs!** I många av användningsfallen använder vi termen migrering för att beskriva flyttande av innehåll från en miljö, plats eller projekt till en annan. Tekniskt sett kopierar Content Migration Tool dock innehållet och raderar eller arkiverar inte automatiskt original- eller källinnehållet.

I informationen nedan beskrivs några vanliga användningsfall där du kan utnyttja Content Migration Tool.

## Upphöjande av innehåll

Du kan använda Content Migration Tool för att skapa innehåll för utvecklingsprojekt och sedan genomföra rutinmässiga migreringar för att höja upp innehåll till mellanlagrings- eller produktionsprojekt på din plats.

Använd följande steg för att migrera innehåll till produktionsprojekt:

1. **Skapa en plan** och välj den plats du vill använda som källa. I det här exemplet beskriver vi en migrering mellan projekt på samma plats, så välj samma Tableau-plats som mål. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
    
    När du migrerar arbetsböcker mellan två projekt på samma plats kan dina inloggningsuppgifter för källan och målet vara mycket lika eller identiska. I det här scenariot rekommenderar vi att du använder personliga åtkomsttoken för en mer återanvändbar anslutning. Du hittar mer information i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).
2. **Välj utvecklingsprojektet** med innehållet du vill migrera. Du kan välja hela projekt, specifika arbetsböcker och datakällor samt användarbehörigheter. Du hittar mer information i Planering i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-2-planning).
    
    Om du behöver göra några **ändringar eller omvandlingar** av innehållet under denna migrering kan du också konfigurera det i planen. Detta kallas **Mappning**.
3. Välj Ändra projekt från menyn Lägg till mappning för att lägga till en projektmappning. Välj utvecklingsprojektet som källa och produktionsprojektet som mål, eller klicka på Lägg till nytt för att skapa ett nytt projekt.
    
    Andra typer av mappning inkluderar följande:
    
    - **Ändringar i arbetsböcker:** Inbegriper namnbyte på arbetsböcker och ändring av målprojekt. Du hittar en komplett lista över arbetsbokomvandlingar i [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
        
        ![En listrutemeny i fönstret Migrering där alternativ för att byta namn på arbetsböcker, projekt, prefix och suffix listas.](/tableau/current/sv-se/online/sv-se/Img/cmt-workbook-mapping-options.png)
    - **Ändringar i datakällor:** Inkluderar byte av tabell- eller schemanamn, formler för beräkning av inställningar och inställning av anslutningsinformation. För en fullständig lista över omvandlingar av datakälla, se [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm#step-3-workbook-transformations) (inbäddade datakällor) och [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/online/sv-se/cmt-plan_datasources.htm#step-3-data-source-transformations) (publicerade datakällor).
        
        ![Listrutemenyn Lägg till transformation för transformationer av datakällor.](/tableau/current/sv-se/online/sv-se/Img/cmt-datasource-mapping-options.png)
    - **Ändringar av användare:** Inkluderar domän-, användar- och gruppnamnändringar i destinationen.
4. När du är redo klickar du på **Kör migrering** för att avsluta planeringsfasen och förbereda körningen av planen.
5. Om du vill **schemalägga** detta så att det körs regelbundet kan du [skapa ett skript för att köra det som ett jobb](https://help.tableau.com/current/online/sv-se/cmt-scripting_migration_example.htm) med Content Migration Tool och schemalägga det. Mer information om hur du använder Content Migration Tool finns i [Använda konsolprogrammet för Tableau Content Migration Tool](https://help.tableau.com/current/online/sv-se/cmt-deployment_console_runner.htm).

## Skräddarsy innehåll för kunder

När du arbetar i ett konsultscenario kan du anpassa innehållet för var och en av dina kunder med hjälp av Content Migration Tool. Varje arbetsbok fungerar som en mall för din migreringsplan, så att du kan tillämpa styling (text, bilder, osv.) och byta ut datakällor för specifika kunder.

I det här exemplet beskriver vi en migrering mellan projekt: ett internt projekt där du lagrar mallar och ett externt projekt du delar med kunder.

**Använd följande steg för att anpassa innehållet för dina kunder:**

1. **Skapa en plan** och välj den plats du vill använda som källa. Välj samma Tableau-plats som målet. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
    
    När du migrerar arbetsböcker mellan två projekt på samma plats kan dina inloggningsuppgifter för källan och målet vara mycket lika eller identiska. I det här scenariot rekommenderar vi att du använder personliga åtkomsttoken för en mer återanvändbar anslutning. Du hittar mer information i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).
2. **Välj det interna projekt** som innehåller mallens innehåll som du vill migrera. Du kan välja hela projekt, specifika arbetsböcker och datakällor samt användarbehörigheter. Mer information finns i Planering under [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
    
    Om du behöver göra några **ändringar eller omvandlingar** av innehållet under denna migrering kan du också konfigurera det i planen. Detta kallas **Mappning**.
3. Välj Ändra projekt från menyn Lägg till mappning för att lägga till en projektmappning. Välj det interna projektet som källa och produktionsprojektet som mål, eller klicka på Lägg till nytt för att skapa ett nytt projekt.
4. **I steget Arbetsböcker** i migreringsplanen kan du använda arbetsbokkartläggningar och omvandlingar för att anpassa ditt innehåll. Nedan följer två exempel på omvandlingar som används ofta. Du hittar en komplett lista över arbetsbokomvandlingar i [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
    
    - För att anpassa innehållet kan du använda omvandlingarna Byt ut bild och Byt ut text för att uppdatera arbetsboken med kundens företagsnamn och logotyp.
    - När det gäller datakällor kan du använda omvandlingarna Byt ut tabell/schemanamn eller Ställ in anpassad SQL för att ändra innehållet för din kund.
5. **Verifiera och kör** planen. När du är redo klickar du på Kör migrering för att avsluta planeringsfasen och förbereda körningen av planen.

## Miljömigrering

Du kan använda Content Migration Tool för att migrera innehåll mellan Tableau Cloud\- och Tableau Server\-miljöer med en giltig Advanced Management\-licens.

Använd följande steg för att migrera innehåll mellan Tableau-distributioner:

1. **Skapa en plan** och **välj den plats** du vill migrera från som källa. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
2. **Välj innehållet som** du vill migrera från källplatsen. Du kan välja hela projekt, specifika arbetsböcker och datakällor samt användarbehörigheter.
3. **Skapa kartläggningar av användarbehörigheter för** att anpassa och säkra innehåll. Du hittar mer information i [Migreringsplaner: Behörigheter och ägande](https://help.tableau.com/current/online/sv-se/cmt-plan_users.htm).
    
    ![En meny med alternativ för planering, mappning och körning av en migrering, med användarmappning markerat.](/tableau/current/sv-se/online/sv-se/Img/cmt-user-mapping-options.png)
4. **Verifiera och kör** planen. När du är redo klickar du på Kör migrering för att avsluta planeringsfasen och förbereda körningen av planen.

> [!TIP]
> 
> **Tips!**  
> – Innan du utför en miljömigrering ska du se till att du förstår [Begränsningar för migrering](https://help.tableau.com/current/online/sv-se/cmt-migration_limitations.htm) när du använder Content Migration Tool.  
> \- Du kan migrera ditt innehåll i etapper, testa och validera innehåll iterativt innan den slutliga migreringen är klar.  
> – Content Migration Tool\-migrering hanterar inte inbäddade inloggningsuppgifter, prenumerationer eller anpassade vyer. Dessa måste migreras manuellt.

## Extern innehållsdelning

Du kan använda Content Migration Tool för att dela internt innehåll med externa samarbetspartners, utan att tillåta åtkomst till projektet. Detta håller dina data säkra och gör det möjligt att publicera endast utvalda arbetsböcker och datakällor. När innehåll har delats loggar samarbetspartners in på sin Tableau Cloud\-plats för att visa och göra ändringar, utan att påverka innehåll som lagras på ditt interna projekt.

Innan du fortsätter ska du se till att innehållet du delar är kompatibelt mellan de interna och externa projekten.

**Använd följande steg för att dela innehåll externt:**

1. **Förbereda internt innehåll**. Som bästa praxis rekommenderar vi att du separerar innehåll i det interna projektet, med låsta behörigheter och strikta kontrollregler. Arbetsböcker och datakällor bör vara tydligt etiketterade för att ange att innehållet är avsett för extern användning. Du hittar mer information i [Använda projekt för att hantera åtkomst till innehåll](https://help.tableau.com/current/online/sv-se/projects.htm).
    
    **Obs!** Innehåll som delas med externa projekt måste använda dataextrakt, såvida inte datakällan är allmänt tillgänglig. För information om hur du skapar extrakt och byter ut datakällor, se [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm) och [Byt ut datakällor](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_replace.htm) i Tableau Desktop\-hjälpen.
    
    Om du har implementerat säkerhet på radnivå måste dessa datakällor uppdateras så att de återspeglar användarfilter och andra detaljer för det externa projektet. Mer information om radnivåsäkerhet finns i [Begränsa åtkomst på dataradnivå](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm) i Tableau Desktop\-hjälpen.
2. **Skapa en plan** och välj den plats du vill använda som källa. Välj samma Tableau-plats som målet. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
    
    När du migrerar arbetsböcker mellan två projekt på samma plats kan dina inloggningsuppgifter för källan och målet vara mycket lika eller identiska. I det här scenariot rekommenderar vi att du använder personliga åtkomsttoken för en mer återanvändbar anslutning. Du hittar mer information i [Personliga åtkomsttoken](https://help.tableau.com/current/online/sv-se/security_personal_access_tokens.htm).
3. **Välj det interna projekt** som innehåller mallens innehåll som du vill migrera. Du kan välja hela projekt, specifika arbetsböcker och datakällor samt användarbehörigheter. Mer information finns i Planering under [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
    
    Om du behöver göra några **ändringar eller omvandlingar** av innehållet under denna migrering kan du också konfigurera det i planen. Detta kallas **Mappning**.
4. Välj Ändra projekt från menyn Lägg till mappning för att lägga till en projektmappning. Välj det interna projektet som källa och det externa projektet som mål, eller klicka på Lägg till nytt för att skapa ett nytt projekt.
5. **Verifiera och kör** planen. När du är redo klickar du på Kör migrering för att avsluta planeringsfasen och förbereda körningen av planen.

## Validera databasmigreringar

Det här användningsfallet gäller när du avser att validera innehåll efter en migrering av de underliggande databaserna. Ett exempel på databasmigrering är att flytta från SQL Server till Snowflake. CMT kan hjälpa dig att validera att innehållet som byggts från båda datakällorna är detsamma innan du slutför din migrering, men det kan inte utföra den faktiska databasmigreringen.

Använd följande steg för att validera databasmigreringar:

1. **Skapa en plan** och välj den plats du vill använda som källa. Välj samma Tableau-plats som målet. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
2. **Välj det innehåll** du vill ändra datakällan eller databasanslutningarna för.
3. **Konfigurera migreringen** för att kopiera ditt innehåll till ett nytt projekt. Låt oss kalla **källprojektet** för **projekt A**, och det nya projektet **eller** destinationsprojektet för **projekt B.**
    - Ändringar av arbetsböcker: Skapa en arbetsboksmappning för att ändra projekt A till projekt B. För en fullständig lista över arbetsboksomvandlingar, se [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
    - Ändringar av datakällor: Skapa en datakällsmappning för att ändra projekt A till projekt B. För en fullständig lista över omvandlingar av datakällor, se [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/online/sv-se/cmt-plan_datasources.htm).
4. **Verifiera och kör** planen. När du är redo klickar du på **Kör migrering** för att avsluta planeringsfasen och förbereda körningen av planen.
5. **Uppdatera innehållet** i **projekt B** med de nya databasanslutningarna eller byt ut datakällorna. Detta måste göras manuellt av författaren.
6. **Testa varje arbetsbok** i **projekt A** med kopian i **projekt B** och gå igenom eventuella inkonsekvenser i data på grund av ändringen av datakälla.
7. När du har bekräftat att allt fungerar som förväntat **skriver du över innehållet** i projekt A med det uppdaterade innehållet i projekt B.
    
    **Obs!** Om innehållet redan finns i målprojektet och du inte väljer publiceringsalternativen Skriv över nyare arbetsböcker och Skriv över nyare datakällor, kopieras inte innehållet till målprojektet.

## Underhållsuppgifter

Du kan använda Content Migration Tool för att utföra en mängd olika underhållsuppgifter.

### Märkning av inaktuellt innehåll

Med hjälp av Content Migration Tool kan du hantera arkivering av inaktuellt innehåll. Du kan till exempel ta fram ett schema som körs regelbundet och som automatiskt hittar innehåll som taggats som inaktuellt och flytta det till ett arkiveringsprojekt. Efter en viss tid kan innehållet i det här projektet rensas ut från systemet. Du hittar mer information i [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).

### Återställer innehåll

Du kan använda Content Migration Tool för att återställa innehåll som tagits bort (av misstag eller avsiktligt) från ett projekt med innehåll från ett säkerhetskopieringsprojekt.

Använd följande steg för att återställa innehåll från ett säkerhetskopieringsprojekt:

1. **Skapa en plan** och välj den plats du vill använda som källa. Välj samma Tableau-plats som målet. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
2. **Välj det innehåll** du vill återställa från säkerhetskopieringsprojektet.
3. **Konfigurera migreringen** för att återställa innehåll från säkerhetskopieringsprojektet. Låt oss kalla säkerhetskopieringsprojektet **Projekt A** och projektet du vill återställa **Projekt B**.
    
    - Ändringar av arbetsböcker: Skapa en arbetsboksmappning för att ändra projekt A till projekt B. För en fullständig lista över omvandlingar, se [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
    - Ändringar av datakällor: Skapa en datakällsmappning för att ändra projekt A till projekt B. För en fullständig lista över omvandlingar av datakällor, se [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/online/sv-se/cmt-plan_datasources.htm).
4. **Verifiera och kör** planen. När du är redo klickar du på Kör migrering för att avsluta planeringsfasen och förbereda körningen av planen.
5. **Granska innehållet** på produktionsplatsen.

### Partiell säkerhetskopiering

När du har ett säkerhetskopieringsprojekt kan du använda Content Migration Tool för att överföra nytt innehåll från produktion till säkerhetskopieringsprojektet.

**Obs!**  
– Innan du utför en partiell säkerhetskopiering ska du se till att du förstår [Begränsningar för migrering](https://help.tableau.com/current/online/sv-se/cmt-migration_limitations.htm) när du använder Content Migration Tool.  
– Content Migration Tool ska inte användas för att säkerhetskopiera hela platsen. Vi rekommenderar att du prioriterar det innehåll du behöver mest.

Använd följande steg för att utföra en partiell säkerhetskopiering av ditt innehåll:

1. **Skapa en plan** och välj den plats du vill använda som källa. Välj samma Tableau-plats som målet. Du hittar mer information i Skapa en plan i avsnittet [Översikt över migreringsplaner](https://help.tableau.com/current/online/sv-se/cmt-depl_plan_overview.htm#step-1-start).
2. **Välj det innehåll** du vill säkerhetskopiera från produktionsprojektet. Du kan välja hela projekt, specifika arbetsböcker och datakällor samt användarbehörigheter. För att bara migrera nytt innehåll, se till att publiceringsalternativen Skriv över nyare arbetsböcker och Skriv över nyare datakällor inte är valda. Du hittar mer information i [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
3. **Konfigurera migreringen** för att kopiera innehåll till säkerhetskopieringsprojektet. Låt oss kalla källprojektet **Projekt A** och säkerhetskopieringsprojektet **Projekt B**.
    - Ändringar av arbetsböcker: Skapa en arbetsboksmappning för att ändra projekt A till projekt B. För en fullständig lista över omvandlingar, se [Migreringsplaner: arbetsböcker](https://help.tableau.com/current/online/sv-se/cmt-plan_workbooks.htm).
    - Ändringar av datakällor: Skapa en datakällsmappning för att ändra projekt A till projekt B. För en fullständig lista över omvandlingar av datakällor, se [Migreringsplaner: publicerade datakällor](https://help.tableau.com/current/online/sv-se/cmt-plan_datasources.htm).
4. **Verifiera och kör** planen. När du är redo klickar du på Kör migrering för att avsluta planeringsfasen och förbereda körningen av planen.
5. Om du vill **schemalägga** detta så att det körs regelbundet kan du skapa ett skript för att köra det som ett jobb med Content Migration Tool och schemalägga det. Mer information om hur du använder Content Migration Tool finns i [Använda konsolprogrammet för Tableau Content Migration Tool](https://help.tableau.com/current/online/sv-se/cmt-deployment_console_runner.htm).