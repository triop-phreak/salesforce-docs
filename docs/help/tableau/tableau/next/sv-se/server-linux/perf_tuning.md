---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15d481281dce05931eee9ae99a16f20fd8e221397d0692466dc4046d95eb880d
title: Prestandajustering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ef44ecbdd5381c1d44e1be92c81ed00799b9c93d4e2cc9a9ad576a048ac05d5
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Prestandajustering

Det här avsnittet beskriver hur du använder prestandadata som samlas in för att identifiera sätt att förbättra prestandan för Tableau Server. Eftersom inga två servermiljöer är helt identiska kan vi inte tillhandahålla exakta och snabba regler för att justera serverns prestanda. Du kan dock dra slutsatser om prestanda från mönster i de data som samlas in.

Finns det till exempel återkommande toppar? Motsvarar något av mönstren som du ser i de administrativa vyerna liknande mönster i ett övervakningsverktyg? Att observera mönster som dessa kan vägleda dig i tester och inkrementella justeringar.

De flesta prestandajusteringar som utförs på Tableau Server koncentreras till dessa allmänna tillvägagångssätt:

- **[Optimera för användartrafik](https://help.tableau.com/v0.0/server-linux/sv-se/perf_optimize_user_traffic.htm):** Detta finjusterar servern till att snabbt svara på användarförfrågningar och visa vyer.
- **[Optimera för extrakt](https://help.tableau.com/v0.0/server-linux/sv-se/perf_optimize_extracts.htm):** Detta finjusterar servern till att uppdatera extrakt för publicerade datakällor. Du kanske vill optimera för extraktuppdateringar om organisationen har stora mängder data och dessa data behöver vara så uppdaterade som möjligt.
- **[Optimera för extraktfrågeintensiva miljöer](https://help.tableau.com/v0.0/server-linux/sv-se/perf_tuning_long_queries_for_extracts.htm):** Detta är en specialiserad serverkonfiguration som optimerar för frågeprestanda i arbetsböcker som använder extrakt som sin datakälla.

Att återge vyer och uppdatera extrakt genererar mest belastning på servern. Du bör därför optimera för den uppgift som organisationen är mest intresserad av.

Som bästa praxis bör du optimera arbetsböckerna för prestanda. Se [Optimera arbetsboksprestanda](https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm) för mer information och resurser om hur du optimerar arbetsböcker.

## Andra artiklar i det här avsnittet