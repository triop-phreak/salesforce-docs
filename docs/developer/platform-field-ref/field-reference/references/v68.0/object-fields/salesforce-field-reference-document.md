---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 306c83ec30790664504d5ce265d9b7216bee1a7449635b348f1f7a41663ca7b4
title: Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-document.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b9f8bd429d73be220d0cecff09cd2e448a2b57b67a6cdbf807830e0195098d4
products:
  - Salesforce Platform
---

# Document

Represents a file that a user has uploaded. Unlike Attachment records, documents are not attached to a parent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Document](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_document.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AuthorId`|Author ID|reference| |18| | |
|`Body`|Body|base64| | | | |
|`BodyLength`|Body Length|int|8| | | |
|`ContentType`|MIME Type|string| |120| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |255| | |
|`DeveloperName`|Document Unique Name|string| |80| | |
|`FolderId`|Folder ID|reference| |18| | |
|`Id`|Document ID|id| |18| | |
|`IsBodySearchable`|Document Content Searchable|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInternalUseOnly`|Internal Use Only|boolean| | | | |
|`IsPublic`|Externally Available|boolean| | | | |
|`Keywords`|Keywords|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Document Name|string| |255| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|File Extension|string| |40| | |
|`Url`|Url|string| |255| | |

