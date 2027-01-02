---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b794e0364a5e43945c81750ef9f6762f0ab32e1966ba44fafda5e6f466aa612c
title: ShippingRateArea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-shippingratearea.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-shippingratearea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09e5e98181cdc1af11544e3d24893ab9dd0cac6f87d89359811bacd74e06b8d2
products:
  - Salesforce Platform
---

# ShippingRateArea

A designated geographical area that’s available for shipping. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ShippingRateArea](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_shippingratearea.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Countries`|Countries|textarea| |2000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Shipping Rate Area ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Shipping Zone Name|string| |255| | |
|`Regions`|Regions|textarea| |8000| | |
|`ShippingRateGroupId`|Shipping Rate Group ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

