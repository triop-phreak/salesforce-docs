---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c14b5726ee22698a7fda94281ac635a12c1de5bf2fd8c10f991bb9440fea908
title: Attachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-attachment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7cf6b5997d880d1aadd34f5e4ccfbf699247988f6343ac53bc5b0e17b9c46e0
products:
  - Salesforce Platform
---

# Attachment

Represents a file that a User has uploaded and attached to a parent object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Attachment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_attachment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Body|base64| | | | |
|`BodyLength`|Body Length|int|8| | | |
|`ContentType`|Content Type|string| |120| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |500| | |
|`Id`|Attachment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPrivate`|Private|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|File Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

