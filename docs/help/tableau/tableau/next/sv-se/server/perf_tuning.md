---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9127095e4a04849aafd7a07d6aa63a0ec7a9047c7a20608d0742ef182841770
title: Prestandajustering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/perf_tuning.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d662928be792bb1ea08549ff92f72f0bef64c27e580121e36185b1c82adc1d01
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Prestandajustering

Det här avsnittet beskriver hur du använder prestandadata som samlas in för att identifiera sätt att förbättra prestandan för Tableau Server. Eftersom inga två servermiljöer är helt identiska kan vi inte tillhandahålla exakta och snabba regler för att justera serverns prestanda. Du kan dock dra slutsatser om prestanda från mönster i de data som samlas in.

Finns det till exempel återkommande toppar? Motsvarar något av mönstren som du ser i de administrativa vyerna liknande mönster i Prestandaövervakaren i Windows? Att observera mönster som dessa kan vägleda dig i tester och inkrementella justeringar.

De flesta prestandajusteringar som utförs på Tableau Server koncentreras till dessa allmänna tillvägagångssätt:

- **[Optimera för användartrafik](https://help.tableau.com/v0.0/server/sv-se/perf_optimize_user_traffic.htm):** Detta finjusterar servern till att snabbt svara på användarförfrågningar och visa vyer.
- **[Optimera för extrakt](https://help.tableau.com/v0.0/server/sv-se/perf_optimize_extracts.htm):** Detta finjusterar servern till att uppdatera extrakt för publicerade datakällor. Du kanske vill optimera för extraktuppdateringar om organisationen har stora mängder data och dessa data behöver vara så uppdaterade som möjligt.
- **[Optimera för extraktfrågeintensiva miljöer](https://help.tableau.com/v0.0/server/sv-se/perf_tuning_long_queries_for_extracts.htm):** Detta är en specialiserad serverkonfiguration som optimerar för frågeprestanda i arbetsböcker som använder extrakt som sin datakälla.

Att återge vyer och uppdatera extrakt genererar mest belastning på servern. Du bör därför optimera för den uppgift som organisationen är mest intresserad av.

Som bästa praxis bör du optimera arbetsböckerna för prestanda. Se [Optimera arbetsboksprestanda](https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm) för mer information och resurser om hur du optimerar arbetsböcker.

## Andra artiklar i det här avsnittet