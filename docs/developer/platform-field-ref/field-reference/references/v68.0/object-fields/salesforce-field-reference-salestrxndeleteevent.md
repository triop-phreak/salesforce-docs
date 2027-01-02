---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 080a4343aa7166185fab426442e1324a8e67832599a3e8f8de87d862dc34f106
title: SalesTrxnDeleteEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salestrxndeleteevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salestrxndeleteevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f879c0de4c668215a2415bfd2610eb42ef2fca4967a805f0b6e5108925975b9a
products:
  - Salesforce Platform
---

# SalesTrxnDeleteEvent

Represents the platform event that triggers the deletion of sales transaction fulfillment request records when the corresponding reference records are deleted. This object is available in API version 64.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SalesTrxnDeleteEvent in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReferenceObjectIdentifier`|Reference Object Identifier|string| |20| | |
|`ReplayId`|Replay ID|string| |1000| | |

