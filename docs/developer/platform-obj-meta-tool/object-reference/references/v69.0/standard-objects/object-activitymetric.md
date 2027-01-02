---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5544f6ca74a0e71e8d6bf033c0f6d61ce85555239605dab3944b5f13f670ee40
title: ActivityMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-activitymetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-activitymetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 98bf7a00c2f249c8d4b4f5d096cdc465f956fa3ad8a0463ba858a354f3e3d4e9
products:
  - Salesforce Platform
---

# ActivityMetric

Represents activities that were added to Salesforce automatically by Einstein Activity Capture and manually by users.

## Version

Introduced in API version 39.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Unless otherwise noted, Einstein Activity Capture and Activity Metrics must be enabled.

## Fields

### BaseId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, idLookup, Sort
- **Description:** The ID of the record that the activities apply to.
- **Relationship name:** Base
- **Relationship type:** polymorphic
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html), [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### BaseType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The entity that corresponds to the BaseId

### FirstCallDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** Indicates the date when the first call was made. This field is available only to Sales Engagement users. Einstein Activity Capture and Activity Metrics aren’t required.

### FirstEmailDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** Indicates the date when the first email was sent. This field is available only to Sales Engagement users. Einstein Activity Capture and Activity Metrics aren’t required.

### InactiveDays

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the number of days since the most recent activity was completed. This field is derived from the Last Activity Date field.

### LastActivityDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates when the LastActivityDateTime field was last modified.

### LastActivityDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Indicates the date when the most recent activity was completed.

### LastCallDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates when the LastCallDateTime field was last modified.

### LastCallDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates the date when the most recent call was made through Sales Dialer or Inbox.

### LastEmailDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates when the LastEmailDateTime field was last modified.

### LastEmailDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates the date when the most recent email was sent or received.

### LastEmailReceivedDateLastModDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### LastEmailReceivedDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates the date when the most recent email was received.

### LastEmailSentDateLastModDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### LastEmailSentDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Indicates the date when the most recent email was sent.

### LastEventDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 44.0
- **Description:** Indicates when the LastEventDateTime field was last modified.

### LastEventDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 44.0
- **Description:** Indicates the date when the most recent event was completed.

### LastTaskDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 45.0
- **Description:** Indicates when the LastTaskDateTime field was last modified.

### LastTaskDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 45.0
- **Description:** Indicates the date when the last task was completed.

### NextActivityDateLastModDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates when the NextActivityDateTime field was last modified.

### NextActivityDateTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Indicates the date of the next scheduled task or event. Only open tasks in the future are included.

## Usage

Use this object to see data about sales activities that were added to Salesforce manually and by Einstein Activity Capture. Activity Metric fields are derived from your activity data. For example, the Inactive Days field indicates the number of days since the most recent activity was completed. Create a trigger that notifies a user when there isn’t any activity on an account for a certain amount of time.

