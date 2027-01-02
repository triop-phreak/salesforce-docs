---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f32b8f6dce0776bfae1424d3be0a5459e1a9b0502b3b5dc2e4858f9c18aa7eeb
title: LeadDailyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-leaddailymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-leaddailymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c669796c99f4a9219531c58ed386356e3c40954c59a0f2336ad5c9d9d4d7cc3
products:
  - Salesforce Platform
---
# LeadDailyMetric

Represents the daily engagement metrics for a lead.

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
- **Description:** The number of calls in the day for this lead with the call result Call Back Later.

### AllCallsLeftVoicemail

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this lead with the call result Left Voicemail.

### AllCallsMeaningfulConnect

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this lead with the call result Meaningful Connect.

### AllCallsNotInterested

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this lead with the call result Not Interested.

### AllCallsUncategorized

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this lead with no call result specified.

### AllCallsUnqualified

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this lead with the call result Unqualified.

### AllEmailsBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total of hard and soft bounced emails for this lead in the day.

This is a calculated field.

### AllEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of successfully delivered emails for this lead in the day.

This is a calculated field.

### AllEmailsDeliveredRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of tracked emails sent that were successfully delivered to this lead. This field is a calculated field.

### AllEmailsHardBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of hard bounced emails for this lead in the day.

### AllEmailsOutOfOfficeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails that triggered an out of office reply for this lead in the day.

### AllEmailsSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this lead in the day.

This is a calculated field.

### AllEmailsSoftBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails soft bounced for this lead in the day.

### AllEmailsTrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this lead with engagement tracking enabled in the day.

### AllEmailsUntrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent to this lead without engagement tracking enabled in the day.

### AllTotalCallsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of calls to this lead with all call results in the day.

This is a calculated field.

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
- **Description:** The number of emails sent to this lead with hard bounce tracking.

### InboundEngagementsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of inbound engagements for this lead in the day. This field is a calculated field. The value is the sum of `UniqueEmailsOpenedCount`, `UniqueEmailsRepliedCount`, and `UniqueEmailsLinkClickedCount`.

### LeadId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related lead.

This is a relationship field.
- **Relationship name:** Lead
- **Relationship type:** masterdetail
- **Refers to:** [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### LinkClickTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this lead with link click tracking.

### OpenTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this lead with open tracking.

### OutOfOfficeTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this lead with out-of-office tracking.

### OutboundEngagementsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 58.0
- **Description:** The number of outbound engagements for this lead in the day. This field is a calculated field. The value is the sum of `AllTotalCallsCount` and `AllEmailsDeliveredCount`.

### ReplyTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this lead with reply tracking.

### SoftBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails sent to this lead with soft bounce tracking.

### TrackableSendHardBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with hard bounce tracking that hard bounced. This field is a calculated field.

### TrackableSendLinkClickRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with link tracking that had link clicks. This field is a calculated field.

### TrackableSendOpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with open tracking that were opened by the recipient. This field is a calculated field.

### TrackableSendOutOfOfficeRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with out-of-office tracking that received out-of-office replies. This field is a calculated field.

### TrackableSendReplyRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with reply tracking that received replies. This field is a calculated field.

### TrackableSendSoftBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent to this lead with soft bounce tracking that soft bounced. This field is a calculated field.

### UniqueEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails in which the lead clicked a link in the day.

### UniqueEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails opened by the lead in the day.

### UniqueEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of individual emails replied to by the lead in the day.

