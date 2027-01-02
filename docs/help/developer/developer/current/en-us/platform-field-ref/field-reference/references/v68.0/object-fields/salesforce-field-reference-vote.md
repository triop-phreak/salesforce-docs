---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0220af1ae23c384ec1915349ffb4c4f00b6480ce86be305500f21577c5874f3
title: Vote
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-vote.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-vote.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c4877155e651115190fc5da92ad558fe0d8a63546ec438ce336adfb029e0660
products:
  - Salesforce Platform
---

# Vote

Represents a vote that a user has made on a Knowledge Article, Idea, or Reply.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Vote](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_vote.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Vote ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Vote Type|picklist| |40| | |

