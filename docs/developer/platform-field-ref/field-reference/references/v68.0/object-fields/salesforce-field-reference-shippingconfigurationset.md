---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 977fe1b286a35179cca041209c8525dce4e066c6904618a9dfafd5565244b262
title: ShippingConfigurationSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shippingconfigurationset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shippingconfigurationset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f592afe7ae9c9f6949e901dc40e3ebf41a169d9b61a013eda0b27a2b9910e93
products:
  - Salesforce Platform
---

# ShippingConfigurationSet

Shipping configuration for a set of products in a store. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ShippingConfigurationSet](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingconfigurationset.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Shipping Configuration Set ID|id| |18| | |
|`IsDefault`|Is Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Shipping Profile Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ProcessTime`|Order Processing Time|int|9| | | |
|`ProcessTimeUnit`|Unit of Order Processing Time|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetRecordId`|Store ID|reference| |18| | |

## ShippingConfigurationSetShare

Sharing for ShippingConfigurationSet.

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

