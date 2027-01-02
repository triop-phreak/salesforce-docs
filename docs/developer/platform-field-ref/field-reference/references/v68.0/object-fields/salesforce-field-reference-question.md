---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6b2aac985bb2ff7ef59ab7bca1dcb94089f9a687d6ee45883ec3ad44433f573
title: Question
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-question.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-question.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45153a8dea130c8de6bd31d02760b21ed5bc6c64171e5699270cafa58ceb7302
products:
  - Salesforce Platform
---

# Question

Represents a question in a zone that users can view and reply to.

For more information, see Question in the *Object Reference for Salesforce and Lightning Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestReplyId`|Best Reply ID|reference| |18| | |
|`BestReplySelectedById`|User ID|reference| |18| | |
|`Body`|Question Body|textarea| |32000| | |
|`CommunityId`|Zone ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreatorFullPhotoUrl`|Url of Creator's Profile Photo|string| |255| | |
|`CreatorName`|Name of Creator|string| |121| | |
|`CreatorSmallPhotoUrl`|Url of Creator's Thumbnail Photo|string| |255| | |
|`HasSingleFieldForContent`|Has Single Field For Content|boolean| | | | |
|`Id`|Question ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastReplyDate`|Last Reply Date|datetime| | | | |
|`LastReplyId`|Last Reply ID|reference| |18| | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MostReportAbusesOnReply`|Most Report Abuses on Reply|int|9| | | |
|`NumReplies`|Number of Replies|int|9| | | |
|`NumReportAbuses`|Number of Report Abuses|int|9| | | |
|`NumSubscriptions`|Number of Question Subscriptions|int|9| | | |
|`Origin`|Question Origin|picklist| |40| | |
|`Priority`|Question Priority|picklist| |255| | |
|`RecordTypeId`|Record Type ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Question Title|string| |255| | |
|`UpVotes`|Up Votes|int|9| | | |
|`VoteScore`|Vote Score|double| | |18|4|

