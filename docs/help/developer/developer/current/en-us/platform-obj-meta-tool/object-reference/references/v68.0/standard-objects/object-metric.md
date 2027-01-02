---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7d457435999a3fa17ed0717567f76a782e2731dbb9b1f0bcb59f3968ae4853a
title: Metric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-metric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-metric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbfec5deeacbdf7a06849ce2342c10a5d218f6164be00a40f0ae6d0a71aef4a4
products:
  - Salesforce Platform
---

# Metric

The Metric object represents the components of a goal metric such as its name, metric type, and current value.

## Version

Introduced in API version 32.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The completion date of the metric.

### CurrentValue

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The current value of the metric.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the metric. The maximum length is 65,535 characters.

### DueDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The due date of the metric.

### GoalId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the goal the metric is related to.

### InitialValue

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The initial value of the metric.

### IsCompletionMetric

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 33.0
- **Description:** Read only. If `true`, the metric measures whether or not the metric is finished. If `false`, the metric measures how much is finished compared to a targeted value.
- **Default value:** false

### LastComment

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A comment that provides more context about the metric, such as its status or progress. The maximum length is 255 characters.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp that indicates when a user last viewed a record that is related to this metric.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp that indicates when a user last viewed this metric. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the user who owns the metric.

### Progress

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Read only. The overall progress of the metric.

### RecordTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the related record type.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the metric.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The status of the metric.
- **Possible values:**
  - **NotStarted** — Not Started (default)
  - **OnTrack** — On Track
  - **Behind** — Behind
  - **Critical** — Critical
  - **Completed** — Completed
  - **Postponed** — Postponed
  - **Canceled** — Canceled
  - **NotCompleted** — Not Completed
- **Default value:** NotStarted

### TargetValue

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The target value of the metric.

### Weight

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The weight of the metric. The sum of the weights should equal 100%.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [MetricFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [MetricHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [MetricOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [MetricShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

