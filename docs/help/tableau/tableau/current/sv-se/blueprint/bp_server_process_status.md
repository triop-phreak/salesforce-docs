---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7dea1036ae9cc55493c59dd9dd57fa0545782390d516a837a9aac78da3c18f3
title: Processtatus i Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c67cc96ac0d4e483e3663464929c079f249cc99c5767ca1b487d841d2e2120f
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Hoppa till huvudinnehåll](#main-content)

# Processtatus i Tableau Server

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Obs! Detta ämne gäller enbart Tableau Server.

När Tableau Server fungerar korrekt visas de flesta processer som aktiva, upptagna eller passiva (lagringsplats). Följande lista visar möjliga processtillstånd:

- Aktiv – processen fungerar som den ska. Se Fillagring i [Felsöka serverprocesser](https://help.tableau.com/current/server/sv-se/service_status_troubleshoot.htm) för mer information om möjliga aktiva tillstånd.

- Upptagen – processen håller på att slutföra en aktivitet. Se Fillagring och Lagringsplats i [Felsöka serverprocesser](https://help.tableau.com/current/server/sv-se/service_status_troubleshoot.htm) för mer information.

- Passiv – lagringsplatsen befinner sig i passivt läge.

- Olicensierad – processen är olicensierad.

- Nere – processen ligger nere. Konsekvenserna av detta varierar beroende på processen i fråga.

- Status otillgänglig – Tableau Server kan inte fastställa processens status.

Om du vill se processernas status går du till [Tableau Servers statussida](https://help.tableau.com/current/server/sv-se/service_viewstatus.htm) eller [Tableau Services Managers statussida](https://help.tableau.com/current/server/sv-se/sign_in_tsm.htm). De här sidorna innehåller Tableau Server-processer tillsammans med länkar till dokumentation om felsökning om en process inte fungerar som förväntat. Om du hovrar med muspekaren över statusindikatorn för en process visar ett verktygstips nodnamnet och den port som processen körs på.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/sv-se/blueprint/sv-se/Img/bp_server_process_status_635x369.png)

Från och med version 2019.3 ger [Resource Monitoring Tool](https://help.tableau.com/current/server/sv-se/rmt-intro.htm), som licensieras som en del av [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm), en omfattande bild av Tableau Servers hälsotillstånd med hjälp av ett webbgränssnitt för alla dess funktioner, inklusive processtatus. Resource Monitoring Tool granskar Tableau Servers sida http://{TableauServerUrl}/admin/systeminfo.xml var 15:e sekund (som standard) för att kontrollera statusen. Om statusen är offline eller inte svarar inom 30 sekunder under tre på varandra följande pollningsintervall skapas en kritisk incident. Mer information finns i [Environment Down](https://help.tableau.com/current/server/sv-se/rmt-incidents-environment-down.htm).

Använd TSM REST API för att integrera med externa övervakningsverktyg för företag och få reda på [statusen](https://help.tableau.com/v0.0/api/tsm_api/sv-se/docs/tsm-reference.htm#status) för varje process.

REKOMMENDATIONER FÖR BÄSTA PRAXIS:

Om ett fel uppstår, gå igenom [Felsöka serverprocesser](https://help.tableau.com/current/server/sv-se/service_status_troubleshoot.htm) i onlinehjälpsystemet och ta en ögonblicksbild av loggen om du behöver kontakta Tableaus support för ytterligare hjälp.