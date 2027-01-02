---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6917f110e3429c1f9482eaa296e850653115bf18598145913f976cddc52d881a
title: EntityMilestone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-entitymilestone.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-entitymilestone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b0ec39bf6480174502bb19c6ec0ed0e3125f70f1d9c5fdf5af678fafaf7a8d5
products:
  - Salesforce Platform
---
# EntityMilestone

Represents a required step in a customer support process on a work order. The Salesforce user interface uses the term “object milestone.

**note:** Milestones on cases use the [CaseMilestone](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-casemilestone.md) object type.

## Version

Introduced in API version 37.0.

## Supported Calls

`delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`

## Special Access Rules
- - As of Summer ’20 and later, only Salesforce admins, users with access to the Case, Entitlement, or Work Order objects, and users with the View Setup and Configuration permission can access this object.
- Entitlement management must be enabled.
- Work orders or Field Service must be enabled.

## Fields

### ActualElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of days that it took to complete a milestone. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time)

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### ActualElapsedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of hours that it took to complete a milestone. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time)

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### ActualElapsedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of minutes that it took to complete a milestone. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time)

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### BusinessHoursId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The business hours on the milestone. If business hours aren’t specified, the entitlement process business hours are used. If business hours are also not specified on the entitlement process, the business hours on the record are used.
- **Relationship name:** BusinessHours
- **Relationship type:** relationship
- **Refers to:** [BusinessHours](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-businesshours.html)

### CompletionDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The date and time the milestone was completed.

### ElapsedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of days it took to complete a milestone, including time during which the milestone was stopped. Automatically calculated to include the business hours on the record. Elapsed time is calculated only after the Completion Date field is populated. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time).

### ElapsedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of hours it took to complete a milestone, including time during which the milestone was stopped. Automatically calculated to include the business hours on the record. Elapsed time is calculated only after the Completion Date field is populated. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time).

### ElapsedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of minutes it took to complete a milestone, including time during which the milestone was stopped. Automatically calculated to include the business hours on the record. Elapsed time is calculated only after the Completion Date field is populated. (Elapsed Time) – (Stopped Time) = (Actual Elapsed Time).

### IsCompleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Green checkmark icon that indicates a milestone completion.
- **Default value:** false

### IsPaused

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 65.0
- **Default value:** false

### IsViolated

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Red exclamation point icon that indicates a milestone violation.
- **Default value:** false

### MilestoneId

- **Type:** reference
- **Properties:** Filter, Group, Sort, Update
- **Relationship name:** Milestone
- **Relationship type:** relationship
- **Refers to:** Milestone

### MilestoneTypeId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the milestone (for instance, First Response).
- **Relationship name:** MilestoneType
- **Relationship type:** relationship
- **Refers to:** [MilestoneType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-milestonetype.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort, Update
- **Description:** The name of the milestone.

### ParentEntityId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the record—for example, a work order—that contains the milestone.
- **Relationship name:** ParentEntity
- **Relationship type:** polymorphic
- **Refers to:** [ChangeRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changerequest.html), ComplianceEvidenceRequest, ComplianceIssue, [Incident](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-incident.html), IndividualApplication, [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html), [ReturnOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-returnorder.html), RiskEvaluation, [ServiceRequest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicerequest.html), [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### PauseTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0

### SlaProcessId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The entitlement process associated with the milestone.
- **Relationship name:** SlaProcess
- **Relationship type:** relationship
- **Refers to:** [SlaProcess](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-slaprocess.html)

### StartDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort, Update
- **Description:** The date and time that milestone tracking started.

### StoppedTimeInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of days that an agent has been blocked from completing a milestone. For example, an agent may be waiting for a customer to reply with more information.

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### StoppedTimeInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of hours that an agent has been blocked from completing a milestone. For example, an agent may be waiting for a customer to reply with more information.

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### StoppedTimeInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of minutes that an agent has been blocked from completing a milestone. For example, an agent may be waiting for a customer to reply with more information.

  **note:** To display this field, select **Enable stopped time and actual elapsed time** on the Entitlement Settings page and add the field to the object milestone page layout.

### TargetDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time to complete the milestone.

### TargetResponseInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of days to complete the milestone. Automatically calculated to include the business hours on the record.

### TargetResponseInHrs

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The number of hours to complete the milestone. Automatically calculated to include the business hours on the record.

### TargetResponseInMins

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of minutes to complete the milestone. Automatically calculated to include the business hours on the record.

### TimeRemainingInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The days that remain before a milestone violation. Automatically calculated to include the business hours on the record.

### TimeRemainingInHrs

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The hours that remain before a milestone violation. Automatically calculated to include the business hours on the record.

### TimeRemainingInMins

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Description:** The minutes that remain before a milestone violation. Automatically calculated to include the business hours on the record.

### TimeSinceTargetInDays

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The days that have elapsed since a milestone violation. Automatically calculated to include the business hours on the record.

### TimeSinceTargetInHrs

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 42.0
- **Description:** The hours that have elapsed since a milestone violation. Automatically calculated to include the business hours on the record.

### TimeSinceTargetInMins

- **Type:** string
- **Properties:** Group, Nillable, Sort
- **Description:** The minutes that have elapsed since a milestone violation. Automatically calculated to include the business hours on the record.

## Usage

When you create an entitlement process, you select its type based on the type of record that you want the process to run on: Case or Work Order. Processes created before Summer ’16 use the Case type. When a Work Order entitlement process runs on a work order, the resulting milestones on the work order are object milestones. Conversely, when a Case entitlement process runs on a case, the resulting milestones are case milestones, a separate standard object.

**tip:** If an entitlement has an entitlement process associated with it, don’t use the entitlement for multiple types of support records. An entitlement process works only on records that match the process’s type. For example, when a Case entitlement process is applied to an entitlement, the process runs only on cases associated with that entitlement. If a work order is also associated with the entitlement, the process doesn’t run on the work order. To ensure that the milestones you set up work as expected, associate a customer’s work orders and cases with different entitlements.

Customize page layouts, validation rules, and more for object milestones from the Object Milestones node in Setup under Entitlement Management.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EntityMilestoneFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [EntityMilestoneHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

