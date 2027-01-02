---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e7b7a00e8f945046b6cf1b98fd013e34c585dd63af69e92e874b5107b603c20
title: FulfillmentStepDependencyDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentstepdependencydef.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentstepdependencydef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c16dcedfce8abca08a3e1e32f8b904c37dea75e24c6569d4585190765bfc3ae
products:
  - Salesforce Platform
---

# FulfillmentStepDependencyDef

Represents a dependency that must be created between two fulfillment step records. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentStepDependencyDef in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`CustomScope`|Custom Scope|string| |80| | |
|`DependencyScope`|Dependency Scope|picklist| |255| | |
|`DependsOnStepDefinitionId`|Fulfillment Step Definition ID|reference| |18| | |
|`FulfillmentStepDefinitionId`|Fulfillment Step Definition ID|reference| |18| | |
|`Id`|Fulfillment Step Dependency Def ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FulfillmentStepDependencyDefHistory

History for tracked fields of FulfillmentStepDependencyDef.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentStepDependencyDefId`|Fulfillment Step Dependency Def ID|reference| |18| | |
|`Id`|Fulfillment Step Dependency Definition History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

