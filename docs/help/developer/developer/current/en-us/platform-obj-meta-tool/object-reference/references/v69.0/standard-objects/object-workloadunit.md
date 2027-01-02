---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4553d38a7c82ef1ac4805c9b57b99ca185c840d78c33c7e3b06936b3b2fc1b5
title: WorkloadUnit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workloadunit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workloadunit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 925a67b50b1f409d4f1811f49287d99328f3c84e5ab777d322553e00e04e6d5d
products:
  - Salesforce Platform
---
# WorkloadUnit

Represents the number of work items and average handle time in a specific time interval.

## Version

Introduced in API version 49.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have a Workforce Engagement license. To view, create, edit, and delete records, the user must have the Workforce Engagement Analyst permission set.

## Fields

### AverageHandleTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The average handle time at a specific period of time.

### Channel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The channel value.

### CustomWorkType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The derived field of WorkDemographic.CustomWorkType for the custom dimension value.

### DateTime

- **Type:** dateTime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The timestamp of the single data point in the time series of the workload.

### IsOmni

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Derived from isOmni field in workload. Indicates that the workload is Omni-based

The default value is 'false'.

### MeasureUnit

- **Type:** string
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The time interval (in minutes) used in the workload.

The default value is '1440'.
- **Possible values:**
  - **43200** — Monthly — Reserved for future use.
  - **10080** — Weekly
  - **1440** — Daily
  - **60** — Hourly
  - **30** — 30 minutes — Reserved for future use.
  - **15** — 15 minutes — Reserved for future use.

### Region

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The derived field from WorkDemographic.Region for the region value.

### SkillSet

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The derived field from WorkDemographic.SkillSet for the skill value.

### TotalCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort
- **Description:** The total number work items at a specific period of time.

### WorkDemographicId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The foreign key to the WorkDemographic object.

This is a relationship field.
- **Relationship name:** WorkDemographic
- **Relationship type:** relationship
- **Refers to:** [WorkDemographic](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workdemographic.html)

### WorkloadId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The foreign key to the Workload object.

This is a relationship field.
- **Relationship name:** Workload
- **Relationship type:** relationship
- **Refers to:** [Workload](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workload.html)

### WorkloadType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The derived field from Workload.WorkloadType to indicate the type of workload, for example, a history or forecast workload.

The default value is 'H'.
- **Possible values:**
  - **F** — Forecasted
  - **H** — Historical

