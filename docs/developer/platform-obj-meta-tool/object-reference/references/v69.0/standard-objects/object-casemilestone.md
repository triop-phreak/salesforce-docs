---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 576ed5335dbccbef4beb27a635372c7a3eb01421e663c20852167e9118420462
title: CaseMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-casemilestone.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casemilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11e32e8e23d29684dfa58c955d42712ac7291e2bdde4110146063969e12eab1f
products:
  - Salesforce Platform
---

# CaseMilestone

Represents a milestone (required step in a customer support process) on a Case.

## Version

Introduced in API version 18.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`

## Fields

### ActualElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0

### ActualElapsedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0

### ActualElapsedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0

### BusinessHoursId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 30.0
- **Description:** ID of the BusinessHours associated with the CaseMilestone.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### CaseId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the case.
- **Relationship name:** Case
- **Relationship type:** relationship
- **Refers to:** [Case](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-case.html)

### CompletionDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The date and time the milestone was completed.

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time required to complete a milestone in days.

### ElapsedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time required to complete a milestone in hours.

### ElapsedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The time required to complete a milestone in minutes.

### IsAgentic

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 67.0
- **Default value:** false

### IsCompleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the milestone is completed (`true`) or not (`false`).
- **Default value:** false

### IsPaused

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 66.0
- **Default value:** false

### IsViolated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the milestone is violated (`true`) or not (`false`).
- **Default value:** false

### MilestoneId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** Milestone
- **Relationship type:** relationship
- **Refers to:** Milestone

### MilestoneTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the milestone on the case.
- **Relationship name:** MilestoneType
- **Relationship type:** relationship
- **Refers to:** [MilestoneType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-milestonetype.html)

### PausedDateTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 20.0
- **Description:** The date and time the milestone started on the case.

### StoppedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0

### StoppedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0

### StoppedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0

### TargetDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time the milestone must be completed.

### TargetResponseInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time to complete the milestone in days.

### TargetResponseInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The time to complete the milestone in hours.

### TargetResponseInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The time to complete the milestone in minutes.

### TimeRemainingInDays

- **Type:** double
- **Properties:** Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Time remaining to reach the milestone target, measured in days.

### TimeRemainingInHrs

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** Time remaining to reach the milestone target, measured in hours.

### TimeRemainingInMins

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** Time remaining to reach the milestone target. The format is minutes and seconds.

### TimeSinceTargetInDays

- **Type:** double
- **Properties:** Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The time elapsed since the milestone target, measured in days.

### TimeSinceTargetInHrs

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The time elapsed since the milestone target, measured in hours.

### TimeSinceTargetInMins

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** The time elapsed since the milestone target. The format is minutes and seconds.

## Usage

This object lets you view a milestone on a case. It also lets you view if the milestone was completed and when it must be completed.

