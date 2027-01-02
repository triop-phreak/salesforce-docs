---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 883054592ab4a0b05fed4506f1f700b5e179ec26454139f94e41cb50999e2fe2
title: SvcCatalogCategoryItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-svccatalogcategoryitem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-svccatalogcategoryitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80cc7f1418dbd80cb9d9e09011ea14591978c849bfc48d8683a46f0f8a06f396
products:
  - Salesforce Platform
---

# SvcCatalogCategoryItem

Represents an association between a Service Catalog item and category. Service catalog items can be grouped into categories. This object is available in API version 58.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SvcCatalogCategoryItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_svccatalogcategoryitem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Service Catalog Category Item ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrimaryCategory`|Primary Category|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SortOrder`|Sort Order|int|9| | | |
|`SvcCatalogCategoryId`|Service Catalog Category ID|reference| |18| | |
|`SvcCatalogItemDefId`|Service Catalog Item Definition ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

