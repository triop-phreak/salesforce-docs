---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4cf4ba717388a6c621492c54646ec6d11bf4f579c24c496b0b528b0fb9f1fafe
title: Problemen oplossen met waarschuwingen over schijfgebruik van tabellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25e0ee31a01cb17eb84c2c0dfeee216c49985997cfaf9383d6ddd5db4b17aa65
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Problemen oplossen met waarschuwingen over schijfgebruik van tabellen

In zeldzame gevallen kan het voorkomen dat u een waarschuwing over gebruik van schijfruimte in de opdrachtregel ziet nadat u de opdracht `rmtadmin status` hebt uitgevoerd:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Er wordt een bericht weergegeven wanneer de schijfruimte de drempelwaarde voor waarschuwingen van 4 GB bereikt of overschrijdt.

Normaal gesproken ruimt de database onnodige tabellen automatisch op. Maar als deze waarschuwing wordt weergegeven, kunt u de volgende stappen uitvoeren om de tabellen handmatig op te schonen:

1. Stop RMT Server:
    
    rmtadmin stop
2. Start de databaseservice:
    
    rmtadmin start --db
3. Schoon de overbodige tabellen op:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Start RMT Server:
    
    rmtadmin start

## Wie kan dit doen?

U moet zijn en een Resource Monitoring Tool\-beheerder om de benodigde opdrachten uit te voeren.