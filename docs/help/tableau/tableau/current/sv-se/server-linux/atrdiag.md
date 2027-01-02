---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 287464503f0f5eff93b88ed59c07d397f0f74b1fa980ac881bfb231cefa65f4d
title: Kommandoradsreferensen ATRDiag.exe
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47f714357af1283e982ef353317e07c75765bfe2519e2388e1abea92f7e2b8e1
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[Hoppa till huvudinnehåll](#main-content)

# Kommandoradsreferensen ATRDiag.exe

Du kan använda kommandoradsverktyget ATRDiag för att hantera licensieringsproblem relaterade till inloggningsbaserad licenshantering ATR-funktioner (auktorisering att köra).

## Synopsis

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**Obs!** Alla ATRDiag-alternativ är skiftlägesokänsliga.

## Alternativ

`-dumpATR`

Visa en giltig ATR (auktorisering att köra) i kommandotolken (i förekommande fall). Använd `-version/-product/-subProduct/-version` för att styra vilken ATR som dumpas om det finns mer än en giltig.

`-showAll`

Lista innehållet i registret för att se tillgängliga ATR:er. (Där vissa kanske inte är giltiga).

`-showVerbose`

Lista innehållet i registret och använd `-version/-product/-subProduct/-version` för att ge per-product.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

Standardvärdet är Tableau Desktop. Måste ange Tableau Server för att visa server-ATR.

Exempel: `atrdiag -product "Tableau Server"`

![Ett kommandotolkfönster med attributinformation.](/tableau/current/sv-se/server-linux/sv-se/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

Standardvärdet är Professional.

`-container`

Container-läge, endast för Tableau Server. Måste ange `-product "Tableau Server"`.

`-serverDataPath`

Platsen för serverdata under container-läge. Standardvärdet är `"/var/opt/tableau/tableau_server/"`.

`-version {version}`

Inget standardvärde, ett giltigt värde är Tableau 2021.1.

`-setVersion {version}`

Spara ett standardvärde för -version.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

Visa ATR-logginformation.

`-status`

Ange ATR-funktionsstatus (aktiverad eller inaktiverad), licensserver och dumpa ATR.

`-deleteAllATRs`

Ta bort alla ATR som förekommer på datorn.

`-deleteInvalidATRs`

Ta bort alla ogiltiga ATR.

`-deleteATR {atrIdToDelete}`

Ta bort en ATR efter ID.

`-enableATRFeature`

Aktivera ATR-funktionen. Måste köras som administratör. Enbart för användning med Tableau Desktop.

`-disableATRFeature`

Inaktivera ATR-funktionen. Måste köras som administratör. Enbart för användning med Tableau Desktop.

`-enableLBLMFeature`

Aktivera inloggningsbaserad licenshantering (LBLM). Måste köras som administratör.

`-disableLBLMFeature`

Inaktivera inloggningsbaserad licenshantering (LBLM). Måste köras som administratör.

`-requireLBLMFeature`

Ange inloggningsbaserad licenshantering\-funktionen (LBLM) som nödvändig. Måste köras som administratör.

`-setDuration {seconds}`

Ange `ATRRequestedDurationSeconds` till sekunder. Måste köras som administratör.

## Globala alternativ

`-h, --help`

Valfritt.

Visa hjälp för kommandot.