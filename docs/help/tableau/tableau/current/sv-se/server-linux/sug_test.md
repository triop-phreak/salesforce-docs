---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 522012efbfe01e2635f51424890a259f3b2f91c4625033a37caa4f50be30ba7d
title: Testa uppgraderingen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sug_test.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sug_test.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44221b9c6ebd59e997e3ec7b474f95612bdb97088bbda057dcf772c1b38b3046
description: Test a Tableau Server upgrade in a test environment.
---
[Hoppa till huvudinnehåll](#main-content)

# Testa uppgraderingen

Det bästa sättet att lära sig vilken inverkan en Tableau Server\-uppgradering kommer att ha på din nuvarande miljö är att testa den. Att veta hur en uppgradering kommer att påverka dina användare och din server hjälper dig att planera och kommunicera före den faktiska uppgraderingen, vilket säkerställer att dina användare inte kommer att bli överraskade.

Om du har en Tableau Server testmiljö är detta ett bra ställe att testa uppgraderingen.

Vi rekommenderar följande sekvens för att testa en Tableau Server\-uppgradering:

1. [Förbereda en testmiljö](#create-test-environment)
2. [Uppgradera testmiljön](#upgrade-test-environment)
3. [Bekräfta att befintlig funktionalitet fungerar](#confirm-existing-functionality)
4. [Prestanda och test av användaracceptans](#Performance-and-user-acceptance-testing)
5. [Testa nya funktioner](#test-new-features)
6. [Kommunicera om uppgraderingen](#communicate)

## Förbereda en testmiljö

Till att börja med skapar du en testmiljö som speglar din produktionsmiljö så mycket som möjligt. Ju närmare din testmiljö är den faktiska miljön som du kommer att uppgradera, desto mer exakt representation kommer du att få av hur uppgraderingen kommer att påverka dig. Detta inkluderar identisk eller liknande maskinvara och operativsystem, samt samma autentiseringsalternativ och nätverksåtkomst.

När du har en testdator eller virtuell dator redo följer du dessa steg för att skapa en testmiljö.

1. Skapa en säkerhetskopia av Tableau Server med kommandot `[tsm maintenance backup](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsm)` i den befintliga produktionsmiljön.
    
    Mer information finns i [Skapa en säkerhetskopia före uppgradering](https://help.tableau.com/current/server-linux/sv-se/db_backup.htm#Creating2).
2. I din testmiljö installerar du en kopia av samma version av Tableau Server som du har i din produktionsmiljö.
    
    **Obs!** Du kan ladda ner installationsprogrammet för din nuvarande version från [webbplatsen för alternativa nedladdningar](http://www.tableau.com/sv-se/support/esdalt).
3. Återställ dina befintliga databasdata med kommandot `[tsm maintenance restore](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsm3)`.
    
    Mer information finns i [Återställa från en säkerhetskopia](https://help.tableau.com/current/server-linux/sv-se/db_restore.htm).
4. Kopiera din befintliga Tableau Server konfiguration manuellt.
    
    Du måste manuellt konfigurera vissa aspekter av din miljö eftersom Tableau-databasen inte innehåller konfigurationsdetaljer och anpassningar när du återställer den.

## Uppgradera testmiljön

Följ lämpliga steg för att uppgradera testmiljön:

- [Uppgradera Tableau Server (Linux)](https://help.tableau.com/current/server-linux/sv-se/sug_plan.htm)

## Bekräfta att allt fungerar som förväntat

När du har den nya versionen av Tableau Server installerat och konfigurerat i din testmiljö är du redo att testa. Du bör testa grundläggande funktionalitet, tillsammans med eventuella särskilda aspekter av servern som din organisation förlitar sig på. Om det exempelvis finns viktiga prenumerationer som din organisation förlitar sig på, ska du testa dem.

Dessa är några testområden som ska beaktas:

- **Serverprocesser**. Logga in på Tableau Server som serveradministratör och öppna sedan sidan Serverstatus för att bekräfta att alla tjänster och processer körs som förväntat (inklusive på alla ytterligare noder om detta är en distribuerad installation).
- **Användaråtkomst**. Bekräfta att Tableau Server användare kan logga in. Testa din normala inloggningsprocess för användare. Be några av dina användare att delta i testningen för att se till att de kan logga in som förväntat och att de kan komma åt samma innehåll som de har åtkomst till i din produktionsmiljö.
- **Publicera arbetsböcker och datakällor**. Be användarna publicera arbetsböcker och datakällor från Tableau Desktop för att kontrollera att det fungerar som förväntat.
- **Visa publicerade arbetsböcker**. Låt användare som är bekanta med innehållet försöka visa publicerade arbetsböcker för att se till att de visas som förväntat. Testvyer som är inbäddade i webbsidor (till exempel i SharePoint-sidor).
- **Prenumerationer och extraktuppdateringar**. Kör några extraktuppdateringar manuellt för att bekräfta att de slutförs. Kör några viktiga schemalagda extraktuppdateringar för att bekräfta att de slutförs som förväntat.
- **Behörigheter**. Bekräfta att behörigheter fortfarande är inställda som förväntat för användare och innehåll.
- **Kommandoradsverktyg och API:er**. Om tillämpligt ska du testa kommandoradsverktygen (tsm och tabcmd) och programåtkomst via API:er.

## Prestanda och test av användaracceptans

Använd verktyg som Tabjolt, Replayer och Scout för att testa prestanda och användaracceptans i din testmiljö. Mer information om dessa och andra verktyg för prestandatestning finns i [Verktyg för prestandaövervakning](https://help.tableau.com/current/server-linux/sv-se/perf_resources.htm).

## Testa nya funktioner

Ta en titt på de nya funktioner som kommer med den version du uppgraderar till, och på alla funktioner som lades till mellan den version du för närvarande har och den nya versionen. Tänk på hur du kan hjälpa dina användare att förstå fördelarna med de funktioner som gäller för din miljö.

För mer information om nya funktioner, se [Tableau Server-versionsinformation](https://help.tableau.com/current/server-linux/sv-se/whatsnew_server.htm).

## Kommunicera om uppgraderingen

Det bästa sättet att få en uppgradering att gå smidigt är att låta din organisation få reda på uppgraderingen i förväg och hur den kan påverka dem. Om du har fått användarna att hjälpa till att testa kan du dra nytta av deras upplevelse genom att låta dem informera om de ändringar de såg när de testade. Du kan också ge användaråtkomst till testmiljön om det finns nyckelpersoner som bör se den uppgraderade versionen innan själva uppgraderingen.