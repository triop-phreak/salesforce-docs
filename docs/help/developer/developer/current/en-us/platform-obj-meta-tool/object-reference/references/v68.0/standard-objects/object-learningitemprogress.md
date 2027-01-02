---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94eb5bd16fe984543ec39a29c9484539718525a81f7ef1cb44371b15eeca5010
title: LearningItemProgress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-learningitemprogress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemprogress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffeb70ac958b912b5909bb9fd9caebd89f6fa1d81de646917d86aebaa4fffb9c
products:
  - Salesforce Platform
---
# LearningItemProgress

Represents the progress that a user has made towards completing an assigned learning item, such as a Learning Paths entry or Enablement program.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### CompletedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the user completed the learning item.

### CompletedOnDay

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of days that the user took to complete the learning item.

### CompletedPercent

- **Type:** percent
- **Properties:** Create, Filter, Sort, Update
- **Description:** Percentage of the learning item that’s complete.

### DaysInProgress

- **Type:** int
- **Properties:** Nillable
- **Description:** Number of days that have elapsed since the learning item was assigned.

### LearningItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the learning item. This field is a relationship field.
- **Relationship name:** LearningItem
- **Relationship type:** relationship
- **Refers to:** [LearningItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html)

### ProgressStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the learning item assignment. For details, see [Completion Statuses in Enablement Analytics](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_completion_statuses.htm&type=5).
- **Possible values:**
  - **Behind** — Behind
  - **Completed** — Completed
  - **CompletedLate** — CompletedLate
  - **CompletedOnTime** — CompletedOnTime
  - **InProgress** — InProgress
  - **NoLongerTracking** — NoLongerTracking
  - **NotStarted** — NotStarted
  - **OnTrack** — OnTrack
  - **Overdue** — Overdue

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The date when a user starts a Trailhead exercise in a sales program.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LearningItemProgressChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [LearningItemProgressOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [LearningItemProgressShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

