---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e218d1c9f6f779cfdb55bd30ab3a332f27aba9373e75f44d7382d1fee333c7b7
title: IdeaComment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-ideacomment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-ideacomment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4131b81bfe9822cea06fcbf147e20640e2a306b37604b26e63b4513d5f8505eb
products:
  - Salesforce Platform
---

# IdeaComment

Represents a comment that a user has submitted in response to an idea.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [IdeaComment](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_ideacomment.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CommentBody`|Comment Body|textarea| |4000| | |
|`CommunityId`|Zone ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatorFullPhotoUrl`|URL of Creator's Profile Photo|string| |255| | |
|`CreatorName`|Name of Creator|string| |121| | |
|`CreatorSmallPhotoUrl`|URL of Creator's Thumbnail Photo|string| |255| | |
|`Id`|Idea Comment ID|id| |18| | |
|`IdeaId`|Idea ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHtml`|IsHtml|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpVotes`|Up Votes|int|9| | | |

