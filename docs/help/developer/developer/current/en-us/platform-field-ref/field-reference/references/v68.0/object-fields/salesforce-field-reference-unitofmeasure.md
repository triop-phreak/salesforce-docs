---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2dcb76cacf2fcafc22f2cc9563133eae1687022389ade31b059619b9692505df
title: UnitOfMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-unitofmeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-unitofmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd62fa3806d148484b8a4a57c9e89ca262ddd4e826003dd3f1e52419a76d3964
products:
  - Salesforce Platform
---

# UnitOfMeasure

Defines the units and systems of units used to express and account for quantities. This object is available in API version 61.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [UnitOfMeasure](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_unitofmeasure.htm) in the *Agentforce Health Developer Guide*, *Agentforce Life Sciences Developer Guide*, *Object Reference for the Salesforce Platform*, *Outcome Management Guide*, and *Usage Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ConversionFactor`|Conversion Factor|double| | |18|6|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`Id`|Unit of Measure ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RoundingMethod`|Rounding Method|picklist| |255| | |
|`Scale`|Scale|int|9| | | |
|`Sequence`|Sequence|int|9| | | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |40| | |
|`UnitCode`|Unit Code|string| |255| | |
|`UnitOfMeasureClassId`|Unit of Measure Class ID|reference| |18| | |

## UnitOfMeasureShare

Sharing for UnitOfMeasure.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

