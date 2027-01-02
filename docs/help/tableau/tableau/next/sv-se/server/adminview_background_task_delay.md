---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52646842bbc6295369e2d9943f98d0e40f554bc65498af9318efa0b6dd59db5a
title: Fördröjningar för bakgrundsaktivitet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7580baac08a8ee18e3b5d4e960058302b634f853d6c665e296fcdfaf46d18b5a
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Hoppa till huvudinnehåll](#main-content)

# Fördröjningar för bakgrundsaktivitet

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/v0.0/server/sv-se/adminview.htm) .

Vyn fördröjningar av bakgrundsaktiviteter visar fördröjningar för flödesuppgifter, extraktuppdateringsuppgifter och prenumerationsuppgifter, det vill säga tiden mellan deras schemalagda körningstid och när de faktiskt körs. Du kan använda vyn för att identifiera platser var du kan förbättra serverprestandan genom att distribuera uppgiftsscheman och optimera aktiviteter.

![Ett punktdiagram som visar väntetiden för extrakt och prenumerationer under fem dagar.](/tableau/next/sv-se/server/sv-se/Img/adminview_background_task_delay.png)

Här är möjliga orsaker till förseningarna och sätt att minska dem:

- Många uppgifter har schemalagts samtidigt. I exempelvyn grupperas uppgifter med långa fördröjningar samtidigt varje dag, vilket skapar toppar i väntetiden. Observera att du kan ställa in filtret Tidslinje på en enda dag för att visa aktivitetsfördröjningar per timme och identifiera de timmar på dagen som har många schemalagda uppgifter samtidigt. En lösning på problemet kan vara att distribuera uppgifterna till lågbelastade timmar för att minska belastningen på servern.
- Det tar lång tid att köra vissa aktiviteter och förhindrar att andra aktiviteter körs. Det kan till exempel finnas ett extraktuppdateringsjobb som ansluter till en långsam datakälla eller som bearbetar en stor mängd data. Öppna den administrativa vyn Bakgrundsaktiviteter för extrakt för att identifiera vilka extraktuppdateringar som körs långsamt. Du kan sedan optimera extraktuppdateringsuppgiften genom att filtrera data, sammanställa data eller skapa flera datakällor för enskilda tabeller i en datakälla.
- Andra serverprocesser körs samtidigt och förbrukar serverresurser och bromsar prestandan. Övervaka serverprocessernas processor- och minnesanvändning för att se vilka processer som förbrukar flest resurser och justera sedan konfigurationen av processerna på servern. Mer information om övervakningsprocesser finns i [Samla in data med Windows-prestandaövervakaren](https://help.tableau.com/v0.0/server/sv-se/perf_collect_perfmon.htm). Mer information om hur du justerar serverprocesserna finns i [Prestandajustering](https://help.tableau.com/v0.0/server/sv-se/perf_tuning.htm).