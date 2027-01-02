---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d677e9846be3adbf1f29d48144a07cc1a296fc2f7b4417ad075adeb54bd13b4c
title: OcrTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ocrtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ocrtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7cf65886dc91eadf0ba1152ad189873cd8e0b49d51c8971f41b838beb301f5a
products:
  - Salesforce Platform
---

# OcrTemplate

Represents the details of the mapping between the document and the Salesforce object using Einstein Form Reader.

For more information, see OcrTemplate in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`DeveloperName`|Name|string| |80| | |
|`DocumentTypeId`|Document Type ID|reference| |18| | |
|`Id`|OCR Template ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`PageCount`|Page Count|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateName`|Template Name|string| |255| | |

