---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 803fdfab99ef97120ed9bb16a75a82ed6257aa8c2118ca2847e0220b944ec283
title: Referentie ATRDiag.exe-opdrachtregel
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a604cc639d31f8c47c0e58105e4adb2cf58cd10a5c8fc9375f50b6b069a2458d
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Referentie ATRDiag.exe-opdrachtregel

U kunt het opdrachtregelprogramma ATRDiag gebruiken om licentieproblemen met betrekking tot de licentiebeheer op basis van inloggen en autorisatie-to-run (ATR)-functies.

## Overzicht

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-container -serverDataPath {path}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**Opmerking:** Alle ATRDiag-opties zijn hoofdlettergevoelig.

## Opties

`-dumpATR`

Geef een geldige authorization-to-run (ATR) weer op de opdrachtprompt (indien aanwezig). Gebruik `-version/-product/-subProduct/-version` om te controleren welke ATR wordt gedumpt als er meer dan één geldig is.

`-showAll`

Inventariseer de inhoud van het register om te zien welke ATR's beschikbaar zijn (waarvan sommige mogelijk niet geldig zijn).

`-showVerbose`

Inventariseer de inhoud van het register en gebruik `-version/-product/-subProduct/-version` om per product aan te bieden.

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

Standaard ingesteld op Tableau Desktop. Moet Tableau Server opgeven om Server-ATR weer te geven.

Bijvoorbeeld: `atrdiag -product "Tableau Server"`

![Opdrachtpromptvenster met kenmerkdetails.](/tableau/next/nl-nl/server-linux/nl-nl/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

Standaard ingesteld op 'Professional.

`-container`

Containermodus, alleen voor Tableau Server. Moet `-product "Tableau Server"` specificeren.

`-serverDataPath`

De locatie van Server-data in de containermodus. Standaard ingesteld op `"/var/opt/tableau/tableau_server/"`.

`-version {version}`

Geen standaard; een geldige waarde voor dit veld is 'Tableau 2021.1'.

`-setVersion {version}`

Behoud een standaardwaarde voor -version.

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

Geef ATR-logboekinformatie weer.

`-status`

Geef de status van de ATR-functie op (ingeschakeld of uitgeschakeld), de licentieserver en dump de ATR.

`-deleteAllATRs`

Verwijder alle ATR's die op de machine aanwezig zijn.

`-deleteInvalidATRs`

Verwijder alle ongeldige ATR's.

`-deleteATR {atrIdToDelete}`

Verwijder een ATR per ID.

`-enableATRFeature`

Schakel de ATR-functie in. Moet als beheerder worden uitgevoerd. Alleen voor gebruik op Tableau Desktop.

`-disableATRFeature`

Schakel de ATR-functie uit. Moet als beheerder worden uitgevoerd. Alleen voor gebruik op Tableau Desktop.

`-enableLBLMFeature`

Schakel licentiebeheer op basis van inloggen in (LBLM). Moet als beheerder worden uitgevoerd.

`-disableLBLMFeature`

Schakel licentiebeheer op basis van inloggen uit (LBLM). Moet als beheerder worden uitgevoerd.

`-requireLBLMFeature`

Stel de licentiebeheer op basis van inloggen (LBLM)-functie in op vereist. Moet als beheerder worden uitgevoerd.

`-setDuration {seconds}`

Stel `ATRRequestedDurationSeconds` in op seconden. Moet als beheerder worden uitgevoerd.

## Algemene opties

`-h, --help`

Optioneel.

Toon de opdracht help.