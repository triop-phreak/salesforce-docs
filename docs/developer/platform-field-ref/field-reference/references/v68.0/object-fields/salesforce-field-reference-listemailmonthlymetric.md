---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b86d77bab413aa667f45c4ca673f7cbe608d5b919e93e3774f76884006e05bf
title: ListEmailMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-listemailmonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-listemailmonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08bba3b0e91d5f485b213fa6043793cee5d70c6bb17473f969961556a0ddf941
products:
  - Salesforce Platform
---

# ListEmailMonthlyMetric

Represents the monthly engagement metrics for a single list email. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ListEmailMonthlyMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_listemailmonthlymetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllEmailsBouncedCount`|All Emails Bounced Count|int|9| | | |
|`AllEmailsDeliveredCount`|All Emails Delivered Count|int|9| | | |
|`AllEmailsHardBouncedCount`|All Emails Hard Bounced Count|int|9| | | |
|`AllEmailsLinkClickedCount`|All Emails Link Clicked Count|int|9| | | |
|`AllEmailsOpenedCount`|All Emails Opened Count|int|9| | | |
|`AllEmailsOutOfOfficeCount`|All Emails Out of Office Count|int|9| | | |
|`AllEmailsRepliedCount`|All Emails Replied Count|int|9| | | |
|`AllEmailsSentCount`|All Emails Sent Count|int|9| | | |
|`AllEmailsSoftBouncedCount`|All Emails Soft Bounced Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HardBounceTrackableSends`|Hard Bounce Trackable Sends|int|9| | | |
|`Id`|List Email Monthly Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkClickTrackableSends`|Link Click Trackable Sends|int|9| | | |
|`ListEmailId`|List Email ID|reference| |18| | |
|`Month`|Month|date| | | | |
|`MonthInt`|Month Int|int|9| | | |
|`OpenTrackableSends`|Open Trackable Sends|int|9| | | |
|`OutOfOfficeTrackableSends`|Out Of Office Trackable Sends|int|9| | | |
|`ReplyTrackableSends`|Reply Trackable Sends|int|9| | | |
|`SoftBounceTrackableSends`|Soft Bounce Trackable Sends|int|9| | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TrackableSendHardBounceRate`|Trackable Send Hard Bounce Rate|percent| | |5|2|
|`TrackableSendLinkClickRate`|Trackable Send Link Click Rate|percent| | |5|2|
|`TrackableSendOpenRate`|Trackable Send Open Rate|percent| | |5|2|
|`TrackableSendOutOfOfficeRate`|Trackable Send Out Of Office Rate|percent| | |5|2|
|`TrackableSendReplyRate`|Trackable Send Reply Rate|percent| | |5|2|
|`TrackableSendSoftBounceRate`|Trackable Send Soft Bounce Rate|percent| | |5|2|
|`UniqueEmailsLinkClickedCount`|Unique Emails Link Clicked Count|int|9| | | |
|`UniqueEmailsOpenedCount`|Unique Emails Opened Count|int|9| | | |
|`UniqueEmailsRepliedCount`|Unique Emails Replied Count|int|9| | | |

