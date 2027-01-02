---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ebc4e8d5d3526571062d02bf113349c459a37113f508e8fab7942cdc796558a
title: Kommandoradsreferensen ATRDiag.exe
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b77eefa32594c55cd86a6599f4759dce26aa4a4c0a5b221b8e48504e0afc77fd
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

![Ett kommandotolkfönster med attributinformation.](/tableau/next/sv-se/server-linux/sv-se/Img/atrdiag_product_tableau_server.png)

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