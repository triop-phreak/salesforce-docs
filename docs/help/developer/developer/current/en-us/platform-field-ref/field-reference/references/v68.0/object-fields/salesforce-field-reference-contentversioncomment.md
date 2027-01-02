---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17aa385672583d00b3c4bc9bf2e4a82ef3b1df1a73db99ec9d5f68ba861fb299
title: ContentVersionComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentversioncomment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentversioncomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e66c4a25b07291f5f2012ed641625e7f3d2b6924b6b3d2521b8e3a74a1597244
products:
  - Salesforce Platform
---

# ContentVersionComment

Represents a comment on a version of a file. This object is available in API version 42.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentVersionComment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentversioncomment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ContentDocumentId`|Content Document ID|reference| |18| | |
|`ContentVersionId`|Content Version ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|ContentVersionComment ID|id| |18| | |
|`UserComment`|Version Comment|textarea| |2000| | |

