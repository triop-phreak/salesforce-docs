---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54a25f7ecfa126598aa6c9e6c0c50126fa3130391c96ab4dc559175bfefc1f18
title: EmailTemplateMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailtemplatemonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailtemplatemonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 899b41ff0acd09c052a0cb1be9bfefd562bf077c10b6d1ef9d6e042532359dbe
products:
  - Salesforce Platform
---

# EmailTemplateMonthlyMetric

Represents the monthly engagement metrics for an email template. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailTemplateMonthlyMetric](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailtemplatemonthlymetric.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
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
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeliveredRecipientCount`|Delivered Recipient Count|int|9| | | |
|`DeliveredRecipientRate`|Delivered Recipient Rate|percent| | |5|2|
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`HardBounceTrackableSends`|Hard Bounce Trackable Sends|int|9| | | |
|`HrdBncTrackableRecipientSends`|Hard Bounce Trackable Recipient Sends|int|9| | | |
|`Id`|Email Template Monthly Metric ID|id| |18| | |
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
|`UniqueEmailsLinkClickedCount`|Unique Emails Link Clicked Count|int|9| | | |
|`UniqueEmailsOpenedCount`|Unique Emails Opened Count|int|9| | | |
|`UniqueEmailsRepliedCount`|Unique Emails Replied Count|int|9| | | |

