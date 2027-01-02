---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 78417774127c174bc1719970e450e8c4e29e90fa0cece1205a84ad113f63aa56
title: OcrSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ocrsampledocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ocrsampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a565f5ab9dd3a4605cb8a62f2e852d6083ed69b48f96e4c217c6a60a8d9c66a7
products:
  - Salesforce Platform
---

# OcrSampleDocument

Represents the details of a sample document or a document type that's used as a reference while extracting and mapping information from a customer document.

For more information, see OcrSampleDocument in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicationType`|OCR Application Type|picklist| |255| | |
|`ContentAssetId`|Asset File ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeveloperName`|Name|string| |80| | |
|`DocumentHeight`|Document Height|double| | |18|0|
|`DocumentTypeId`|Document Type ID|reference| |18| | |
|`Id`|OCR Sample Document ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Label|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

