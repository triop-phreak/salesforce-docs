---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4804ed300c2f8546f8e45091ff8e3c8bcad8d6375cf0009533552c2d1794756
title: Verktyg för prestandaövervakning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/sv-se/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3268b18448a6277fa3eb78d797642ef2983f1857eab47621bcd47a53d487ab7
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Verktyg för prestandaövervakning

Det här ämnet beskriver externa resurser som kan användas för att övervaka och finjustera prestanda.

Tableau Server kommer med flera verktyg som kan användas för att övervaka serverns prestanda och tillstånd. Se [Översikt över prestandaövervakning](https://help.tableau.com/current/server/sv-se/perf_monitor.htm) för mer information om dessa verktyg.

**Ansvarsfriskrivning:** Det här ämnet innehåller information om produkter från tredje part och allmänheten. Observera att även om vi gör allt för att hålla referenser till innehåll från tredje part och allmänheten korrekta, kan informationen vi tillhandahåller här ändras utan föregående meddelande. Se dokumentationen för varje produkt som refereras här för den senaste informationen. Se [Support levels for IT and developer tools](https://www.tableau.com/sv-se/support-levels-it-and-developer-tools) (Supportnivåer för IT och utvecklarverktyg) för att läsa mer om verktyg som stöds av allmänheten.

- [TabJolt](https://github.com/tableau/tabjolt). Ett verktyg som testar belastning och prestanda och som kan användas för att förstå hur Tableau Server skalas med dina arbetsbelastningar, i din miljö och för att informera om dina behov av skalbarhet och kapacitet. Här följer några viktiga användningsfall där du skulle kunna använda TabJolt:
    
    - Att upprätta en baslinje för serverprestandan och testdriftsättningar innan de skickas till produktionsmiljöer.
    - För att hjälpa dig förstå hur den nya servern skalas i din miljö med en ny Tableau Server, och då specifikt till din maskinvara och arbetsbelastning.
    - Innan du uppgraderar för att förstå hur den nya versionen kommer att skalas i din miljö.
    - För att hitta den bästa konfigurationen av serverdriftsättningar, givet din maskinvara, arbetsböcker och miljöer.
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer). Ett verktyg som kan återproducera loggbaserad verklig användartrafik från en Tableau Server mot e annan valfri server eller konfiguration. Den återproducerar Tableau Server-sessioner med en eller flera användare. Här följer några sätt som Replay kan användas på:
    
    - Återproducera specifika Tableau Server-sessioner och filtrera sessionen baserat på starttid eller RequestID.
    - Använd den för att simulera belastningsförhållanden som låter dig testa hur du kan skala och balansera dina Tableau Server-installationer.
    - Utför regressionstester genom att köra och jämföra användarscenarier från slutpunkt till slutpunkt för Tableau Server-uppgraderingar.
    - Registrera och rapportera HTTP-undantag som inträffar i en session med en användare.
    - Återproducera ett fel som låter dig felsöka och verifiera att det är åtgärdat.
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout). Ett undersökningsverktyg som registrerar prestandamätvärden över alla arbetsböcker på både Tableau Desktop och Tableau Server Här följer några sätt som Scout kan användas:
    
    - Hitta långsamma arbetsböcker på servern.
    - Validera prestandaförbättringar eller -regressioner efter att serverkonfigurationer eller topologiförändringar har utförts.
    - Verifiera att arbetsböcker och instrumentpaneler laddas korrekt efter uppgradering till en ny Tableau Server.
    - Verifiera att arbetsböcker fortfarande fungerar korrekt efter ändringar i datakällan.
- [TabMon](https://github.com/tableau/TabMon). Ett övervakningsverktyg som använder prestandaräknaren i Windows och Java Management Extensions för att registrera prestandadata om Tableau Server till en PostGreSQL-databas.
- [Microsoft System Center](https://www.microsoft.com/en-us/cloud-platform/system-center-2012-r2). En uppsättning serverhanteringsprodukter för övervakning, konfiguration, automatisering och mer.
- [Sitescope](https://software.microfocus.com/en-us/products/sitescope-application-monitoring/overview). Ett agentlöst övervakningsverktyg för applikationsprogramvara.
- [Zabbix](http://www.zabbix.com/). Ett övervakningsverktyg i realtid med öppen källkod.
- [Splunk](http://www.splunk.com/). Ett verktyg för att övervaka och analysera maskindata, inklusive loggar.
- [Graylog](https://www.graylog.org/). Ett logghanteringsverktyg med öppen källkod.