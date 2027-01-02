---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c6b2eaaad78d4453bfb6b023b09288f454c4290af53841a7a9a0913016698d8
title: SalesStoreCatalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-salesstorecatalog.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-salesstorecatalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61e17b54c828ad2459c81799360e7861bb28f575e16d6ab702029a09e7e713b7
products:
  - Salesforce Platform
---

# SalesStoreCatalog

Represents the catalog associated with a store. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SalesStoreCatalog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_salesstorecatalog.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Sales Store Catalog ID|id| |18| | |
|`ImplementorType`|Implementor Type|string| |255| | |
|`ProductCatalogId`|Catalog ID|reference| |18| | |
|`SalesStoreId`|Sales Store ID|reference| |18| | |

