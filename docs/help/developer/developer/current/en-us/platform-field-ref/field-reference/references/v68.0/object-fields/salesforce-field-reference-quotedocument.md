---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5e5d41646cb6e939d736b8e51d13797a06c2daba9942f203985fcf0af4c6a6
title: QuoteDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-quotedocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-quotedocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4553b2d039e9cbb5cd7e11f269f5f6166bb071a2f489c0a3f9a545a38d496bae
products:
  - Salesforce Platform
---

# QuoteDocument

Represents a quote in document format. Available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [QuoteDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_quotedocument.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentVersionDocumentId`|Content Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Discount`|Discount|percent| | |5|2|
|`Document`|PDF Document|base64| | | | |
|`DocumentGenerationProcessId`|Document Generation Process ID|reference| |18| | |
|`DocumentGenerationStatus`|Document Generation Status|picklist| |40| | |
|`DocumentTemplate`|Document Template|string| |255| | |
|`ErrorMessage`|Error Message|string| |255| | |
|`GrandTotal`|Grand Total|currency| | |18|2|
|`Id`|Quote PDF ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |270| | |
|`QuoteId`|Quote ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

