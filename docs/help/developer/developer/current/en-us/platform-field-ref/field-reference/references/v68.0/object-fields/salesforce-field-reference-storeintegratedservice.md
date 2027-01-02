---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4af1e7562999208b66fd7ad5ecdb464ed0bab5cbb00bb6eacc447071cb281117
title: StoreIntegratedService
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-storeintegratedservice.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-storeintegratedservice.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dd764ae4bbcb7d8f5744c2361c9e6f92516c01422617c34f04b4e9e59b2ab6a
products:
  - Salesforce Platform
---

# StoreIntegratedService

Represents an association between an integration and a store. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [StoreIntegratedService](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_storeintegratedservice.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Store Integrated Service ID|id| |18| | |
|`Integration`|Integration ID|picklist| |255| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ServiceProviderType`|Service Provider Type|picklist| |255| | |
|`StoreId`|Store ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

