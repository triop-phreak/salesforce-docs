---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe31f29146a2227ef86eff333a7c5da20ee68af5723f09dfc9d11faf995a71f9
title: Gränser för serverprocesser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_process.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66269fc0541809fa4207c74a028261ad00743298fd0c48e1afe50e7df329bc76
description: Change server process instance limits using the service.max_procs configuration option.
---
[Hoppa till huvudinnehåll](#main-content)

# Gränser för serverprocesser

När du konfigurerar om processer för Tableau Server finns det en gräns för hur många ytterligare processinstanser du kan lägga till. Som standard är gränsen åtta. Om din dator har tillräckligt mycket RAM-minne och tillräckligt många processorkärnor kan du använda konfigurationsalternativet `service.max_procs` för att öka gränsen. För varje processinstans rekommenderar Tableau att datorn som kör processen har minst 1 GB RAM och minst 1 logisk processorkärna.

Så här ändrar du det högsta antalet tillåtna processer:

1. Skriv följande kommando, där `number` är det högsta antal processinstanser som du vill tillåta:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Exempel:
    
    `tsm configuration set -k service.max_procs -v 10`
2. Skriv sedan:
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).