---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 075cd6a900e71ffc3c927b0ea1132aceec118e572449683dbbe874801d577d8c
title: LearningItemAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-learningitemassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fba40edfdf00cd20c4047b9199e6af39f92bc6058ff6f2271bc61cc8ed7e6d2
products:
  - Salesforce Platform
---
# LearningItemAssignment

Represents the assignment of a Learning Paths entry to users or groups or the enrollment of an Enablement program for a specific user.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- - For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.
- For partner users who take Partner Enablement programs, the Take Partner Enablement Programs permission is required. This permission is enabled by default as part of the Use Partner Enablement Programs permission set, which comes with the Enablement add-on license. Partner Enablement also requires a [supported Partner Relationship Management (PRM) add-on license](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&type=5).

## Fields

### AssigneeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the user or group assigned to the learning item. This field is a relationship field.
- **Relationship name:** Assignee
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### AssignmentStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The status of assigning an Enablement program to a user.
- **Possible values:**
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Succeeded** — Succeeded

### DueDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date that the assignment is due for the user or group.

### EnrollmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 60.0
- **Description:** The type of enrollment for a user in an Enablement program.
- **Possible values:**
  - **Assigned** — Assigned
  - **SelfEnrolled** — SelfEnrolled

### IsOverdue

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the assigned learning item is overdue (`true`) or not (`false`). The default value is `false`.

This field is a calculated field.
- **Default value:** false

### LearningItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the learning item. This field is a relationship field.
- **Relationship name:** LearningItem
- **Relationship type:** relationship
- **Refers to:** [LearningItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitem.html)

### ProgressId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 64.0
- **Description:** The ID of record that represents a user's progress towards completing an assigned learning item, such as a Learning Paths entry or sales program. This field is a relationship field.
- **Relationship name:** Progress
- **Relationship type:** relationship
- **Refers to:** [LearningItemProgress](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-learningitemprogress.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The date that the learning item was assigned to the user or group.

## Usage

You can assign a learning item to a user programmatically by querying the program and user, and then inserting a record into LearningItemAssignment.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LearningItemAssignmentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md): Introduced in API version 60.0.

- [LearningItemAssignmentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 60.0.

