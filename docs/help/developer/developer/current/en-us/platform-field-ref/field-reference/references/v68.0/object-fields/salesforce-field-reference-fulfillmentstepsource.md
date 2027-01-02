---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcf6eba6b6f767165f884158a29bd2713330667bedcefc955b43ce460eea49d8
title: FulfillmentStepSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstepsource.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstepsource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 048317eb84e791a43c3df2962b5e322448acdf9c096dfa12d772e59e6c853a4e
products:
  - Salesforce Platform
---

# FulfillmentStepSource

Represents a link between a fulfillment step and the corresponding order lines. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStepSource in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Fulfillment Step Source ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SourceIdentifier`|Source Identifier|string| |18| | |
|`SourceLineItemId`|SourceLineItem ID|reference| |18| | |
|`StepId`|Fulfillment Step ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VersionGroupIdentifier`|Version Group Identifier|string| |18| | |

