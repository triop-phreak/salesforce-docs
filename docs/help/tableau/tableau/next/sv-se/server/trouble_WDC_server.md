---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a039f6e4081768ce23dd5fa957305442324ee6885c12500a0aeb22102686007b
title: Felsök WDC-problem
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a103735ad7a0b9649b67a92ebee6c9ccbd1729766b0b42089045e62859d9dea
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök WDC-problem

Webbdatakopplingar (WDC) är webbsidor som tillhandahåller en dataanslutning via HTTP för datakällor som inte redan har en koppling i Tableau. Det här avsnittet ser över potentiella problem som du kan stöta på med WDC.

## WDC-extraktuppdateringen kunde inte utföras med felet ”Render process terminated - render process crashed (exit code=-2147483645)” (Återgivningsprocess avslutad – återgivningsprocessen kraschade (utgångskod = -2147483645))

Vi rekommenderar att du använder ett Kör som tjänst-konto som inte finns i någon administratörsgrupp för datorn som Tableau Server körs på. Detta är en bästa praxis av säkerhetsskäl. Det kan dock även ha inverkan på anslutningsproblem med datakällor och webbdatakopplingar. Det specifika problemet med WDC-extraktuppdateringar som inte utförs är en typ av anslutningsproblem som kan uppstå om kör som tjänst-konto är medlem i en administratörsgrupp på datorn som kör Tableau Server. Uppdatera kör som tjänst-kontot så att det inte har några administratörsbehörigheter på datorn, för att lösa problemet .

Se [Tableaus kunskapsbas](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=sv-se) för mer information om det här problemet.

Se [Skapa Kör som servicekonto](https://help.tableau.com/v0.0/server/sv-se/runas_acct.htm#best) för mer information om bästa praxis när du skapar eller uppdaterar kör som tjänst-kontot.