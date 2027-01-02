---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bbb1901b9d65784710429cf767bae614f7b4f660fd961e8ffa4fb292c4bc9d1
title: LocationTrustMeasure
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-locationtrustmeasure.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-locationtrustmeasure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcbd5f07a56261efe0be010ec5a5caa257f0e8aec4bd943dad5c9e57d02e1f8f
products:
  - Salesforce Platform
---

# LocationTrustMeasure

Represents the COVID safety protocols that your business follows. For example, enforcement of masks, social distancing, cleanliness, and capacity limits. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LocationTrustMeasure](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_locationtrustmeasure.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Description`|Description|string| |255| | |
|`IconUrl`|Icon URL|string| |255| | |
|`Id`|Location Trust Measure ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsVisibleInPublic`|Trust Measure Is Published|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LocationExternalReference`|Location External Reference|string| |255| | |
|`LocationId`|Location ID|reference| |18| | |
|`Name`|Location Trust Measure Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SortOrder`|Display Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |40| | |

## LocationTrustMeasureShare

Sharing for LocationTrustMeasure.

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

