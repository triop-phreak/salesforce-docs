---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a322911e42ceed790f93e68c2a53e83506280b724bcb5e5e0680601b2e0776c
title: EmailTemplateMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-emailtemplatemonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplatemonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b7b4943849a6b15aa40157dc4185923251981a32e4234d8588d48a19f3a5e6a
products:
  - Salesforce Platform
---
# EmailTemplateMonthlyMetric

Represents the monthly engagement metrics for an email template.

## Version

Introduced in API version 49.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Sales Engagement must be enabled.

## Fields

### AllEmailsBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total of hard and soft bounced emails for this email template in the month.

This is a calculated field.

### AllEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of successfully delivered emails for this email template in the month.

This is a calculated field.

### AllEmailsHardBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of hard bounced emails for this email template in the month.

### AllEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails containing a link clicked by the recipient for this email template in the month.

### AllEmailsNotDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of emails not delivered for this email template in the month.

### AllEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails opened by the recipient for this email template in the month.

### AllEmailsOutOfOfficeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails that triggered an out-of-office reply for this email template in the month.

### AllEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails replied to for this email template in the month.

### AllEmailsSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails sent for this email template in the month.

This is a calculated field.

### AllEmailsSoftBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of emails soft bounced for this email template in the month.

### AllEmailsTrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The number of emails sent with engagement tracking enabled for this email template in the month.

### AllEmailsUntrackedSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 51.0
- **Description:** The number of emails sent without engagement tracking for this email template in the month.

### DeliveredRecipientCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were successfully delivered an email for this email template in the month.

This is a calculated field.

### DeliveredRecipientRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of unique recipients that received an email you sent.

This is a calculated field.

### EmailTemplateId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related email template.

This is a relationship field.
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### HardBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with hard bounce tracking.

### HrdBncTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with hard bounce tracking.

### LinkClickTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with link click tracking for the email template in the month.

### LinkClkTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with link tracking for the email template in the month.

### Month

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The month in which the engagement occurred.

### MonthInt

- **Type:** int
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The month in which the engagement occurred, in yyyymm format.

### OooTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with out-of-office tracking for the email template in the month. Out-of-office tracking requires Inbox.

### OpenTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with open tracking for the email template in the month.

### OpenTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with open tracking for the email template in the month.

### OutOfOfficeTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with out-of-office tracking for the email template in the month.

### RecipientReplies

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of unique recipients who replied to an email for this email template in the month.

### RecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of unique email recipients for this email template in the month.

### RecipientsHardBounced

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of recipients that hard-bounced an email for this email template in the month. Hard bounces can mean that the recipient's email address doesn't exist or is misspelled.

### RecipientsOutOfOffice

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of recipients that responded with an out-of-office reply for the email template in the month.

### RecipientsSoftBounced

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of recipients that soft-bounced an email for the email template in the month. A soft bounce often indicates a temporary issue with the recipient's email server, such as a full inbox.

### ReplyTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with reply tracking for this email template in the month.

### ReplyTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with reply tracking for the email template in the month.

### SftBncTrackableRecipientSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who received an email with soft bounce tracking for the email template in the month.

### SoftBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of emails sent with soft bounce tracking for the email template in the month.

### SomeEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The number of sent emails that were successfully delivered to at least one of its recipients for the email template in the month.

This is a calculated field.

### SomeEmailsDeliveredRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of sent and tracked emails that were successfully delivered to at least one of their recipients for the email template in the month.

This is a calculated field.

### TrackableRecipientSendHrdBncRt

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent to unique recipients with hard bounce tracking that hard bounced for the email template in the month.

This is a calculated field.

### TrackableRecipientSendOooRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with out-of-office tracking that received out-of-office replies from unique recipients for the email template in the month.

This is a calculated field.

### TrackableRecipientSendReplyRt

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with reply tracking that received replies from unique recipients for the email template in the month.

This is a calculated field.

### TrackableRecipientSendSftBncRt

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent to unique recipients with soft bounce tracking that soft-bounced for the email template in the month.

This is a calculated field.

### TrackableSendHardBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with hard bounce tracking that hard bounced for the email template in the month.

This is a calculated field.

### TrackableSendLinkClickRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with link tracking that had link clicks for the email template in the month.

This is a calculated field.

### TrackableSendOpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with open tracking that were opened by the recipient for the email template in the month.

This is a calculated field.

### TrackableSendOutOfOfficeRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with out-of-office tracking that received out-of-office replies for the email template in the month.

This is a calculated field.

### TrackableSendReplyRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of emails sent with reply tracking that received replies for the email template in the month.

This is a calculated field.

### TrackableSendSoftBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of emails sent with soft bounce tracking that soft bounced for the email template in the month.

This is a calculated field.

### UniqueEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of link clicks by unique recipients for the email template in the month.

### UniqueEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of times an email you sent was opened by a unique recipient for the email template in the month. When you send a list email, this field increments each time a recipient opens the received email.

### UniqueEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of replies from unique recipients for the email template in the month.

