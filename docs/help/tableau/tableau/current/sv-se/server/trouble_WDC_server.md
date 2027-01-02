---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c5c842667fcb9c511776d6fef109052e2eb261e15d5c5312c4f747424debd9a
title: Felsök WDC-problem
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/sv-se/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b011382a5875b9e19264c9f8ec52979d4f4a348a661090e1436a5e2de7dfe78
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök WDC-problem

Webbdatakopplingar (WDC) är webbsidor som tillhandahåller en dataanslutning via HTTP för datakällor som inte redan har en koppling i Tableau. Det här avsnittet ser över potentiella problem som du kan stöta på med WDC.

## WDC-extraktuppdateringen kunde inte utföras med felet ”Render process terminated - render process crashed (exit code=-2147483645)” (Återgivningsprocess avslutad – återgivningsprocessen kraschade (utgångskod = -2147483645))

Vi rekommenderar att du använder ett Kör som tjänst-konto som inte finns i någon administratörsgrupp för datorn som Tableau Server körs på. Detta är en bästa praxis av säkerhetsskäl. Det kan dock även ha inverkan på anslutningsproblem med datakällor och webbdatakopplingar. Det specifika problemet med WDC-extraktuppdateringar som inte utförs är en typ av anslutningsproblem som kan uppstå om kör som tjänst-konto är medlem i en administratörsgrupp på datorn som kör Tableau Server. Uppdatera kör som tjänst-kontot så att det inte har några administratörsbehörigheter på datorn, för att lösa problemet .

Se [Tableaus kunskapsbas](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=sv-se) för mer information om det här problemet.

Se [Skapa Kör som servicekonto](https://help.tableau.com/current/server/sv-se/runas_acct.htm#best) för mer information om bästa praxis när du skapar eller uppdaterar kör som tjänst-kontot.