---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6b57ccdb78d266d48f2c3f7fced67a5896cc38274deb5723b05811d2e40a9e7
title: Problemen met WDC oplossen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/current/server/nl-nl/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3691470bd791d54c9f98cfead9148ae94a2529e4988c3c0bbafaa82ddffbedf
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met WDC oplossen

Web Data Connectors (WDC's) zijn webpagina's die een dataverbinding bieden die toegankelijk is via HTTP voor databronnen die nog geen connector in Tableau hebben. In dit onderwerp worden mogelijke problemen besproken die u met WDC's kunt tegenkomen.

## WDC-extractvernieuwing mislukt met de fout 'Renderproces beëindigd - renderproces gecrasht (exitcode=-2147483645)'

Wij raden u aan een Uitvoeren als service-account te gebruiken dat zich niet in een beheerdersgroep bevindt voor de computer waarop Tableau Server wordt uitgevoerd. Dit is een best practice om veiligheidsredenen, maar het kan ook gevolgen hebben voor verbindingsproblemen met databronnen en WDC's. Het specifieke probleem met mislukte WDC-extractvernieuwingen is een bepaald type verbindingsprobleem dat kan optreden als uw Uitvoeren als service-account lid is van een beheerdersgroep op de Tableau Server-computer. U kunt dit probleem oplossen door het Uitvoeren als service-account bij te werken, zodat het geen beheerdersmachtigingen meer heeft op de computer.

Zie de [Tableau-knowledgebase](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=nl-nl) voor meer informatie over dit probleem.

Zie [Het ‘Uitvoeren als service’-account maken](https://help.tableau.com/current/server/nl-nl/runas_acct.htm#best) voor informatie over best practices bij het maken of bijwerken van het Uitvoeren als service-account.