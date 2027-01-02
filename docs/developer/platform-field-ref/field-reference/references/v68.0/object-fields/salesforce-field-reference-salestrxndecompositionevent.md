---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f60ea3351077122a28fc02d97265176d828134dfc34905a2d7f0296131190c04
title: SalesTrxnDecompositionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salestrxndecompositionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salestrxndecompositionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57d8a10e4fdb9d0d7e2074216312e4faeba33e1751025b0c0bd4489b5ea78fd8
products:
  - Salesforce Platform
---

# SalesTrxnDecompositionEvent

Notifies when the decomposition process status changes. This object is available in API version 66.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see SalesTrxnDecompositionEvent in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorCode`|Error Code|string| |80| | |
|`EventUuid`|Event UUID|string| |36| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`SalesTransactionIdentifier`|Sales Transaction ID|string| |18| | |
|`Status`|Status|string| |80| | |

