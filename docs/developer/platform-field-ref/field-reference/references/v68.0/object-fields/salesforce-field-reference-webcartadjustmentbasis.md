---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cbab5439b139ce5330a8f87f9348d4e8f747cee7fc1efcae22ae5c5123091fd
title: WebCartAdjustmentBasis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webcartadjustmentbasis.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webcartadjustmentbasis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a00ddc981c0257e27afcd6edbd0b2c9230b84a79eeaac7c279828bf07c02782
products:
  - Salesforce Platform
---

# WebCartAdjustmentBasis

Coupons that trigger promotions for the cart. When a customer tries to add a coupon to the cart, the store looks for promotions associated with the coupon. If a promotion results in a price adjustment, a WebCartAdjusmentBasis record is created. This object is available in API version 54.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebCartAdjustmentBasis](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webcartadjustmentbasis.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AdjustmentBasisDetail`|Adjustment Basis Detail|string| |255| | |
|`AdjustmentBasisReferenceId`|Coupon ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Cart Adjustment Basis ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Cart Adjustment Basis Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`WebCartId`|Cart ID|reference| |18| | |

