---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a9f5b80ea16f07d969eb30fc83fdb965741330d3ef997bbb4d604bc0ee3506e
title: Referentie ATRDiag.exe-opdrachtregel
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/atrdiag.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76e07bb35306c57913a282b22ea4589afb1e95c53eaf26ba5d86d787dd43fac2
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

![Opdrachtpromptvenster met kenmerkdetails.](/tableau/current/nl-nl/server-linux/nl-nl/Img/atrdiag_product_tableau_server.png)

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