---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28d8a66be78b33de6d702aa0006ba31f2f3e862dd460de2f758926e8182f47d1
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bc9df76917dd7c53f5b97737b831ef1cda5092c71bf0745ff3e7fc8bbb9c349
products:
  - Salesforce Platform
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped.

For more information, see OcrTargetObject in the *Salesforce Health Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|OCR Target Object ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OcrTemplateId`|OCR Template ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetObject`|Target Object|picklist| |255| | |
|`TargetObjectRecordType`|Record Type ID|picklist| |255| | |

