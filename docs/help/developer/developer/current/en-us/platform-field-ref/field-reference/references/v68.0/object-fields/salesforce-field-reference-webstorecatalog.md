---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7c80e316b5776752d184c72a1a8cd5278f084ae0aab7432faeeaf0e2535a106
title: WebStoreCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-webstorecatalog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-webstorecatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e38d75e8e453d29a3b6b02e3f3512c6b375ba06b64b105688cf71239b9c532b7
products:
  - Salesforce Platform
---

# WebStoreCatalog

Represents the collection of products associated with a store. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [WebStoreCatalog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_webstorecatalog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Store Catalog ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Store Catalog Name|string| |255| | |
|`ProductCatalogId`|Catalog ID|reference| |18| | |
|`SalesStoreId`|Store ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## WebStoreCatalogHistory

History for tracked fields of WebStoreCatalog.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Store Catalog History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`WebStoreCatalogId`|Store Catalog ID|reference| |18| | |

