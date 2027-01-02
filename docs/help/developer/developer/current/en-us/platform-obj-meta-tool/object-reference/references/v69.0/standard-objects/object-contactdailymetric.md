---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3736af02db3fa5194e8b465cd85c89157f37f23a9fb6a55ed14102adaeb394c5
title: ContactDailyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-contactdailymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contactdailymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 863bf86b82c2cc8b26a9d8e2e9d004fdfe701fa5937fb1583ce88f6a51343bcb
products:
  - Salesforce Platform
---

# ContactDailyMetric

Represents the daily engagement metrics for a contact.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Inbox must be enabled.

## Fields

### AllCallsCallBackLater

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with the call result Call Back Later.

### AllCallsLeftVoicemail

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with the call result Left Voicemail.

### AllCallsMeaningfulConnect

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with the call result Meaningful Connect.

### AllCallsNotInterested

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with the call result Not Interested.

### AllCallsUncategorized

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with no call result specified.

### AllCallsUnqualified

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this contact with the call result Unqualified.

### AllEmailsBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total of hard and soft bounced emails for this contact in the day.

This is a calculated field.

### AllEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of successfully delivered emails for this contact in the day.

This is a calculated field.

### AllEmailsDeliveredRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of tracked emails sent that were successfully delivered to this contact. This field is a calculated field.

### AllEmailsHardBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of hard bounced emails for this contact in the day.

### AllEmailsOutOfOfficeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails that triggered an out of office reply for this contact in the day.

### AllEmailsSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this contact in the day.

This is a calculated field.

### AllEmailsSoftBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails soft bounced for this contact in the day.

### AllEmailsTrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this contact with engagement tracking enabled in the day.

### AllEmailsUntrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this contact without engagement tracking enabled in the day.

### AllTotalCallsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of calls to this contact with all call results in the day.

This is a calculated field.

### ContactId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related contact.

This is a relationship field.
- **Relationship name:** Contact
- **Relationship type:** masterdetail
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### DailyCutOffTimeStamp

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The time of day when each 24-hour metrics period starts and ends.

### Date

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date on which the engagement occurred.

### DateInt

- **Type:** int
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The date on which the engagement occurred, in yyyymmdd format.

### HardBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with hard bounce tracking.

### InboundEngagementsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of inbound engagements for this contact in the day. This field is a calculated field. The value is the sum of `UniqueEmailsOpenedCount`, `UniqueEmailsRepliedCount`, and `UniqueEmailsLinkClickedCount`.

### LinkClickTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with link click tracking.

### OpenTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with open tracking.

### OutOfOfficeTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with out-of-office tracking.

### OutboundEngagementsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of outbound engagements for this contact in the day. This field is a calculated field. The value is the sum of `AllTotalCallsCount` and `AllEmailsDeliveredCount`.

### ReplyTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with reply tracking.

### SoftBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this contact with soft bounce tracking.

### TrackableSendHardBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with hard bounce tracking that hard bounced. This field is a calculated field.

### TrackableSendLinkClickRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with link tracking that had link clicks. This field is a calculated field.

### TrackableSendOpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with open tracking that were opened by the recipient. This field is a calculated field.

### TrackableSendOutOfOfficeRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with out-of-office tracking that received out-of-office replies. This field is a calculated field.

### TrackableSendReplyRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with reply tracking that received replies. This field is a calculated field.

### TrackableSendSoftBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this contact with soft bounce tracking that soft bounced. This field is a calculated field.

### UniqueEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails in which the contact clicked a link in the day.

### UniqueEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails opened by the contact in the day.

### UniqueEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails replied to by the contact in the day.

