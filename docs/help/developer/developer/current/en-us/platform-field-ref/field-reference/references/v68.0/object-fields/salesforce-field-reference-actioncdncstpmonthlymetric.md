---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d80b18364a86cacf17ef08fbd4977f9ebf0e6f1a6430bf6900926b4767fc9c2
title: ActionCdncStpMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-actioncdncstpmonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-actioncdncstpmonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f0aeefd02671be07c468b6f3c8598af51f5c056a6e126f0befd3758957fbb31
products:
  - Salesforce Platform
---

# ActionCdncStpMonthlyMetric

Represents the monthly engagement metrics for an action cadence step. This object is available in API version 49.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ActionCdncStpMonthlyMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_actioncdncstpmonthlymetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActionCadenceStepId`|Action Cadence Step ID|reference| |18| | |
|`AllCallsCallBackLater`|All Calls Call Back Later Count|int|9| | | |
|`AllCallsLeftVoicemail`|All Calls Left Voicemail Count|int|9| | | |
|`AllCallsMeaningfulConnect`|All Calls Meaningful Connect Count|int|9| | | |
|`AllCallsNotInterested`|All Calls Not Interested Count|int|9| | | |
|`AllCallsUncategorized`|All Calls Uncategorized Count|int|9| | | |
|`AllCallsUnqualified`|All Calls Unqualified Count|int|9| | | |
|`AllEmailsBouncedCount`|All Emails Bounced Count|int|9| | | |
|`AllEmailsDeliveredCount`|All Emails Delivered Count|int|9| | | |
|`AllEmailsHardBouncedCount`|All Emails Hard Bounced Count|int|9| | | |
|`AllEmailsLinkClickedCount`|All Emails Link Clicked Count|int|9| | | |
|`AllEmailsNotDeliveredCount`|All Emails Not Delivered Count|int|9| | | |
|`AllEmailsOpenedCount`|All Emails Opened Count|int|9| | | |
|`AllEmailsOutOfOfficeCount`|All Emails Out of Office Count|int|9| | | |
|`AllEmailsRepliedCount`|All Emails Replied Count|int|9| | | |
|`AllEmailsSentCount`|All Emails Sent Count|int|9| | | |
|`AllEmailsSoftBouncedCount`|All Emails Soft Bounced Count|int|9| | | |
|`AllEmailsTrackedSentCount`|All Emails Tracked Sent Count|int|9| | | |
|`AllEmailsUntrackedSentCount`|All Emails Untracked Sent Count|int|9| | | |
|`AllTotalCallsCount`|All Calls per Month|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveredRecipientCount`|Delivered Recipient Count|int|9| | | |
|`DeliveredRecipientRate`|Delivered Recipient Rate|percent| | |5|2|
|`HardBounceTrackableSends`|Hard Bounce Trackable Sends|int|9| | | |
|`HasTemplateAssigned`|Template Assigned|boolean| | | | |
|`HrdBncTrackableRecipientSends`|Hard Bounce Trackable Recipient Sends|int|9| | | |
|`Id`|Cadence Step Monthly Metric ID|id| |18| | |
|`IsCompoundMetric`|Is Compound Metric|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LinkClickTrackableSends`|Link Click Trackable Sends|int|9| | | |
|`LinkClkTrackableRecipientSends`|Link Click Trackable Recipient Sends|int|9| | | |
|`Month`|Month|date| | | | |
|`MonthInt`|Month Int|int|9| | | |
|`OooTrackableRecipientSends`|Out Of Office Trackable Recipient Sends|int|9| | | |
|`OpenTrackableRecipientSends`|Open Trackable Recipient Sends|int|9| | | |
|`OpenTrackableSends`|Open Trackable Sends|int|9| | | |
|`OutOfOfficeTrackableSends`|Out Of Office Trackable Sends|int|9| | | |
|`RecipientReplies`|Recipient Replies|int|9| | | |
|`RecipientSends`|Recipient Sends|int|9| | | |
|`RecipientsHardBounced`|Recipients Hard Bounced|int|9| | | |
|`RecipientsOutOfOffice`|Recipients Out Of Office|int|9| | | |
|`RecipientsSoftBounced`|Recipients Soft Bounced|int|9| | | |
|`ReplyTrackableRecipientSends`|Reply Trackable Recipient Sends|int|9| | | |
|`ReplyTrackableSends`|Reply Trackable Sends|int|9| | | |
|`SftBncTrackableRecipientSends`|Soft Bounce Trackable Recipient Sends|int|9| | | |
|`SoftBounceTrackableSends`|Soft Bounce Trackable Sends|int|9| | | |
|`SomeEmailsDeliveredCount`|Some Emails Delivered Count|int|9| | | |
|`SomeEmailsDeliveredRate`|Some Emails Delivered Rate|percent| | |5|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TemplateId`|Template ID|reference| |18| | |
|`TrackableRecipientSendHrdBncRt`|Trackable Recipient Send Hard Bounce Rate|percent| | |5|2|
|`TrackableRecipientSendOooRate`|Trackable Recipient Send Out of Office Rate|percent| | |5|2|
|`TrackableRecipientSendReplyRt`|Trackable Recipient Send Reply Rate|percent| | |5|2|
|`TrackableRecipientSendSftBncRt`|Trackable Recipient Send Soft Bounce Rate|percent| | |5|2|
|`TrackableSendHardBounceRate`|Trackable Send Hard Bounce Rate|percent| | |5|2|
|`TrackableSendLinkClickRate`|Trackable Send Link Click Rate|percent| | |5|2|
|`TrackableSendOpenRate`|Trackable Send Open Rate|percent| | |5|2|
|`TrackableSendOutOfOfficeRate`|Trackable Send Out Of Office Rate|percent| | |5|2|
|`TrackableSendReplyRate`|Trackable Send Reply Rate|percent| | |5|2|
|`TrackableSendSoftBounceRate`|Trackable Send Soft Bounce Rate|percent| | |5|2|
|`UniqueEmailsLinkClickedCount`|Unique Emails Link Clicked per Month|int|9| | | |
|`UniqueEmailsOpenedCount`|Unique Emails Opened per Month|int|9| | | |
|`UniqueEmailsRepliedCount`|Unique Emails Replied per Month|int|9| | | |

