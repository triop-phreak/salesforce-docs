---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8a448cde2f295a6ab0daaeb264fcf63373c6ecac6b32e9243ffaf2a9a039cf
title: OcrSampleDocumentField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ocrsampledocumentfield.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ocrsampledocumentfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8889ba94166fcd4e70a1683900e71754725d8ebdcb62018492a1df734d56bc7d
products:
  - Salesforce Platform
---

# OcrSampleDocumentField

Represents the details of the field in a document whose value is extracted and mapped to a Salesforce object field.

For more information, see OcrSampleDocumentField in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CellColumnNumber`|Cell Column Number|int|9| | | |
|`CellColumnSpanValue`|Cell Column Span Value|int|9| | | |
|`CellRowNumber`|Cell Row Number|int|9| | | |
|`CellRowSpanValue`|Cell Row Span Value|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FieldLabelMaxX`|Field Label Max X Coordinate|double| | |18|0|
|`FieldLabelMaxY`|Field Label Max Y Coordinate|double| | |18|0|
|`FieldLabelMinX`|Field Label Min X Coordinate|double| | |18|0|
|`FieldLabelMinY`|Field Label Min Y Coordinate|double| | |18|0|
|`Id`|OCR Sample Document Field ID|id| |18| | |
|`IsAutoExtracted`|Auto Extracted|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`ItemType`|Item Type|picklist| |255| | |
|`KeyContent`|Key Content|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OcrSampleDocumentId`|OCR Sample Document ID|reference| |18| | |
|`OcrSampleDocumentPageId`|OCR Sample Document Page ID|reference| |18| | |
|`OcrSampleDocumentPageItemId`|Ocr Sample Document Page Item ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

