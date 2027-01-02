---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17995a62b872a3505dd7653578e61e2fb1e0af2f3c838ac83cefc80f533ece4e
title: SocialPersona
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-socialpersona.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-socialpersona.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3d25152763e297216d6f55f190b1e95c6263ecd35ebe11e92dd23555cfbf87c
products:
  - Salesforce Platform
---

# SocialPersona

Represents a snapshot of a contact's profile on a social network such as Facebook or Twitter. This object is available in API version 22.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SocialPersona](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_socialpersona.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AreWeFollowing`|Are we following|boolean| | | | |
|`AuthorLabels`|Author Labels|string| |255| | |
|`AvatarUrl`|Avatar URL|string| |1024| | |
|`Bio`|Bio|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`ExternalId`|Social Persona Provider External Id|string| |255| | |
|`ExternalPictureURL`|Provider External Picture URL|url| |255| | |
|`Followers`|Followers|int|9| | | |
|`Following`|Following|int|9| | | |
|`Id`|Social Persona ID|id| |18| | |
|`InfluencerScore`|Influencer Score|int|9| | | |
|`IsBlacklisted`|Blocklisted|boolean| | | | |
|`IsDefault`|Default|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsFollowingUs`|Is following us|boolean| | | | |
|`IsVerified`|Verified|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`ListedCount`|Listed Count|int|9| | | |
|`MediaProvider`|Social Studio Media Provider|string| |255| | |
|`MediaType`|Social Studio Media Type|string| |255| | |
|`Name`|Social Handle|string| |255| | |
|`NumberOfFriends`|Number Of Friends|int|9| | | |
|`NumberOfTweets`|Number Of Tweets|int|9| | | |
|`ParentId`|Parent ID|reference| |18| | |
|`ProfileType`|Profile Type|picklist| |255| | |
|`ProfileUrl`|Profile URL|url| |255| | |
|`Provider`|Social Network|picklist| |255| | |
|`R6SourceId`|Social Studio Source Id|string| |255| | |
|`RealName`|Real Name|string| |255| | |
|`SourceApp`|Source App|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopicType`|Topic Type|string| |255| | |

## SocialPersonaHistory

History for tracked fields of SocialPersona.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Social Persona History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SocialPersonaId`|Social Persona ID|reference| |18| | |

