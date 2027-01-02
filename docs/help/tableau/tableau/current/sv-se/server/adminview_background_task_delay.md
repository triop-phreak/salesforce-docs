---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 122890309ac33fa2ad8cd868c4616913f9fb96a5b1bf99d36ae6142e07326e58
title: Fördröjningar för bakgrundsaktivitet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server/sv-se/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bd33128e80c0661f3b2a3fb503d76ddda698c830421390edc74d5100601f833
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Hoppa till huvudinnehåll](#main-content)

# Fördröjningar för bakgrundsaktivitet

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/current/server/sv-se/adminview.htm) .

Vyn fördröjningar av bakgrundsaktiviteter visar fördröjningar för flödesuppgifter, extraktuppdateringsuppgifter och prenumerationsuppgifter, det vill säga tiden mellan deras schemalagda körningstid och när de faktiskt körs. Du kan använda vyn för att identifiera platser var du kan förbättra serverprestandan genom att distribuera uppgiftsscheman och optimera aktiviteter.

![Ett punktdiagram som visar väntetiden för extrakt och prenumerationer under fem dagar.](/tableau/current/sv-se/server/sv-se/Img/adminview_background_task_delay.png)

Här är möjliga orsaker till förseningarna och sätt att minska dem:

- Många uppgifter har schemalagts samtidigt. I exempelvyn grupperas uppgifter med långa fördröjningar samtidigt varje dag, vilket skapar toppar i väntetiden. Observera att du kan ställa in filtret Tidslinje på en enda dag för att visa aktivitetsfördröjningar per timme och identifiera de timmar på dagen som har många schemalagda uppgifter samtidigt. En lösning på problemet kan vara att distribuera uppgifterna till lågbelastade timmar för att minska belastningen på servern.
- Det tar lång tid att köra vissa aktiviteter och förhindrar att andra aktiviteter körs. Det kan till exempel finnas ett extraktuppdateringsjobb som ansluter till en långsam datakälla eller som bearbetar en stor mängd data. Öppna den administrativa vyn Bakgrundsaktiviteter för extrakt för att identifiera vilka extraktuppdateringar som körs långsamt. Du kan sedan optimera extraktuppdateringsuppgiften genom att filtrera data, sammanställa data eller skapa flera datakällor för enskilda tabeller i en datakälla.
- Andra serverprocesser körs samtidigt och förbrukar serverresurser och bromsar prestandan. Övervaka serverprocessernas processor- och minnesanvändning för att se vilka processer som förbrukar flest resurser och justera sedan konfigurationen av processerna på servern. Mer information om övervakningsprocesser finns i [Samla in data med Windows-prestandaövervakaren](https://help.tableau.com/current/server/sv-se/perf_collect_perfmon.htm). Mer information om hur du justerar serverprocesserna finns i [Prestandajustering](https://help.tableau.com/current/server/sv-se/perf_tuning.htm).