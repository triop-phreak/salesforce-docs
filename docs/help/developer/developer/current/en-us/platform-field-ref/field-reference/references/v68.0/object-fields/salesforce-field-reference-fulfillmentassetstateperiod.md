---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 495f02f58d37617b1b3de25ede30b3885471f7c8706127dbc5e23326ca272e77
title: FulfillmentAssetStatePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-fulfillmentassetstateperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-fulfillmentassetstateperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ce023f20674090afa149c93f940cd2f597a1a87a8a886d2d79c17d381442c74
products:
  - Salesforce Platform
---

# FulfillmentAssetStatePeriod

Represents the period during which the fulfillment asset configuration is applicable. This object is available in API version 67.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see FulfillmentAssetStatePeriod in the *Dynamic Revenue Orchestrator Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndTime`|End Time|datetime| | | | |
|`FulfillmentAssetId`|Fulfillment Asset ID|reference| |18| | |
|`Id`|Fulfillment Asset State Period ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsSuperseded`|Is Superseded|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Quantity`|Quantity|double| | |18|0|
|`StartTime`|Start Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## FulfillmentAssetStatePeriodHistory

History for tracked fields of FulfillmentAssetStatePeriod.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`FulfillmentAssetStatePeriodId`|Fulfillment Asset State Period ID|reference| |18| | |
|`Id`|Fulfillment Asset State Period History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

