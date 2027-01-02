---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93c8dad37e104778c4169b292cc08e0e412a8731f1a145149b4ac4fe3f3f7da4
title: Idea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-idea.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-idea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10071313d6d9ebdb235741e2aaa271cca2936c6390a30e8f81c384bf6df60c69
products:
  - Salesforce Platform
---

# Idea

Represents an idea on which users are allowed to comment and vote, for example, a suggestion for an enhancement to an existing product or process. This object is available in API version 12 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [Idea](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_idea.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Idea Body|textarea| |32000| | |
|`Categories`|Categories|multipicklist| |4099|7| |
|`CommunityId`|Zone ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatorFullPhotoUrl`|URL of Creator's Profile Photo|string| |255| | |
|`CreatorName`|Name of Creator|string| |121| | |
|`CreatorSmallPhotoUrl`|URL of Creator's Thumbnail Photo|string| |255| | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Idea ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsHtml`|IsHtml|boolean| | | | |
|`IsMerged`|Is Merged|boolean| | | | |
|`LastCommentDate`|Last Idea Comment Date|datetime| | | | |
|`LastCommentId`|Idea Comment ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`NumComments`|Number of Comments|int|9| | | |
|`ParentIdeaId`|Idea ID|reference| |18| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`VoteScore`|Vote Score|double| | |18|4|
|`VoteTotal`|Vote Total|double| | |18|0|

