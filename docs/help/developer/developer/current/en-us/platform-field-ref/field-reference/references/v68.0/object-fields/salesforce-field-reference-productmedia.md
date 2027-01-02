---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5280dcf832a2e5c26c698918dc9bf538fc76f5114a6a64d35083f0b3a2b0ed17
title: ProductMedia
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productmedia.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productmedia.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3c192afb9d6213dc7309cc5e8b6249d5a595747626858709824cc441ee0df62
products:
  - Salesforce Platform
---

# ProductMedia

Represents the rich media, including images and attachments, that can be added to products.This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ProductMedia](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productmedia.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ElectronicMediaGroupId`|Electronic Media Group ID|reference| |18| | |
|`ElectronicMediaId`|ElectronicMedia ID|reference| |18| | |
|`Id`|Product Media ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Product Media Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`SortOrder`|Sort Order|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProductMediaHistory

History for tracked fields of ProductMedia.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Product Media History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProductMediaId`|Product Media ID|reference| |18| | |

