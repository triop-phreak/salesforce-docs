---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd789df878fe0da654b4c068618a9102f8b075420471b0057f4ac5769e49df67
title: LoyaltyPartnerProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loyaltypartnerproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loyaltypartnerproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d840565a652762cf0b766290a3ca03c9a7df5c0a083481b02533386c11fec06
products:
  - Salesforce Platform
---

# LoyaltyPartnerProduct

Represents products and product categories offered by loyalty partners. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoyaltyPartnerProduct in the *Loyalty Management Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loyalty Partner Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoyaltyPartnerId`|Loyalty Program Partner ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`PartnerCategoryDerivedFieldId`|Category ID|reference| |18| | |
|`PartnerProductCost`|Partner's Product Cost|currency| | |18|2|
|`ProductDerivedFieldId`|Product ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoyaltyPartnerProductHistory

History for tracked fields of LoyaltyPartnerProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loyalty Partner Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoyaltyPartnerProductId`|Loyalty Partner Product ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

