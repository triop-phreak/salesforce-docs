---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ca7e90e2ff10578f8ae5ef404f18dbab9cf1c511620dfdbb093a3b085d597d9
title: DocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-documenttype.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-documenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5407ad992a350a474c05a39659402a91632510499493d63e60ea70ad771d59bd
products:
  - Salesforce Platform
---

# DocumentType

Represents the type of file being uploaded or attached. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocumentType in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Document Type ID|id| |18| | |
|`IsActive`|Is Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`MaximumFileSize`|Maximum File Size|int|5| | | |
|`MaximumFileUploadCount`|Maximum File Upload Count|int|1| | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

