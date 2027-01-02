---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fd715d078e4d6b622414be93ea1e7afbd3919bd0c116961052709dbc3c5e7f2
title: Fördröjningar för bakgrundsaktivitet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14f2ca9805bdd73df44438b370e09b38cd97faa6eecc96c7f86eac186b7ae92c
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Hoppa till huvudinnehåll](#main-content)

# Fördröjningar för bakgrundsaktivitet

**Obs!** Den här vyn är bara tillgänglig för serveradministratörer. Klicka på platsmenyn och välj **Hantera alla platser** för att komma åt servervyer för driftsättningar på flera platser. Information om hur du navigerar till administratörsvyer finns i [Administrativa vyer](https://help.tableau.com/current/server-linux/sv-se/adminview.htm) .

Vyn fördröjningar av bakgrundsaktiviteter visar fördröjningar för flödesuppgifter, extraktuppdateringsuppgifter och prenumerationsuppgifter, det vill säga tiden mellan deras schemalagda körningstid och när de faktiskt körs. Du kan använda vyn för att identifiera platser var du kan förbättra serverprestandan genom att distribuera uppgiftsscheman och optimera aktiviteter.

![Ett punktdiagram som visar väntetiden för extrakt och prenumerationer under fem dagar.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_background_task_delay.png)

Här är möjliga orsaker till förseningarna och sätt att minska dem:

- Många uppgifter har schemalagts samtidigt. I exempelvyn grupperas uppgifter med långa fördröjningar samtidigt varje dag, vilket skapar toppar i väntetiden. Observera att du kan ställa in filtret Tidslinje på en enda dag för att visa aktivitetsfördröjningar per timme och identifiera de timmar på dagen som har många schemalagda uppgifter samtidigt. En lösning på problemet kan vara att distribuera uppgifterna till lågbelastade timmar för att minska belastningen på servern.
- Det tar lång tid att köra vissa aktiviteter och förhindrar att andra aktiviteter körs. Det kan till exempel finnas ett extraktuppdateringsjobb som ansluter till en långsam datakälla eller som bearbetar en stor mängd data. Öppna den administrativa vyn Bakgrundsaktiviteter för extrakt för att identifiera vilka extraktuppdateringar som körs långsamt. Du kan sedan optimera extraktuppdateringsuppgiften genom att filtrera data, sammanställa data eller skapa flera datakällor för enskilda tabeller i en datakälla.
- Andra serverprocesser körs samtidigt och förbrukar serverresurser och bromsar prestandan. Övervaka serverprocessernas processor- och minnesanvändning för att se vilka processer som förbrukar flest resurser och justera sedan konfigurationen av processerna på servern.