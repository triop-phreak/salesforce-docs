---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f01fc9fb533c7aeb6b5a5e0dfa9d1b4ad3cac051b9f8e4f7da3db633b982aee
title: ContentNote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentnote.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentnote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8faadee09368cb8124c4e98af06eaf45dee428190148fc2b92585836036d499e
products:
  - Salesforce Platform
---

# ContentNote

Represents a note created with the enhanced note-taking tool, released in Winter ’16. This object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentNote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentnote.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Content`|Content|base64| | | | |
|`ContentModifiedDate`|Content Modified Date|datetime| | | | |
|`ContentSize`|Content Size|int|9| | | |
|`ContentSizeLong`|Content Size|long|18| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created|datetime| | | | |
|`FileExtension`|File Extension|string| |20| | |
|`FileType`|File Type|string| |20| | |
|`Id`|Note Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsReadOnly`|Is Read Only|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LatestContentId`|Content Body ID|reference| |18| | |
|`LatestPublishedVersionId`|Content Version ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SharingPrivacy`|Note Privacy on Records|picklist| |40| | |
|`TextPreview`|Text Preview|string| |255| | |
|`Title`|Title|string| |255| | |

