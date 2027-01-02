---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adc54dfeb2d6f8fb897e8b64911c5417677e93ff46deb0708077fe79753dea23
title: DatacloudOwnedEntity
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-datacloudownedentity.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-datacloudownedentity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57198724aa23781ff6b2799b21d91bdf678c1e875073f07708267b3496127893
products:
  - Salesforce Platform
---

# DatacloudOwnedEntity

Represents fields in the DatacloudOwnedEntity object. The DatacloudOwnedEntity object tracks user-purchased records. This object is available in API version 30.0 or later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DatacloudOwnedEntity](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datacloudownedentity.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DataDotComKey`|Data.com key|string| |25| | |
|`DatacloudEntityType`|Data.com Object Type|picklist| |255| | |
|`Id`|Data.com Owned Entity ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Description|string| |255| | |
|`PurchaseType`|Data.com Purchase Type|picklist| |255| | |
|`PurchaseUsageId`|Data.com Usage ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserId`|User ID|reference| |18| | |

