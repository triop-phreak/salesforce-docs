---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dccbc0f3e366ff5eaddcaccd73c130be4dd705a2bc6881f4a20b25a6a1ff4018
title: OwnedContentDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ownedcontentdocument.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ownedcontentdocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e22348ea9e168d93a5ecd754843908f8994311b00677c6e2baac4fd6546405b
products:
  - Salesforce Platform
---

# OwnedContentDocument

Represents a file owned by a user. This object is available in version 30.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OwnedContentDocument](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ownedcontentdocument.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentSize`|Content Size|int|9| | | |
|`ContentSizeLong`|Content Size|long|18| | | |
|`ContentUrl`|Content URL|url| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created|datetime| | | | |
|`ExternalDataSourceName`|External Data Source|string| |80| | |
|`ExternalDataSourceType`|Class ID|picklist| |80| | |
|`FileExtension`|File Extension|string| |40| | |
|`FileType`|File Type|string| |20| | |
|`Id`|User Owned Content Document Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Content Modified Date|datetime| | | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Title`|Title|string| |255| | |

