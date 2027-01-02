---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca930c66d53d49e3ac1a5d725e9f1117376b4bf0221c8bfa4adffbec4783eed0
title: OcrDocumentScanResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ocrdocumentscanresult.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ocrdocumentscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70c1dbef2301ecd107b4eb8883f493e88897bb88ed698c173764d3837b1478fc
products:
  - Salesforce Platform
---

# OcrDocumentScanResult

Represents the contents of a document after optical character recognition (OCR) processing. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see OcrDocumentScanResult in the *Agentforce Health Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentVersionId`|Content Version ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorMessage`|Error Message|textarea| |4000| | |
|`ExtractedItemData`|Extracted Item Data|textarea| |131072| | |
|`ExtractedValues`|Extracted Values|textarea| |131072| | |
|`ExtrctFileRefBody`|Extracted File Reference Body|base64| | | | |
|`ExtrctFileRefContentType`|Extracted File Reference Content Type|picklist| |255| | |
|`ExtrctFileRefLength`|Extracted File Reference Length|int|9| | | |
|`ExtrctFileRefName`|Extracted File Reference Name|string| |40| | |
|`Id`|Ocr Document Scan Result ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OcrService`|Ocr Service|picklist| |255| | |
|`OcrStatus`|Ocr Status|picklist| |255| | |
|`PageNumber`|Page Number|int|9| | | |
|`Rotation`|Rotation|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## OcrDocumentScanResultFeed

Feed tracking for OcrDocumentScanResult.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

## OcrDocumentScanResultHistory

History for tracked fields of OcrDocumentScanResult.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Ocr Document Scan Result History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OcrDocumentScanResultId`|Ocr Document Scan Result ID|reference| |18| | |
|`OldValue`|Old Value|anyType| |255| | |

