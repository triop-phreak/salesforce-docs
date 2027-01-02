---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3145c28379eb8ccbe713a8eee5834496993f4db75ca113b3661d00e07c786bcf
title: UserDailyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-userdailymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdailymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36107e3914841711a0229b7fc9e164ebc23d0bba329eb79bec25fb1ba86c58c1
products:
  - Salesforce Platform
---
# UserDailyMetric

Represents the daily engagement metrics for a user.

## Version

Introduced in API version 52.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Sales Engagement must be enabled.

## Fields

### AllCallsCallBackLater

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with the call result Call Back Later.

### AllCallsLeftVoicemail

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with the call result Left Voicemail.

### AllCallsMeaningfulConnect

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with the call result Meaningful Connect.

### AllCallsNotInterested

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with the call result Not Interested.

### AllCallsUncategorized

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with no call result specified.

### AllCallsUnqualified

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of calls in the day for this user with the call result Unqualified.

### AllEmailsBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total of hard and soft bounced emails for this user in the day.

This is a calculated field.

### AllEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of successfully delivered emails for this user in the day.

This is a calculated field.

### AllEmailsHardBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of hard bounced emails for this user in the day.

### AllEmailsNotDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails that were undelivered for all recipients on the email.

This is a calculated field.

### AllEmailsOutOfOfficeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails that triggered an out-of-office reply for this user in the day.

### AllEmailsSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent by this user in the day.

This is a calculated field.

### AllEmailsSoftBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails soft bounced for this user in the day.

### AllEmailsTrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent by this user with engagement tracking enabled in the day.

### AllEmailsUntrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent by this user without engagement tracking enabled in the day.

### AllTotalCallsCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of calls by this user with all call results in the day.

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
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with hard bounce tracking.

### LinkClickTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with link click tracking.

### OpenTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with open tracking.

### OutOfOfficeTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with out-of-office tracking.

### RecipientReplies

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of unique recipients who responded to an email.

### RecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of unique recipients who were sent an email.

### ReplyTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent an email with reply tracking.

### ReplyTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with reply tracking.

### SoftBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with soft bounce tracking.

### SomeEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails that were successfully delivered to at least one recipient on the email.

This is a calculated field.

### SomeEmailsDeliveredRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails that were successfully delivered to at least one recipient on the email.

This is a calculated field.

### TrackableRecipientSendReplyRt

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with reply tracking that received replies from unique recipients.

This is a calculated field.

### TrackableSendHardBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with hard bounce tracking that hard bounced.

This is a calculated field.

### TrackableSendLinkClickRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with link tracking that had link clicks.

This is a calculated field.

### TrackableSendOpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with open tracking that were opened by a recipient.

This is a calculated field.

### TrackableSendOutOfOfficeRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with out-of-office tracking that received out-of-office replies.

This is a calculated field.

### TrackableSendReplyRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with reply tracking that received replies.

This is a calculated field.

### TrackableSendSoftBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with soft bounce tracking that soft bounced.

This is a calculated field.

### UniqueEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who clicked a link in an email sent by the user on the day.

### UniqueEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who opened an email sent by the user on the day.

### UniqueEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who replied to an email sent by the user on the day.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related user.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** masterdetail
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserDailyMetricOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userdailymetricownersharingrule.md)

- [UserDailyMetricShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

