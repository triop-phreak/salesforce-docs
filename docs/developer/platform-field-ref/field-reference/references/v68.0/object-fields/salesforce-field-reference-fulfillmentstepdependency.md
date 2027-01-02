---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30ac7acc966183a2a0e754842bb52f30803c9a0651499cae234dfe0b06571d97
title: FulfillmentStepDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstepdependency.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstepdependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b48f2467414a2c7c5d2fe679e42015aaa23af780d52c57f82ba03df6a7994601
products:
  - Salesforce Platform
---

# FulfillmentStepDependency

Represents a dependency between tasks by defining the order between a task and one that depends on it. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStepDependency in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DependencyDefinitionId`|Fulfillment Step Dependency Def ID|reference| |18| | |
|`DependentStepId`|Fulfillment Step ID|reference| |18| | |
|`DependsOnStepId`|Fulfillment Step ID|reference| |18| | |
|`Id`|Fulfillment Step Dependency ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

