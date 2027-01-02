---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a08bd45bc398891c4a1ca65422a93eb1924382b70decac2964aa9a610e5412ba
title: CommerceEntitlementProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-commerceentitlementproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-commerceentitlementproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaba7e0bb119bee1583926ddcf1fee9df81f46186fa135e3dc90e9faa9df664c
products:
  - Salesforce Platform
---

# CommerceEntitlementProduct

Represents the entitlement policy for a product. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CommerceEntitlementProduct](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_commerceentitlementproduct.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Entitlement Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`PolicyId`|Entitlement Policy ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

