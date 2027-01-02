---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da2aea8e284d2e287ba9c157eace7372912833d5f766d034067fec4857a13ffa
title: Problemen met WDC oplossen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f57921e5b9757577cd3d41dfcb7963c0b41fad76a6bc5bd238456a3fc079882
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen met WDC oplossen

Web Data Connectors (WDC's) zijn webpagina's die een dataverbinding bieden die toegankelijk is via HTTP voor databronnen die nog geen connector in Tableau hebben. In dit onderwerp worden mogelijke problemen besproken die u met WDC's kunt tegenkomen.

## WDC-extractvernieuwing mislukt met de fout 'Renderproces beëindigd - renderproces gecrasht (exitcode=-2147483645)'

Wij raden u aan een Uitvoeren als service-account te gebruiken dat zich niet in een beheerdersgroep bevindt voor de computer waarop Tableau Server wordt uitgevoerd. Dit is een best practice om veiligheidsredenen, maar het kan ook gevolgen hebben voor verbindingsproblemen met databronnen en WDC's. Het specifieke probleem met mislukte WDC-extractvernieuwingen is een bepaald type verbindingsprobleem dat kan optreden als uw Uitvoeren als service-account lid is van een beheerdersgroep op de Tableau Server-computer. U kunt dit probleem oplossen door het Uitvoeren als service-account bij te werken, zodat het geen beheerdersmachtigingen meer heeft op de computer.

Zie de [Tableau-knowledgebase](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=nl-nl) voor meer informatie over dit probleem.

Zie [Het ‘Uitvoeren als service’-account maken](https://help.tableau.com/v0.0/server/nl-nl/runas_acct.htm#best) voor informatie over best practices bij het maken of bijwerken van het Uitvoeren als service-account.