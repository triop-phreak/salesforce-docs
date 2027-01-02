---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51d260b5fbc9a44146595fce3fbbed550e6a316da01fec3e02d8161ca6b42b1e
title: FeedComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feedcomment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feedcomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f93ffc091e6c1434689c67a5620977e7b4af31c7b050941ff8a295f17be1a76
products:
  - Salesforce Platform
---

# FeedComment

Represents a comment added to a feed by a user. This object is available in API version 18.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedComment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feedcomment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommentBody`|Comment Body|textarea| |10000| | |
|`CommentType`|Comment Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeedItemId`|Feed Item ID|reference| |18| | |
|`HasEntityLinks`|Has entity links|boolean| | | | |
|`Id`|Feed Comment ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`IsVerified`|Is a Verified Comment|boolean| | | | |
|`LastEditById`|Last Edit By ID|reference| |18| | |
|`LastEditDate`|Last Edit Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Revision`|Revision|int|9| | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThreadChildrenCount`|Thread Children Count|int|9| | | |
|`ThreadLastUpdatedDate`|Thread Last Updated Date|datetime| | | | |
|`ThreadLevel`|Thread Level|int|9| | | |
|`ThreadParentId`|Feed Comment ID|reference| |18| | |

