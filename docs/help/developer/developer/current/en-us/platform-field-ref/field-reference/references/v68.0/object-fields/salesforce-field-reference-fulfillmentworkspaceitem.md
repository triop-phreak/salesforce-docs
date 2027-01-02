---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d8f2a4cf006f7913f748a8fae064195a8c446c5400b7ca1d2c8b7a0fea7c3e6
title: FulfillmentWorkspaceItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentworkspaceitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentworkspaceitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 257c455590352e95c017892e29facb00bc03f6cad270f563337ae0a1e507cb34
products:
  - Salesforce Platform
---

# FulfillmentWorkspaceItem

Represents information about the attributes that are used in the definition for a fulfillment step group. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentWorkspaceItem in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FulfillmentStepDefinitionGroupId`|Fulfillment Step Definition Group ID|reference| |18| | |
|`FulfillmentWorkspaceId`|Fulfillment Workspace ID|reference| |18| | |
|`Id`|Fulfillment Workspace Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ShowOrder`|Show Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FulfillmentWorkspaceItemHistory

History for tracked fields of FulfillmentWorkspaceItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentWorkspaceItemId`|Fulfillment Workspace Item ID|reference| |18| | |
|`Id`|Fulfillment Workspace Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

