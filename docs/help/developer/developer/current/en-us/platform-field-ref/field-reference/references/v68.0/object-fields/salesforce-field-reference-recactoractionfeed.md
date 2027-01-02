---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5d0932ea25b90da017a9abafc311640b661061c101ecc0a6ede5eaee1361b09
title: RecActorActionFeed
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-recactoractionfeed.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-recactoractionfeed.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a25a8d5eef2adbe8b118a7d3e78ebde9fce0f9a4bfabebac74356eb7328b17a
products:
  - Salesforce Platform
---

# RecActorActionFeed

Feed tracking for RecActorAction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Content`|Content|textarea| |32000| | |
|`Context`|Context|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`FeedData`|Feed Data|textarea| |32000| | |
|`Id`|Record Actor Action Feed ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Record Actor Action Feed|string| |255| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`Sender2`|Sender 2|string| |255| | |
|`SenderId`|Sender ID|reference| |18| | |
|`Status`|Status|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

