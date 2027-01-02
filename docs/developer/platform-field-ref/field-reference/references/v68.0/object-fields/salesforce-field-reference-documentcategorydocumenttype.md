---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47aaa727212ccd600387bca158800edc8ee11b9e04f06d1be33c7143a263f671
title: DocumentCategoryDocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documentcategorydocumenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documentcategorydocumenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58ae286315462f6a322a4eb9f6b524514010cde79a7e07ebbc7f1773dc8fb6d8
products:
  - Salesforce Platform
---

# DocumentCategoryDocumentType

Represents a junction between Document Category and Document Type. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentCategoryDocumentType in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DocumentCategoryId`|Document Category ID|reference| |18| | |
|`DocumentTypeId`|Document Type ID|reference| |18| | |
|`Id`|Document Category Document Type ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

