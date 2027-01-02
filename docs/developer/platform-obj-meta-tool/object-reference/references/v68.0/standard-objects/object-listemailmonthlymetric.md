---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 062422aebde398c8f7675bc1c7f2d074055c90bfbf20dd42e18e2bc3286445e5
title: ListEmailMonthlyMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-listemailmonthlymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemailmonthlymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 125a0491980e6ac2e9024026055fb35df9757f48bc0a387bea8078e9b82aad4b
products:
  - Salesforce Platform
---
# ListEmailMonthlyMetric

Represents the monthly engagement metrics for a single list email.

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
- **Description:** The total hard and soft bounces that were triggered for this list email in the month.

This field is a calculated field.

### AllEmailsDeliveredCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of recipients who successfully received this list email in the month.

This field is a calculated field.

### AllEmailsHardBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total hard bounces that were triggered for this list email in the month.

### AllEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of link clicks by the recipients of this list email in the month.

### AllEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of recipients who opened this list email in the month.

### AllEmailsOutOfOfficeCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of out-of-office replies that were triggered for this list email in the month.

### AllEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of replies to this list email in the month.

### AllEmailsSentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of recipients to whom this list email was sent in the month.

### AllEmailsSoftBouncedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total soft bounces that were triggered for this list email in the month.

### HardBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with hard bounce tracking in the month.

### LinkClickTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with link click tracking in the month.

### ListEmailId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the related list email.

This field is a relationship field.
- **Relationship name:** ListEmail
- **Relationship type:** masterdetail
- **Refers to:** [ListEmail](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-listemail.html)

### Month

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The month in which the engagement occurred.

### MonthInt

- **Type:** int
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The month in which the engagement occurred, in yyyymm format.

### OpenTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with open tracking in the month.

### OutOfOfficeTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with out-of-office tracking in the month.

### ReplyTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with reply tracking in the month.

### SoftBounceTrackableSends

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The number of recipients who were sent this list email with soft bounce tracking in the month.

### TrackableSendHardBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of recipients for whom this list email, sent with hard bounce tracking, resulted in a hard bounce in the month.

This field is a calculated field.

### TrackableSendLinkClickRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of recipients who clicked on a link in this list email that was sent with link click tracking in the month.

This field is a calculated field.

### TrackableSendOpenRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of recipients who opened this list email that was sent with open tracking in the month.

This field is a calculated field.

### TrackableSendOutOfOfficeRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of recipients for whom the list email, sent with out-of-office tracking, resulted in an out-of-office reply in the month.

This field is a calculated field.

### TrackableSendReplyRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The percentage of recipients for whom this list email, sent with reply tracking, resulted in a reply in the month.

This field is a calculated field.

### TrackableSendSoftBounceRate

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 54.0
- **Description:** The percentage of recipients for whom this list email, sent with soft bounce tracking, resulted in a soft bounce in the month.

This field is a calculated field.

### UniqueEmailsLinkClickedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who clicked a link in this list email in the month.

### UniqueEmailsOpenedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who opened this list email in the month.

### UniqueEmailsRepliedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of unique recipients who replied to this list email in the month.

