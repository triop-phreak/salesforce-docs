---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa898958546c6fe42fd15a02cc3dd7cdf5a480f59e8b058ca772c6583a885311
title: ProviderProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-providerproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-providerproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dcc4df5a46d992708e4875934ca3cf4b20744e10f24e0a78f3b6de72bd7d494b
products:
  - Salesforce Platform
---

# ProviderProduct

Represents a provider's association with a specific product that the provider is authorized to offer or deliver.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProviderProduct in the *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Provider Product ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProviderId`|Healthcare Provider ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## ProviderProductHistory

History for tracked fields of ProviderProduct.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Provider Product History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ProviderProductId`|Provider Product ID|reference| |18| | |

