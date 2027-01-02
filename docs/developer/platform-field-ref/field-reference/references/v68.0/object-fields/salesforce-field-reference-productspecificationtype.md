---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d583d8098150d5d545ce04ff606fa646b301fdd0cfc6bc606ab9b854050ca1e0
title: ProductSpecificationType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productspecificationtype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productspecificationtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 166d1b1240aa83da1953bbf3a975e972160975d83438cb8fea0dad7ea3bb9f89
products:
  - Salesforce Platform
---

# ProductSpecificationType

Represents the type of product specification provided by the user to make the product terminology unique to an industry. A product specification type is associated with a product specification record type. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductSpecificationType in the *Product Catalog Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Product Specification Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

