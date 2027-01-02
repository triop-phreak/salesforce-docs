---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3da77c9cf2d6c883f8f5fc54bce0f812fabd4de76f9412d49eef377c1835e3dc
title: ObjectDataImportReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-objectdataimportreference.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-objectdataimportreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8217e748c11e2d871ca456a634485a1fc0ad3fe9c2e0b38da3c3de3450244edd
products:
  - Salesforce Platform
---

# ObjectDataImportReference

Represents the relationships to the associated reference objects showing the source from which the data is imported. This object is available in API version 57.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ObjectDataImportReference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_objectdataimportreference.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Object Data Import Reference ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ObjectDataImportId`|Object Data Import ID|reference| |18| | |
|`ObjectDataImportReferenceNumber`|Name|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

