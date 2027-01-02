---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b4e623c00da6bd37d52b32e3f4bcd5349b053f72a42ffdf46514803283c9b26
title: DocGenProcStsChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-docgenprocstschgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-docgenprocstschgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8036d288a7de832c2df72006fe9c1f26536bc8c9cd131f24f1f80f78b522b8
products:
  - Salesforce Platform
---

# DocGenProcStsChgEvent

Represents the change in status of a document generation request. This object is available in API version 62.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DocGenProcStsChgEvent in the *Salesforce Contracts Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DocGenProcessIdentifier`|Document Generation Process Identifier|string| |18| | |
|`Error`|Error|string| |255| | |
|`EventUuid`|Event Uuid|string| |36| | |
|`PdfDocumentIdentifier`|PDF Document Identifier|string| |18| | |
|`ReferenceObject`|Reference Object|string| |18| | |
|`ReplayId`|Replay ID|string| |1000| | |
|`Status`|Status|picklist| |255| | |
|`WordDocumentIdentifier`|Word Document Identifier|string| |18| | |

