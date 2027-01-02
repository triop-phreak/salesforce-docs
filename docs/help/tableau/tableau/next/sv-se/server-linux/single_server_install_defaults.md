---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d6cb37e04596045ceec1bbd31e0d2dae44b675f0c5e9373c3c2f807c71382d3
title: Standard för första nodinstallation
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc7468afcb5cab9eedd52f18f8d57c276e362469d12191bd6f496fcc273fe6f5
description: Understand the default process configuration for the initial Tableau Server node.
---
[Hoppa till huvudinnehåll](#main-content)

# Standard för första nodinstallation

Standard är att Tableau Server installationsprogrammet konfigurerar antalet processinstanser som Tableau Server kör baserat på den hårdvara som programmet detekterat. Standardkonfigurationen gäller för installationer med en server och den initiala servern för en installation med flera noder.

Du kan beräkna standardkonfigurationen baserat på följande regler för varje process, där ”antal kärnor” hänvisar till antalet fysiska processorer:

| Processnamn | Antal processer |
| --- | --- |
| VizQL-server | Lika med antalet kärnor dividerat med fyra, upp till maximalt fyra processinstanser. |
| Bakgrundsprocessor | Ställ in på två om inte antalet kärnor är färre än åtta. |
| Cacheserver | Ställ in på två om inte antalet kärnor är färre än åtta. |
| Dataserver | Ställ in på två om inte antalet kärnor är färre än åtta. |

För alla andra processtyper är antalet processinstanser satt till en, oavsett hårdvara.

Här är ett exempel på standardkonfiguration för en dator med 16 kärnor:

| Processnamn | Antal processer |
| --- | --- |
| VizQL-server | 4 |
| Programserver | 1 |
| Bakgrundsprocessor | 2 |
| Cacheserver | 2 |
| Dataserver | 2 |
| Fillagring | 1 |
| Datamotor | 1 |