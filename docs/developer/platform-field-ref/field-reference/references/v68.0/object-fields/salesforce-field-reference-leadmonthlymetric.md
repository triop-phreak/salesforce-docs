---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70e4785c1fc5ec36308771a17033541a8704545cc1f672346c44d05a6631c48f
title: LeadMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-leadmonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-leadmonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1e3ed7253fa62371bdc1d45acf84ba8ad327934ab6e7bd8f498af73d616497e
products:
  - Salesforce Platform
---

# LeadMonthlyMetric

Represents the monthly engagement metrics for a lead. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LeadMonthlyMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_leadmonthlymetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AllCallsCallBackLater`|All Calls Call Back Later Count|int|9| | | |
|`AllCallsLeftVoicemail`|All Calls Left Voicemail Count|int|9| | | |
|`AllCallsMeaningfulConnect`|All Calls Meaningful Connect Count|int|9| | | |
|`AllCallsNotInterested`|All Calls Not Interested Count|int|9| | | |
|`AllCallsUncategorized`|All Calls Uncategorized Count|int|9| | | |
|`AllCallsUnqualified`|All Calls Unqualified Count|int|9| | | |
|`AllEmailsBouncedCount`|All Emails Bounced Count|int|9| | | |
|`AllEmailsDeliveredCount`|All Emails Delivered Count|int|9| | | |
|`AllEmailsDeliveredRate`|All Emails Delivered Rate|percent| | |5|2|
|`AllEmailsHardBouncedCount`|All Emails Hard Bounced Count|int|9| | | |
|`AllEmailsOutOfOfficeCount`|All Emails Out of Office Count|int|9| | | |
|`AllEmailsSentCount`|All Emails Sent Count|int|9| | | |
|`AllEmailsSoftBouncedCount`|All Emails Soft Bounced Count|int|9| | | |
|`AllEmailsTrackedSentCount`|All Emails Tracked Sent Count|int|9| | | |
|`AllEmailsUntrackedSentCount`|All Emails Untracked Sent Count|int|9| | | |
|`AllTotalCallsCount`|All Total Calls Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`HardBounceTrackableSends`|Hard Bounce Trackable Sends|int|9| | | |
|`Id`|Lead Monthly Metric ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`LinkClickTrackableSends`|Link Click Trackable Sends|int|9| | | |
|`Month`|Month|date| | | | |
|`MonthInt`|Month Int|int|9| | | |
|`OpenTrackableSends`|Open Trackable Sends|int|9| | | |
|`OutOfOfficeTrackableSends`|Out of Office Trackable Sends|int|9| | | |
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

