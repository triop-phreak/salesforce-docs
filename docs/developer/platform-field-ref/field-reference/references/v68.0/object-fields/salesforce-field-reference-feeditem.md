---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2300b4c70239ba6e83a352c146b86baef19286ae9484602bf0e6698e173de1cd
title: FeedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-feeditem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-feeditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb0461464a7d7741a18097060fc6738d4166df4445a20367af3dded7ad1718fd
products:
  - Salesforce Platform
---

# FeedItem

FeedItem represents an entry in the feed, such as changes in a record feed, including text posts, link posts, and content posts. This object is available in API version 21.0 and later. This object replaces FeedPost.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [FeedItem](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_feeditem.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HasContent`|Has Content|boolean| | | | |
|`HasFeedEntity`|Has Feed Entity Attachment|boolean| | | | |
|`HasLink`|Has Link|boolean| | | | |
|`HasVerifiedComment`|Has Verified Comment|boolean| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsClosed`|Is Closed|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastEditById`|Last Edit By ID|reference| |18| | |
|`LastEditDate`|Last Edit Date|datetime| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Revision`|Revision|int|9| | | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

