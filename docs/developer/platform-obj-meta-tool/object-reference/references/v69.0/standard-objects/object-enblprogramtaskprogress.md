---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 03b349a0a255a8b1c4cc802dbe12156547c9fbff6813ed9b982d1b9ea10c91ba
title: EnblProgramTaskProgress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-enblprogramtaskprogress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskprogress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed030713af82fb2c485c162efce39e5789206d82abaa745232af713077eb67f
products:
  - Salesforce Platform
---
# EnblProgramTaskProgress

Represents a user’s progress towards completing an outcome, a milestone, or an exercise in an Enablement program.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### CompletedDateTime

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date that the user completed the outcome, milestone, or exercise.

### CompletedOnDay

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of days that the user took to complete the outcome, milestone, or exercise.

### CompletedPercent

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** Percentage of the outcome, milestone, or exercise that’s complete.

### ContributingRecordCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The number of records that qualify for a user’s progress towards completing an outcome or milestone. To qualify, the activity must meet the criteria that the corresponding Enablement measure defines for specific objects, fields, and field values.

### DueDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** The date the outcome, milestone, or exercise is due.

### EnblProgramTaskDefinitionId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the outcome, milestone, or exercise definition. This field is a relationship field.
- **Relationship name:** EnblProgramTaskDefinition
- **Relationship type:** relationship
- **Refers to:** [EnblProgramTaskDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-enblprogramtaskdefinition.html)

### IsCompleted

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Whether the outcome, milestone, or exercise is complete (`true`) or not (`false`). The default value is `false`.

### IsNoLongerTracking

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** If the user hasn’t completed the outcome or milestone and 30 days have elapsed since the program’s due date, the value is `true`. Otherwise, the value is `false`. The default value is `false`. For details, see [Completion Statuses in Enablement Analytics](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_completion_statuses.htm&type=5).

### LearningItemProgressId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the record that tracks the user's progress through the program that includes this outcome, milestone, or exercise. This field is a relationship field.
- **Relationship name:** LearningItemProgress
- **Relationship type:** relationship
- **Refers to:** [LearningItemProgress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemprogress.html)

### MilestoneComputationResult

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Derived from the associated EnblProgramTaskDefinition record. For example, if a milestone has a single measure A with a result of 5, this field’s value is 5.

### ProgressStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the outcome, milestone, or exercise progress. 

For details, see [Completion Statuses in Enablement Analytics](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_completion_statuses.htm&type=5).
- **Possible values:**
  - **Behind**
  - **Completed Late**
  - **Completed On Time**
  - **No Longer Tracking**
  - **Not Completed**
  - **Overdue**

