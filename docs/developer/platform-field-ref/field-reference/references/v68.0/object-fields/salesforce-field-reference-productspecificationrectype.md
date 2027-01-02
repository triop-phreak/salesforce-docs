---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9babe0e7e2bfe1cbd7866cdca11e36a3974b3f0fdd25da2eb5e281e064be3e50
title: ProductSpecificationRecType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-productspecificationrectype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-productspecificationrectype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aba461f37257be27880db5cf6e89ec1935fa8da2ade18e7ca9fd3f28c7ff88f3
products:
  - Salesforce Platform
---

# ProductSpecificationRecType

Represents the relationship between industry-specific product specifications and the product record type. This object is available in API version 60.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ProductSpecificationRecType in the *Product Catalog Management Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`Id`|Product Specification Record Type ID|id| |18| | |
|`IsCommercial`|Is Commercial|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ProductSpecificationType`|Product Specification Type ID|picklist| |255| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

