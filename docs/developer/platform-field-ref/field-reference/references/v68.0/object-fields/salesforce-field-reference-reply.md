---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60622e9601083a71a6c515c5518ab81c1d6655bea3d7c8045fabaf2afded802f
title: Reply
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-reply.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-reply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 832234a9101733e515b9ec72b27c81d9dfe97daac0a23e744626c30af5150fb5
products:
  - Salesforce Platform
---

# Reply

Represents a reply that a user has submitted to a question in an answers zone.

For more information, see Reply in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Reply Body|textarea| |32000| | |
|`CommunityId`|Zone ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatorFullPhotoUrl`|Url of Creator's Profile Photo|string| |255| | |
|`CreatorName`|Name of Creator|string| |121| | |
|`CreatorSmallPhotoUrl`|Url of Creator's Thumbnail Photo|string| |255| | |
|`DownVotes`|Down Votes|int|9| | | |
|`Id`|Reply ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NumReportAbuses`|Number of Report Abuses|int|9| | | |
|`QuestionId`|Question ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UpVotes`|Up Votes|int|9| | | |
|`VoteTotal`|Vote Total|double| | |18|0|

