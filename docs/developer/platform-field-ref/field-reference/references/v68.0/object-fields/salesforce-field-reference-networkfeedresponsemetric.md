---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b192995f06c683c7b1bd607788a2dec14eac765f6fa3ceefea6f69cc528ebe81
title: NetworkFeedResponseMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-networkfeedresponsemetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-networkfeedresponsemetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 599af4e1aadf5bc0396214cb20c70257ea2a68a5cf8074deb00b960a79622a94
products:
  - Salesforce Platform
---

# NetworkFeedResponseMetric

Represents an object that stores the date and time values of question posts. It captures information for question creation, answer creation, and when an answer is marked as best answer This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [NetworkFeedResponseMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_networkfeedresponsemetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentDateTime`|Best Comment Date Time|datetime| | | | |
|`BestCommentId`|Feed Comment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`FeedItemCreatedById`|Feed Item Created By ID|reference| |18| | |
|`FeedItemDateTime`|Feed Item Date Time|datetime| | | | |
|`FeedItemId`|Feed Item ID|reference| |18| | |
|`FirstCommentDateTime`|First Comment Date Time|datetime| | | | |
|`FirstCommentId`|Feed Comment ID|reference| |18| | |
|`Id`|Network Feed Response Metric Id|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MarkedAsBestCommentDateTime`|Marked As Best Comment Date Time|datetime| | | | |
|`Name`|Name|string| |255| | |
|`NetworkId`|Network ID|reference| |18| | |
|`ParentRecordId`|Parent Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

